"use client";

import { useEffect, useMemo, useRef } from "react";
import { PencilLine, Plus, Trash2, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { ProjectDialogType, ProjectItem } from "@/hooks/use-project-actions";

export interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  selectedProject: ProjectItem | null;
  activeDialog: ProjectDialogType;
  draftName: string;
  isSubmitting: boolean;
  slugPreview: string;
  onOpenCreateDialog: () => void;
  onOpenRenameDialog: (project: ProjectItem) => void;
  onOpenDeleteDialog: (project: ProjectItem) => void;
  onCloseDialog: () => void;
  onSetDraftName: (value: string) => void;
  onCreateProject: () => void;
  onRenameProject: () => void;
  onDeleteProject: () => void;
}

export function ProjectSidebar({
  isOpen,
  onClose,
  projects,
  selectedProject,
  activeDialog,
  draftName,
  isSubmitting,
  slugPreview,
  onOpenCreateDialog,
  onOpenRenameDialog,
  onOpenDeleteDialog,
  onCloseDialog,
  onSetDraftName,
  onCreateProject,
  onRenameProject,
  onDeleteProject,
}: ProjectSidebarProps) {
  const tabs = useMemo(
    () => [
      { value: "my-projects", label: "My Projects" },
      { value: "shared", label: "Shared" },
    ],
    []
  );
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeDialog === "create" || activeDialog === "rename") {
      inputRef.current?.focus();
    }
  }, [activeDialog]);

  if (!isOpen) {
    return null;
  }

  const ownedProjects = projects.filter((project) => !project.shared);
  const sharedProjects = projects.filter((project) => project.shared);

  return (
    <>
      <div className="fixed inset-y-0 left-0 z-50 flex w-full max-w-sm flex-col border-r border-white/10 bg-zinc-950/95 px-5 py-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-zinc-100">Projects</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-100 transition hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <Tabs defaultValue="my-projects" className="flex-1 overflow-hidden">
          <TabsList className="mb-4 w-full">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="flex-1">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="my-projects" className="h-full space-y-3 overflow-y-auto">
            {ownedProjects.length > 0 ? (
              ownedProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                >
                  <div>
                    <p className="font-medium text-zinc-100">{project.name}</p>
                    <p className="mt-1 text-xs text-zinc-400">/{project.slug}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onOpenRenameDialog(project)}
                      aria-label={`Rename ${project.name}`}
                    >
                      <PencilLine className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="text-rose-400 hover:bg-rose-400/10"
                      onClick={() => onOpenDeleteDialog(project)}
                      aria-label={`Delete ${project.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-zinc-300">
                No projects yet.
              </div>
            )}
          </TabsContent>

          <TabsContent value="shared" className="h-full space-y-3 overflow-y-auto">
            {sharedProjects.length > 0 ? (
              sharedProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3"
                >
                  <p className="font-medium text-zinc-100">{project.name}</p>
                  <p className="mt-1 text-xs text-zinc-400">/{project.slug}</p>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-zinc-300">
                No shared projects yet.
              </div>
            )}
          </TabsContent>
        </Tabs>

        <div className="mt-auto pt-6">
          <Button
            type="button"
            className="w-full justify-center gap-2 bg-white/10 text-white hover:bg-white/15"
            onClick={onOpenCreateDialog}
          >
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>

      <Dialog open={Boolean(activeDialog)} onOpenChange={(open) => (!open ? onCloseDialog() : undefined)}>
        <DialogContent className="max-w-md border-white/10 bg-zinc-950/95 p-0">
          {activeDialog === "create" ? (
            <div className="space-y-5 p-6">
              <div>
                <h3 className="text-lg font-semibold text-zinc-50">Create project</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Start a new architecture workspace with a name that feels right.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-200" htmlFor="project-name">
                  Project name
                </label>
                <Input
                  ref={inputRef}
                  id="project-name"
                  value={draftName}
                  onChange={(event) => onSetDraftName(event.target.value)}
                  placeholder="e.g. Aurora Studio"
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      onCreateProject();
                    }
                  }}
                />
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-zinc-300">
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Live slug preview</p>
                <p className="mt-2 font-medium text-zinc-100">/{slugPreview || "your-project"}</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Button type="button" variant="outline" onClick={onCloseDialog}>
                  Cancel
                </Button>
                <Button type="button" onClick={onCreateProject} disabled={!draftName.trim() || isSubmitting}>
                  {isSubmitting ? "Creating..." : "Create project"}
                </Button>
              </div>
            </div>
          ) : null}

          {activeDialog === "rename" ? (
            <div className="space-y-5 p-6">
              <div>
                <h3 className="text-lg font-semibold text-zinc-50">Rename project</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Update the name for {selectedProject?.name ?? "your project"}.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-200" htmlFor="rename-project-name">
                  Project name
                </label>
                <Input
                  ref={inputRef}
                  id="rename-project-name"
                  value={draftName}
                  onChange={(event) => onSetDraftName(event.target.value)}
                  placeholder="New project name"
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      onRenameProject();
                    }
                  }}
                />
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-zinc-300">
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Live slug preview</p>
                <p className="mt-2 font-medium text-zinc-100">/{slugPreview || "your-project"}</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Button type="button" variant="outline" onClick={onCloseDialog}>
                  Cancel
                </Button>
                <Button type="button" onClick={onRenameProject} disabled={!draftName.trim() || isSubmitting}>
                  {isSubmitting ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </div>
          ) : null}

          {activeDialog === "delete" ? (
            <div className="space-y-5 p-6">
              <div>
                <h3 className="text-lg font-semibold text-zinc-50">Delete project</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  This will remove {selectedProject?.name ?? "this project"} from your list. This action cannot be undone.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Button type="button" variant="outline" onClick={onCloseDialog}>
                  Cancel
                </Button>
                <Button type="button" variant="destructive" onClick={onDeleteProject} disabled={isSubmitting}>
                  {isSubmitting ? "Deleting..." : "Delete project"}
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
