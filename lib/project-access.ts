import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export interface ClerkIdentity {
  userId: string;
  email: string;
}

export interface ProjectAccessResult {
  hasAccess: boolean;
  project: {
    id: string;
    name: string;
    slug: string;
    ownerId: string;
  } | null;
}

/**
 * Get the current Clerk user identity.
 * Returns null if not authenticated.
 */
export async function getClerkIdentity(): Promise<ClerkIdentity | null> {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const user = await currentUser();

  if (!user) {
    return null;
  }

  const primaryEmail = user.emailAddresses.find(
    (email) => email.id === user.primaryEmailAddressId
  );

  return {
    userId,
    email: primaryEmail?.emailAddress ?? "",
  };
}

/**
 * Check if a user has access to a project by slug.
 * Access is granted if the user is the owner or a collaborator.
 */
export async function checkProjectAccess(
  userId: string,
  slug: string
): Promise<ProjectAccessResult> {
  const project = await prisma.project.findUnique({
    where: { slug },
    select: {
      id: true,
      name: true,
      slug: true,
      ownerId: true,
    },
  });

  if (!project) {
    return { hasAccess: false, project: null };
  }

  // Check if user is the owner
  if (project.ownerId === userId) {
    return { hasAccess: true, project };
  }

  // Check if user is a collaborator
  const collaborator = await prisma.projectCollaborator.findUnique({
    where: {
      projectId_email: {
        projectId: project.id,
        email: userId,
      },
    },
  });

  return {
    hasAccess: Boolean(collaborator),
    project,
  };
}
