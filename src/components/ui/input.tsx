import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-12 w-full rounded-[14px] border border-border bg-white px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-brand focus:ring-4 focus:ring-brand-soft",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
