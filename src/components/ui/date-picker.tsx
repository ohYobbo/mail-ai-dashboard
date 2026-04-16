"use client";

import dayjs from "dayjs";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
}

export function DatePicker({ value, onChange }: DatePickerProps) {
  const selected = value ? dayjs(value) : dayjs();
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(selected.startOf("month"));
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelWidth = 280;
  const panelHeight = 320;

  const getPosition = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) {
      return null;
    }

    const spaceBelow = window.innerHeight - rect.bottom;
    const top =
      spaceBelow < panelHeight
        ? Math.max(12, rect.top - panelHeight - 10)
        : rect.bottom + 10;
    const left = Math.min(
      Math.max(12, rect.left),
      window.innerWidth - panelWidth - 12,
    );

    return { top, left };
  };

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) {
      return;
    }

    const updatePosition = () => {
      const nextPosition = getPosition();
      if (!nextPosition) {
        return;
      }

      setPosition(nextPosition);
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target)) {
        return;
      }

      const panel = document.getElementById("date-picker-panel");
      if (panel?.contains(target)) {
        return;
      }

      setPosition(null);
      setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  const days = useMemo(() => {
    const start = month.startOf("week");
    return Array.from({ length: 42 }, (_, index) => start.add(index, "day"));
  }, [month]);

  const panel = open && typeof document !== "undefined"
    ? createPortal(
        <div
          id="date-picker-panel"
          className="fixed z-[80] w-[280px] rounded-[18px] border border-border-strong bg-white p-3 shadow-[0_20px_60px_rgba(15,23,42,0.16)]"
          style={{
            top: position?.top ?? -9999,
            left: position?.left ?? -9999,
            visibility: position ? "visible" : "hidden",
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              className="rounded-full px-2 py-1 text-xs text-muted hover:bg-slate-100 hover:text-foreground"
              onClick={() => setMonth((current) => current.subtract(1, "month"))}
            >
              ←
            </button>
            <p className="text-sm font-semibold text-foreground">{month.format("YYYY 年 M 月")}</p>
            <button
              type="button"
              className="rounded-full px-2 py-1 text-xs text-muted hover:bg-slate-100 hover:text-foreground"
              onClick={() => setMonth((current) => current.add(1, "month"))}
            >
              →
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 text-center text-[11px] text-muted">
            {["日", "一", "二", "三", "四", "五", "六"].map((label) => (
              <span key={label} className="py-1.5">
                {label}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day) => {
              const isCurrentMonth = day.month() === month.month();
              const isSelected = day.format("YYYY-MM-DD") === selected.format("YYYY-MM-DD");

              return (
                <button
                  key={day.toString()}
                  type="button"
                  onClick={() => {
                    onChange(day.format("YYYY-MM-DD"));
                    setPosition(null);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex h-8 items-center justify-center rounded-[10px] text-xs transition-colors",
                    isSelected
                      ? "bg-slate-950 text-white"
                      : isCurrentMonth
                        ? "text-foreground hover:bg-slate-100"
                        : "text-slate-300 hover:bg-slate-50",
                  )}
                >
                  {day.date()}
                </button>
              );
            })}
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <div className="relative">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            if (open) {
              setPosition(null);
              setOpen(false);
              return;
            }

            const nextPosition = getPosition();
            if (nextPosition) {
              setPosition(nextPosition);
            }
            setOpen(true);
          }}
          className="flex h-12 w-full items-center justify-between rounded-[14px] border border-border bg-white px-4 text-sm text-foreground transition-colors hover:border-border-strong"
        >
          <span>{selected.format("YYYY-MM-DD")}</span>
          <span className="text-muted">▾</span>
        </button>
      </div>
      {panel}
    </>
  );
}
