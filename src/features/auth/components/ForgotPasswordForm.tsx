"use client";

import { useActionState, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { requestPasswordReset } from "../actions";
import { useFocusOnError } from "../hooks/use-focus-on-error";
import { initialAuthState } from "../types";
import { FormAlert } from "./FormAlert";
import { FormField } from "./FormField";
import { SubmitButton } from "./SubmitButton";

export function ForgotPasswordForm() {
    const [attempt, setAttempt] = useState(0);
    const [email, setEmail] = useState("");

    return (
        <ForgotPasswordFormInner
            key={attempt}
            defaultEmail={email}
            onReset={(previousEmail) => {
                setEmail(previousEmail);
                setAttempt((count) => count + 1);
            }}
        />
    );
}

interface InnerProps {
    defaultEmail: string;
    onReset: (email: string) => void;
}

function ForgotPasswordFormInner({ defaultEmail, onReset }: InnerProps) {
    const [state, formAction] = useActionState(
        requestPasswordReset,
        initialAuthState,
    );
    const formRef = useRef<HTMLFormElement>(null);
    useFocusOnError(formRef, state);

    if (state.status === "success") {
        return (
            <div className="space-y-4">
                <FormAlert tone="success">{state.message}</FormAlert>
                <p className="text-foreground-muted text-sm">
                    Nothing after a minute? Check your spam folder, then you can
                    ask for another link.
                </p>
                <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={() => onReset(state.email ?? "")}
                >
                    Go Back
                </Button>
            </div>
        );
    }

    return (
        <form
            ref={formRef}
            action={formAction}
            noValidate
            className="space-y-5"
        >
            {state.status === "error" && state.message ? (
                <FormAlert tone="error">{state.message}</FormAlert>
            ) : null}

            <FormField
                id="email"
                name="email"
                type="email"
                label="Email address"
                autoComplete="email"
                inputMode="email"
                required
                defaultValue={state.email ?? defaultEmail}
                error={state.fieldErrors?.email}
            />

            <SubmitButton pendingLabel="Sending link…">
                Send reset link
            </SubmitButton>
        </form>
    );
}
