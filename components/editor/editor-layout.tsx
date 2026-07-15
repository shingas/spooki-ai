"use client";

import React, { useMemo, useState } from "react";
import { EditorNavbar } from "./editor-navbar";
import { ProjectSidebar } from "./project-sidebar";
import type { UseProjectActionsResult } from "@/hooks/use-project-actions";

interface EditorLayoutProps {
  children: React.ReactNode;
  projectDialogs: UseProjectActionsResult;
}

export function EditorLayout({ children, projectDialogs }: EditorLayoutProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((value) => !value);

  const selectedProject = useMemo(
    () => projectDialogs.projects.find((project) => project.id === projectDialogs.selectedProjectId) ?? null,
    [projectDialogs.projects, projectDialogs.selectedProjectId]
  );

  return (
    <div className="min-h-screen bg-transparent">
      <EditorNavbar isSidebarOpen={isOpen} onToggle={toggle} />

      <ProjectSidebar
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        projects={projectDialogs.projects}
        selectedProject={selectedProject}
        activeDialog={projectDialogs.activeDialog}
        draftName={projectDialogs.draftName}
        isSubmitting={projectDialogs.isSubmitting}
        slugPreview={projectDialogs.slugPreview}
        onOpenCreateDialog={projectDialogs.openCreateDialog}
        onOpenRenameDialog={projectDialogs.openRenameDialog}
        onOpenDeleteDialog={projectDialogs.openDeleteDialog}
        onCloseDialog={projectDialogs.closeDialog}
        onSetDraftName={projectDialogs.setDraftName}
        onCreateProject={projectDialogs.createProject}
        onRenameProject={projectDialogs.renameProject}
        onDeleteProject={projectDialogs.deleteProject}
      />

      {isOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={() => setIsOpen(false)}
          aria-hidden
        />
      ) : null}

      <main className="pt-16">
        <div className="mx-auto max-w-7xl px-5 py-8">{children}</div>
      </main>
    </div>
  );
}

export default EditorLayout;
