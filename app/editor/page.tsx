"use client";

import React from "react";
import { Plus } from "lucide-react";
import EditorLayout from "@/components/editor/editor-layout";
import { Button } from "@/components/ui/button";
import { useProjectDialogs } from "@/components/editor/use-project-dialogs";

const initialProjects = [
  { id: "project-1", name: "Northwind", slug: "northwind", shared: false },
  { id: "project-2", name: "Atlas Studio", slug: "atlas-studio", shared: true },
];

export default function EditorPage() {
  const projectDialogs = useProjectDialogs(initialProjects);

  return (
    <EditorLayout projectDialogs={projectDialogs}>
      <section className="flex min-h-[72vh] items-center justify-center px-2">
        <div className="w-full max-w-3xl text-center text-zinc-100">
          <h2 className="mb-3 text-3xl font-semibold tracking-tight">
            Create a project or open an existing one
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-7 text-zinc-400">
            Start a new architecture workspace, or choose a project from the sidebar.
          </p>
          <Button type="button" className="gap-2 bg-white/10 text-white hover:bg-white/15" onClick={projectDialogs.openCreateDialog}>
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </section>
    </EditorLayout>
  );
}
