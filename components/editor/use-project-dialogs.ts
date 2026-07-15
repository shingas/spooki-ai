import { useCallback, useMemo, useState } from "react";

export type ProjectDialogType = "create" | "rename" | "delete" | null;

export interface ProjectItem {
  id: string;
  name: string;
  slug: string;
  shared: boolean;
}

export interface UseProjectDialogsResult {
  projects: ProjectItem[];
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
  createProject: () => void;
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

export function useProjectDialogs(initialProjects: ProjectItem[]): UseProjectDialogsResult {
  const [projects, setProjects] = useState(initialProjects);
  const [activeDialog, setActiveDialog] = useState<ProjectDialogType>(null);
  const [draftName, setDraftName] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const closeDialog = useCallback(() => {
    setActiveDialog(null);
    setSelectedProjectId(null);
    setDraftName("");
    setIsSubmitting(false);
  }, []);

  const openCreateDialog = useCallback(() => {
    setActiveDialog("create");
    setSelectedProjectId(null);
    setDraftName("");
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

  const createProject = useCallback(() => {
    const trimmedName = draftName.trim();
    if (!trimmedName) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const newProject: ProjectItem = {
        id: `project-${Date.now()}`,
        name: trimmedName,
        slug: createSlug(trimmedName),
        shared: false,
      };

      setProjects((prev) => [newProject, ...prev]);
      setIsSubmitting(false);
      closeDialog();
    }, 180);
  }, [closeDialog, draftName]);

  const renameProject = useCallback(() => {
    const trimmedName = draftName.trim();
    if (!trimmedName || !selectedProjectId) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === selectedProjectId
            ? {
                ...project,
                name: trimmedName,
                slug: createSlug(trimmedName),
              }
            : project
        )
      );
      setIsSubmitting(false);
      closeDialog();
    }, 180);
  }, [closeDialog, draftName, selectedProjectId]);

  const deleteProject = useCallback(() => {
    if (!selectedProjectId) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setProjects((prev) => prev.filter((project) => project.id !== selectedProjectId));
      setIsSubmitting(false);
      closeDialog();
    }, 180);
  }, [closeDialog, selectedProjectId]);

  const slugPreview = useMemo(() => createSlug(draftName), [draftName]);

  return {
    projects,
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
