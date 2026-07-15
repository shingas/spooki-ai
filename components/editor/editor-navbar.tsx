import { UserButton } from "@clerk/nextjs";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

export interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onToggle: () => void;
}

export function EditorNavbar({ isSidebarOpen, onToggle }: EditorNavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-zinc-950/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-100 transition hover:bg-white/10"
          aria-label="Toggle sidebar"
        >
          {isSidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}
        </button>
        <div className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-200">Spooki AI</div>
        <div className="flex items-center">
          <UserButton />
        </div>
      </div>
    </header>
  );
}
