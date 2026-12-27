"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    id: string;
    name: string;
    label: string;
    error?: string;
    hint?: string;
    showToggle?: boolean;
}

const fieldClasses =
    "h-12 w-full rounded-xl border border-border-strong bg-surface px-4 text-base text-foreground placeholder:text-ink-500 focus:border-interactive disabled:opacity-60";

/**
 * Label + input + hint + error, wired together with aria-describedby.
 * type="password" automatically gets a show/hide toggle.
 */
export function FormField({
    id,
    label,
    error,
    hint,
    type = "text",
    showToggle,
    className,
    ...input
}: FormFieldProps) {
    const [visible, setVisible] = useState(false);
    const isPassword = type === "password";
    const hasToggle = isPassword && showToggle;
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const describedBy =
        [hint ? hintId : null, error ? errorId : null]
            .filter(Boolean)
            .join(" ") || undefined;

    return (
        <div>
            <label
                htmlFor={id}
                className="text-foreground mb-2 block text-sm font-semibold"
            >
                {label}
            </label>

            <div className="relative">
                <input
                    id={id}
                    type={isPassword && visible ? "text" : type}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy}
                    autoCapitalize="none"
                    spellCheck={false}
                    className={cn(
                        fieldClasses,
                        hasToggle && "pr-14",
                        error && "border-danger",
                        className,
                    )}
                    {...input}
                />

                {isPassword && hasToggle ? (
                    <button
                        type="button"
                        onClick={() => setVisible((value) => !value)}
                        aria-label="Show password"
                        aria-pressed={visible}
                        aria-controls={id}
                        className="text-foreground-muted hover:text-foreground absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full transition-colors"
                    >
                        <Icon name={visible ? "eye-off" : "eye"} size={20} />
                    </button>
                ) : null}
            </div>

            {hint && !error ? (
                <p id={hintId} className="text-foreground-muted mt-2 text-sm">
                    {hint}
                </p>
            ) : null}
            {error ? (
                <p
                    id={errorId}
                    className="text-danger mt-2 text-sm font-medium"
                >
                    {error}
                </p>
            ) : null}
        </div>
    );
}
