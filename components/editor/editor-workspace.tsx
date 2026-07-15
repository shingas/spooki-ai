"use client";

import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen, Share, Sparkles } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { ProjectSidebar } from "./project-sidebar";
import { ShareDialog } from "./share-dialog";
import type { ProjectItem } from "@/hooks/use-project-actions";

interface EditorWorkspaceProps {
  project: {
    id: string;
    name: string;
    slug: string;
    ownerId: string;
  };
  isOwner: boolean;
}

export function EditorWorkspace({ project, isOwner }: EditorWorkspaceProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAISidebarOpen, setIsAISidebarOpen] = useState(false);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);

  // Convert project to ProjectItem format for sidebar
  const projectItem: ProjectItem = {
    id: project.id,
    name: project.name,
    slug: project.slug,
    shared: false, // TODO: determine if shared based on ownership
  };

  return (
    <div className="flex h-screen flex-col bg-bg-base">
      {/* Top Navbar */}
      <header className="flex h-16 items-center justify-between border-b border-white/10 bg-zinc-950/95 px-4 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsSidebarOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-100 transition hover:bg-white/10"
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? (
              <PanelLeftClose className="h-5 w-5" />
            ) : (
              <PanelLeftOpen className="h-5 w-5" />
            )}
          </button>
          <h1 className="text-sm font-semibold text-zinc-100">{project.name}</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsShareDialogOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-zinc-100 transition hover:bg-white/10"
          >
            <Share className="h-4 w-4" />
            Share
          </button>
          <button
            type="button"
            onClick={() => setIsAISidebarOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-100 transition hover:bg-white/10"
            aria-label="Toggle AI sidebar"
          >
            <Sparkles className="h-5 w-5" />
          </button>
          <UserButton />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/40"
            onClick={() => setIsSidebarOpen(false)}
            aria-hidden
          />
        )}

        {/* Project Sidebar */}
        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          projects={[projectItem]}
          selectedProject={projectItem}
          activeDialog={null}
          draftName=""
          isSubmitting={false}
          slugPreview={project.slug}
          onOpenCreateDialog={() => {}}
          onOpenRenameDialog={() => {}}
          onOpenDeleteDialog={() => {}}
          onCloseDialog={() => {}}
          onSetDraftName={() => {}}
          onCreateProject={() => {}}
          onRenameProject={() => {}}
          onDeleteProject={() => {}}
        />

        {/* Canvas Area */}
        <main className="flex-1 overflow-hidden bg-bg-base">
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <p className="text-sm text-text-muted">Canvas placeholder</p>
              <p className="mt-1 text-xs text-text-faint">
                Real-time collaboration will appear here
              </p>
            </div>
          </div>
        </main>

        {/* AI Sidebar Placeholder */}
        {isAISidebarOpen && (
          <aside className="w-80 border-l border-white/10 bg-zinc-950/95 backdrop-blur-sm">
            <div className="flex h-full items-center justify-center p-4">
              <p className="text-sm text-text-muted">AI chat coming soon</p>
            </div>
          </aside>
        )}
      </div>

      {/* Share Dialog */}
      <ShareDialog
        isOpen={isShareDialogOpen}
        onClose={() => setIsShareDialogOpen(false)}
        projectId={project.id}
        projectSlug={project.slug}
        isOwner={isOwner}
      />
    </div>
  );
}
