import React from "react";
import EditorLayout from "@/components/editor/editor-layout";

export default function EditorPage() {
  return (
    <EditorLayout>
      <section className="flex h-[72vh] items-center justify-center">
        <div className="w-full rounded-2xl border border-white/10 bg-white/3 p-8 text-center text-zinc-100">
          <h2 className="mb-2 text-2xl font-semibold">Editor Canvas</h2>
          <p className="text-sm text-zinc-300">This is a placeholder canvas area. Toggle the sidebar using the navbar button.</p>
        </div>
      </section>
    </EditorLayout>
  );
}
