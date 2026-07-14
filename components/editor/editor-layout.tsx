"use client";

import React, { useState } from "react";
import { EditorNavbar } from "./editor-navbar";
import { ProjectSidebar } from "./project-sidebar";

export function EditorLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((v) => !v);

  return (
    <div className="min-h-screen bg-transparent">
      <EditorNavbar isSidebarOpen={isOpen} onToggle={toggle} />

      <ProjectSidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />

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
