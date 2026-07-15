"use client";

import { Plus } from "lucide-react";
import EditorLayout from "@/components/editor/editor-layout";
import { Button } from "@/components/ui/button";
import { useProjectActions } from "@/hooks/use-project-actions";
import type { ProjectItem } from "@/hooks/use-project-actions";

interface EditorHomeProps {
  initialProjects: ProjectItem[];
}

export function EditorHome({ initialProjects }: EditorHomeProps) {
  const projectActions = useProjectActions(initialProjects);

  return (
    <EditorLayout projectDialogs={projectActions}>
      <section className="flex min-h-[72vh] items-center justify-center px-2">
        <div className="w-full max-w-3xl text-center">
          <h2 className="mb-3 text-3xl font-semibold tracking-tight text-text-primary">
            Create a project or open an existing one
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-7 text-text-muted">
            Start a new architecture workspace, or choose a project from the sidebar.
          </p>
          <Button
            type="button"
            className="gap-2 bg-bg-elevated text-text-primary hover:bg-bg-subtle"
            onClick={projectActions.openCreateDialog}
          >
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </section>
    </EditorLayout>
  );
}
