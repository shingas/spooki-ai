import { prisma } from "@/lib/prisma";

export interface ProjectListItem {
  id: string;
  name: string;
  slug: string;
  shared: boolean;
}

/**
 * Fetch all projects visible to a user: owned projects + projects shared via collaboration.
 * Returns a flat list with a `shared` flag for UI filtering.
 */
export async function getProjectsForUser(userId: string): Promise<ProjectListItem[]> {
  const [ownedProjects, sharedCollabs] = await Promise.all([
    prisma.project.findMany({
      where: { ownerId: userId },
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, slug: true },
    }),
    prisma.projectCollaborator.findMany({
      where: { email: userId },
      orderBy: { createdAt: "desc" },
      select: {
        project: {
          select: { id: true, name: true, slug: true },
        },
      },
    }),
  ]);

  const ownedIds = new Set(ownedProjects.map((p) => p.id));

  const owned: ProjectListItem[] = ownedProjects.map((p) => ({
    ...p,
    shared: false,
  }));

  const shared: ProjectListItem[] = sharedCollabs
    .filter((c) => !ownedIds.has(c.project.id))
    .map((c) => ({
      ...c.project,
      shared: true,
    }));

  return [...owned, ...shared];
}
