"use client";

import { useMemo } from "react";
import { X, Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  const tabs = useMemo(
    () => [
      { value: "my-projects", label: "My Projects" },
      { value: "shared", label: "Shared" },
    ],
    []
  );

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-full max-w-sm border-r border-white/10 bg-zinc-950/95 px-5 py-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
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

      <Tabs defaultValue="my-projects">
        <TabsList className="mb-4 w-full">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="flex-1">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="my-projects">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-zinc-300">
            No projects yet.
          </div>
        </TabsContent>

        <TabsContent value="shared">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-zinc-300">
            No shared projects yet.
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-auto pt-6">
        <Button className="w-full justify-center gap-2 bg-white/10 text-white hover:bg-white/15">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>
    </div>
  );
}
