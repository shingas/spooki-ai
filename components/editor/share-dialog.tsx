"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface Collaborator {
  email: string;
  name: string | null;
  imageUrl: string | null;
}

interface ShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  projectSlug: string;
  isOwner: boolean;
}

export function ShareDialog({
  isOpen,
  onClose,
  projectId,
  projectSlug,
  isOwner,
}: ShareDialogProps) {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [isInviting, setIsInviting] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const fetchCollaborators = useCallback(async () => {
    if (!isOpen) return;

    setIsLoading(true);
    try {
      const response = await fetch(`/api/projects/${projectId}/collaborators`);
      if (response.ok) {
        const data = await response.json();
        setCollaborators(data.collaborators ?? []);
      }
    } catch {
      // Silently fail - collaborators will show empty
    } finally {
      setIsLoading(false);
    }
  }, [isOpen, projectId]);

  useEffect(() => {
    fetchCollaborators();
  }, [fetchCollaborators]);

  const handleInvite = useCallback(async () => {
    const email = inviteEmail.trim().toLowerCase();
    if (!email || !email.includes("@")) return;

    setIsInviting(true);
    try {
      const response = await fetch(
        `/api/projects/${projectId}/collaborators`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      if (response.ok) {
        setInviteEmail("");
        await fetchCollaborators();
      }
    } catch {
      // Silently fail
    } finally {
      setIsInviting(false);
    }
  }, [inviteEmail, projectId, fetchCollaborators]);

  const handleRemove = useCallback(
    async (email: string) => {
      try {
        const response = await fetch(
          `/api/projects/${projectId}/collaborators`,
          {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          }
        );

        if (response.ok) {
          await fetchCollaborators();
        }
      } catch {
        // Silently fail
      }
    },
    [projectId, fetchCollaborators]
  );

  const handleCopyLink = useCallback(() => {
    const url = `${window.location.origin}/editor/${projectSlug}`;
    navigator.clipboard.writeText(url).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [projectSlug]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <DialogContent className="max-w-md border-white/10 bg-zinc-950/95 p-0">
        <div className="space-y-5 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-zinc-50">Share project</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                {isOwner
                  ? "Invite collaborators to work on this project."
                  : "View who has access to this project."}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-zinc-100"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Copy Link */}
          <div className="flex items-center gap-2">
            <div className="flex-1 truncate rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300">
              {typeof window !== "undefined"
                ? `${window.location.origin}/editor/${projectSlug}`
                : `/editor/${projectSlug}`}
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
              className="shrink-0 gap-1.5"
            >
              {isCopied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </Button>
          </div>

          {/* Invite Form (Owner Only) */}
          {isOwner && (
            <div className="flex items-center gap-2">
              <Input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="Enter email address"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleInvite();
                  }
                }}
                className="flex-1"
              />
              <Button
                type="button"
                onClick={handleInvite}
                disabled={!inviteEmail.trim() || isInviting}
              >
                {isInviting ? "Adding..." : "Add"}
              </Button>
            </div>
          )}

          {/* Collaborator List */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
              Collaborators
            </p>
            {isLoading ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-400">
                Loading...
              </div>
            ) : collaborators.length > 0 ? (
              <div className="space-y-2">
                {collaborators.map((collaborator) => (
                  <div
                    key={collaborator.email}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3"
                  >
                    <div className="flex items-center gap-3">
                      {collaborator.imageUrl ? (
                        <img
                          src={collaborator.imageUrl}
                          alt=""
                          className="h-8 w-8 rounded-full"
                        />
                      ) : (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-medium text-zinc-300">
                          {(collaborator.name ?? collaborator.email)
                            .charAt(0)
                            .toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-zinc-100">
                          {collaborator.name ?? collaborator.email}
                        </p>
                        {collaborator.name && (
                          <p className="text-xs text-zinc-400">
                            {collaborator.email}
                          </p>
                        )}
                      </div>
                    </div>
                    {isOwner && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemove(collaborator.email)}
                        className="text-zinc-400 hover:text-rose-400"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-400">
                No collaborators yet.
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
