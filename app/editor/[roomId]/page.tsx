import { redirect } from "next/navigation";

import { getClerkIdentity, checkProjectAccess } from "@/lib/project-access";
import { AccessDenied } from "@/components/editor/access-denied";
import { EditorWorkspace } from "@/components/editor/editor-workspace";

interface EditorRoomPageProps {
  params: Promise<{
    roomId: string;
  }>;
}

export default async function EditorRoomPage({ params }: EditorRoomPageProps) {
  const { roomId } = await params;

  // Check authentication
  const identity = await getClerkIdentity();

  if (!identity) {
    redirect("/sign-in");
  }

  // Check project access
  const { hasAccess, project } = await checkProjectAccess(identity.userId, roomId);

  if (!hasAccess || !project) {
    return <AccessDenied />;
  }

  return (
    <EditorWorkspace
      project={project}
      isOwner={project.ownerId === identity.userId}
    />
  );
}
