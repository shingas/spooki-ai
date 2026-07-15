"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export type ProjectDialogType = "create" | "rename" | "delete" | null;

export interface ProjectItem {
  id: string;
  name: string;
  slug: string;
  shared: boolean;
}

export interface UseProjectActionsResult {
  projects: ProjectItem[];
  setProjects: React.Dispatch<React.SetStateAction<ProjectItem[]>>;
  activeDialog: ProjectDialogType;
  draftName: string;
  selectedProjectId: string | null;
  isSubmitting: boolean;
  slugPreview: string;
  openCreateDialog: () => void;
  openRenameDialog: (project: ProjectItem) => void;
  openDeleteDialog: (project: ProjectItem) => void;
  closeDialog: () => void;
  setDraftName: (value: string) => void;
  createProject: () => Promise<void>;
  renameProject: () => void;
  deleteProject: () => void;
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function generateSuffix() {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return suffix;
}

export function useProjectActions(
  initialProjects: ProjectItem[]
): UseProjectActionsResult {
  const router = useRouter();
  const [projects, setProjects] = useState(initialProjects);
  const [activeDialog, setActiveDialog] = useState<ProjectDialogType>(null);
  const [draftName, setDraftName] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const slugSuffixRef = useRef("");

  const closeDialog = useCallback(() => {
    setActiveDialog(null);
    setSelectedProjectId(null);
    setDraftName("");
    setIsSubmitting(false);
    slugSuffixRef.current = "";
  }, []);

  const openCreateDialog = useCallback(() => {
    setActiveDialog("create");
    setSelectedProjectId(null);
    setDraftName("");
    slugSuffixRef.current = generateSuffix();
  }, []);

  const openRenameDialog = useCallback((project: ProjectItem) => {
    setActiveDialog("rename");
    setSelectedProjectId(project.id);
    setDraftName(project.name);
  }, []);

  const openDeleteDialog = useCallback((project: ProjectItem) => {
    setActiveDialog("delete");
    setSelectedProjectId(project.id);
    setDraftName(project.name);
  }, []);

  const createProject = useCallback(async () => {
    const trimmedName = draftName.trim();
    if (!trimmedName) return;

    setIsSubmitting(true);

    try {
      const slug = `${createSlug(trimmedName)}-${slugSuffixRef.current}`;

      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedName, slug }),
      });

      if (!response.ok) {
        throw new Error("Failed to create project");
      }

      const created = await response.json();

      setProjects((prev) => [
        { id: created.id, name: created.name, slug: created.slug, shared: false },
        ...prev,
      ]);

      closeDialog();
      router.push(`/editor/${created.slug}`);
    } catch {
      setIsSubmitting(false);
    }
  }, [closeDialog, draftName, router]);

  const renameProject = useCallback(() => {
    const trimmedName = draftName.trim();
    if (!trimmedName || !selectedProjectId) return;

    setIsSubmitting(true);

    fetch(`/api/projects/${selectedProjectId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: trimmedName }),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to rename project");
        return response.json();
      })
      .then((updated) => {
        setProjects((prev) =>
          prev.map((project) =>
            project.id === selectedProjectId
              ? { ...project, name: updated.name, slug: updated.slug }
              : project
          )
        );
        closeDialog();
      })
      .catch(() => {
        setIsSubmitting(false);
      });
  }, [closeDialog, draftName, selectedProjectId]);

  const deleteProject = useCallback(() => {
    if (!selectedProjectId) return;

    setIsSubmitting(true);

    fetch(`/api/projects/${selectedProjectId}`, { method: "DELETE" })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to delete project");

        const deletedSlug = projects.find(
          (p) => p.id === selectedProjectId
        )?.slug;

        setProjects((prev) =>
          prev.filter((project) => project.id !== selectedProjectId)
        );

        closeDialog();

        // If deleting the active workspace, redirect to editor home
        if (deletedSlug && window.location.pathname.includes(deletedSlug)) {
          router.push("/editor");
        } else {
          router.refresh();
        }
      })
      .catch(() => {
        setIsSubmitting(false);
      });
  }, [closeDialog, projects, router, selectedProjectId]);

  const slugPreview = useMemo(() => {
    if (activeDialog !== "create") return "";
    const slug = createSlug(draftName);
    return slug ? `${slug}-${slugSuffixRef.current}` : "";
  }, [activeDialog, draftName]);

  return {
    projects,
    setProjects,
    activeDialog,
    draftName,
    selectedProjectId,
    isSubmitting,
    slugPreview,
    openCreateDialog,
    openRenameDialog,
    openDeleteDialog,
    closeDialog,
    setDraftName,
    createProject,
    renameProject,
    deleteProject,
  };
}
