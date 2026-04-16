import { ReactNode } from "react";

interface DialogProps {
  open: boolean;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
}

export function Dialog({
  open,
  title,
  description,
  children,
  footer,
  onClose,
}: DialogProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/48 p-4 backdrop-blur-[6px]">
      <div className="w-full max-w-xl overflow-hidden rounded-[28px] border border-border-strong bg-white shadow-[0_30px_80px_rgba(15,23,42,0.22)]">
        <div className="border-b border-border bg-slate-50/80 px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="cal-title text-2xl font-semibold text-foreground">{title}</h2>
              {description ? (
                <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              ) : null}
            </div>
            <button
              className="rounded-full p-2 text-muted transition-colors hover:bg-white hover:text-foreground"
              onClick={onClose}
              type="button"
              aria-label="关闭"
            >
              ×
            </button>
          </div>
        </div>
        <div className="bg-white px-6 py-5">{children}</div>
        {footer ? <div className="border-t border-border bg-slate-50/70 px-6 py-4">{footer}</div> : null}
      </div>
    </div>
  );
}
