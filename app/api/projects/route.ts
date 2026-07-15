import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [ownedProjects, sharedCollabs] = await Promise.all([
    prisma.project.findMany({
      where: { ownerId: userId },
      orderBy: { createdAt: "desc" },
    }),
    prisma.projectCollaborator.findMany({
      where: { email: userId },
      orderBy: { createdAt: "desc" },
      include: { project: true },
    }),
  ]);

  const ownedIds = new Set(ownedProjects.map((p) => p.id));

  const owned = ownedProjects.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    shared: false,
  }));

  const shared = sharedCollabs
    .filter((c) => !ownedIds.has(c.project.id))
    .map((c) => ({
      id: c.project.id,
      name: c.project.name,
      slug: c.project.slug,
      shared: true,
    }));

  return NextResponse.json([...owned, ...shared]);
}

export async function POST(request: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let payload: { name?: unknown; slug?: unknown } = {};

  try {
    payload = await request.json();
  } catch {
    payload = {};
  }

  const rawName = payload.name;
  const name =
    typeof rawName === "string" && rawName.trim().length > 0
      ? rawName.trim()
      : "Untitled Project";

  const rawSlug = payload.slug;
  const slug =
    typeof rawSlug === "string" && rawSlug.trim().length > 0
      ? rawSlug.trim()
      : "untitled-project";

  const project = await prisma.project.create({
    data: {
      ownerId: userId,
      name,
      slug,
    },
  });

  return NextResponse.json(project, { status: 201 });
}
