import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface FormAlertProps {
  tone: "error" | "success";
  children: ReactNode;
  className?: string;
}

/**
 * Errors use role="alert" (announced at once, and focusable so the form can move focus here).
 * Success uses role="status" (announced politely).
 */
export function FormAlert({ tone, children, className }: FormAlertProps) {
  const isError = tone === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      tabIndex={isError ? -1 : undefined}
      className={cn(
        "flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed text-foreground",
        isError ? "border-danger/40 bg-danger/10" : "border-success/40 bg-success/10",
        className,
      )}
    >
      <Icon
        name={isError ? "close" : "check"}
        size={20}
        className={cn("mt-0.5 shrink-0", isError ? "text-danger" : "text-success")}
      />
      <div>{children}</div>
    </div>
  );
}
