import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

interface ClerkUserEnrichment {
  email: string;
  name: string | null;
  imageUrl: string | null;
}

async function enrichCollaboratorsWithEmails(
  collaborators: { email: string }[]
): Promise<(ClerkUserEnrichment & { id: string })[]> {
  const emails = collaborators.map((c) => c.email);

  if (emails.length === 0) return [];

  const client = await clerkClient();
  const users = await client.users.getUserList({
    emailAddress: emails,
  });

  const userMap = new Map<string, ClerkUserEnrichment>();

  for (const user of users.data) {
    const primaryEmail = user.emailAddresses.find(
      (e) => e.id === user.primaryEmailAddressId
    );

    if (primaryEmail) {
      userMap.set(primaryEmail.emailAddress, {
        email: primaryEmail.emailAddress,
        name: user.firstName
          ? `${user.firstName} ${user.lastName ?? ""}`.trim()
          : null,
        imageUrl: user.imageUrl ?? null,
      });
    }
  }

  return collaborators.map((c, index) => ({
    id: `${c.email}-${index}`,
    ...c,
    ...userMap.get(c.email) ?? { name: null, imageUrl: null },
  }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: { id: true, ownerId: true },
  });

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  // Check if user has access (owner or collaborator)
  const isOwner = project.ownerId === userId;

  if (!isOwner) {
    const collaborator = await prisma.projectCollaborator.findUnique({
      where: {
        projectId_email: {
          projectId: project.id,
          email: userId,
        },
      },
    });

    if (!collaborator) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const collaborators = await prisma.projectCollaborator.findMany({
    where: { projectId: project.id },
    select: { email: true },
  });

  const enriched = await enrichCollaboratorsWithEmails(collaborators);

  return NextResponse.json({
    collaborators: enriched,
    isOwner,
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: { id: true, ownerId: true },
  });

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  if (project.ownerId !== userId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let payload: { email?: unknown } = {};

  try {
    payload = await request.json();
  } catch {
    payload = {};
  }

  const rawEmail = payload.email;
  const email =
    typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Check if already a collaborator
  const existing = await prisma.projectCollaborator.findUnique({
    where: {
      projectId_email: {
        projectId: project.id,
        email,
      },
    },
  });

  if (existing) {
    return NextResponse.json(
      { error: "Already a collaborator" },
      { status: 409 }
    );
  }

  const collaborator = await prisma.projectCollaborator.create({
    data: {
      projectId: project.id,
      email,
    },
  });

  return NextResponse.json(collaborator, { status: 201 });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: { id: true, ownerId: true },
  });

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  if (project.ownerId !== userId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let payload: { email?: unknown } = {};

  try {
    payload = await request.json();
  } catch {
    payload = {};
  }

  const rawEmail = payload.email;
  const email =
    typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  const collaborator = await prisma.projectCollaborator.findUnique({
    where: {
      projectId_email: {
        projectId: project.id,
        email,
      },
    },
  });

  if (!collaborator) {
    return NextResponse.json(
      { error: "Collaborator not found" },
      { status: 404 }
    );
  }

  await prisma.projectCollaborator.delete({
    where: { id: collaborator.id },
  });

  return new NextResponse(null, { status: 204 });
}
