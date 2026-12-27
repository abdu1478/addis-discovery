"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { setEventStatus } from "../actions";
import type { EventStatus } from "../queries/get-admin-events";

interface StatusButtonProps {
    id: string;
    title: string;
    status: EventStatus;
}

export function StatusButton({ id, title, status }: StatusButtonProps) {
    const isDraft = status === "draft";
    const [error, action, pending] = useActionState(
        () => setEventStatus(id, isDraft ? "published" : "draft"),
        null,
    );

    return (
        <form action={action}>
            <Button
                type="submit"
                size="sm"
                variant={isDraft ? "primary" : "outline"}
                disabled={pending}
            >
                {isDraft ? "Approve" : "Unpublish"}
                <span className="sr-only"> {title}</span>
            </Button>
            {error ? (
                <p role="alert" className="text-danger mt-2 text-sm">
                    {error}
                </p>
            ) : null}
        </form>
    );
}
