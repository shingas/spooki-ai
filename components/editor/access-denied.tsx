import Link from "next/link";
import { Lock } from "lucide-react";

export function AccessDenied() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-base">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bg-elevated">
          <Lock className="h-6 w-6 text-text-muted" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-semibold text-text-primary">Access Denied</h1>
          <p className="text-sm text-text-muted">
            You don&apos;t have access to this project.
          </p>
        </div>
        <Link
          href="/editor"
          className="mt-2 text-sm text-text-muted transition hover:text-text-primary"
        >
          Back to projects
        </Link>
      </div>
    </div>
  );
}
