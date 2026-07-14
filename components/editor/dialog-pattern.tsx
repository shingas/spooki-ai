import * as React from "react";

export interface DialogPatternProps {
  title: string;
  description: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export function DialogPattern({ title, description, footer, children }: DialogPatternProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-950/95 p-6 text-zinc-100 shadow-2xl shadow-black/50">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-zinc-50">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
      </div>
      <div className="space-y-4">{children}</div>
      {footer ? <div className="mt-6 flex items-center justify-end gap-3">{footer}</div> : null}
    </div>
  );
}
