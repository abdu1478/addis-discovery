"use client";

import {
    startTransition,
    useActionState,
    type ReactNode,
    type SubmitEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { routes } from "@/config/routes";
import { FormAlert } from "@/features/auth/components/FormAlert";
import { eventCategories } from "@/features/events/data/categories";
import { neighborhoods } from "@/features/landing/data/neighborhoods";
import { cn } from "@/lib/cn";
import { saveEvent, type SaveEventState } from "../actions";
import type { EventField } from "../lib/event-form";
import { eventPictures } from "../lib/pictures";

interface EventFormProps {
    /** Null when adding a new event. */
    id: string | null;
    values: Record<EventField, string>;
}

const controlClasses =
    "h-12 w-full rounded-xl border border-border-strong bg-surface px-4 text-base text-foreground focus:border-interactive aria-invalid:border-danger";

export function EventForm({ id, values }: EventFormProps) {
    const [state, action, pending] = useActionState<SaveEventState, FormData>(
        saveEvent.bind(null, id),
        {},
    );

    // React clears a form after its `action` runs. Submitting by hand keeps what was typed when a check fails.
    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => action(formData));
    }

    /** Props shared by every control, wired to its label, hint and error. */
    function control(field: EventField) {
        return {
            id: field,
            name: field,
            defaultValue: values[field],
            "aria-invalid": state.errors?.[field] ? true : undefined,
            "aria-describedby": `${field}-note`,
        };
    }

    function field(
        name: EventField,
        label: string,
        children: ReactNode,
        hint?: string,
    ) {
        const error = state.errors?.[name];
        return (
            <div>
                <label
                    htmlFor={name}
                    className="mb-2 block text-sm font-semibold"
                >
                    {label}
                </label>
                {children}
                <p
                    id={`${name}-note`}
                    className={cn(
                        "mt-2 text-sm empty:hidden",
                        error
                            ? "text-danger font-medium"
                            : "text-foreground-muted",
                    )}
                >
                    {error ?? hint}
                </p>
            </div>
        );
    }

    const hasOwnPicture =
        values.picture &&
        !eventPictures.some((picture) => picture.src === values.picture);

    return (
        <form
            action={action}
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 max-w-2xl space-y-6"
        >
            {state.message ? (
                <FormAlert tone="error">{state.message}</FormAlert>
            ) : null}

            {field(
                "title",
                "Title",
                <input
                    {...control("title")}
                    required
                    className={controlClasses}
                />,
            )}
            {field(
                "description",
                "Description (optional)",
                <textarea
                    {...control("description")}
                    rows={6}
                    className={cn(controlClasses, "h-auto py-3")}
                />,
            )}
            {field(
                "category",
                "Category",
                <select
                    {...control("category")}
                    required
                    className={controlClasses}
                >
                    <option value="">Choose a category</option>
                    {eventCategories.map((category) => (
                        <option key={category.slug} value={category.slug}>
                            {category.name}
                        </option>
                    ))}
                </select>,
            )}

            <div className="grid gap-6 sm:grid-cols-2">
                {field(
                    "startsAt",
                    "Starts",
                    <input
                        {...control("startsAt")}
                        type="datetime-local"
                        required
                        className={controlClasses}
                    />,
                    "Addis Ababa time, on the international clock.",
                )}
                {field(
                    "endsAt",
                    "Ends (optional)",
                    <input
                        {...control("endsAt")}
                        type="datetime-local"
                        className={controlClasses}
                    />,
                )}
                {field(
                    "venue",
                    "Venue",
                    <input
                        {...control("venue")}
                        required
                        className={controlClasses}
                    />,
                )}
                {field(
                    "area",
                    "Area",
                    <>
                        <input
                            {...control("area")}
                            list="areas"
                            required
                            className={controlClasses}
                        />
                        <datalist id="areas">
                            {neighborhoods.map((area) => (
                                <option key={area.slug} value={area.name} />
                            ))}
                        </datalist>
                    </>,
                )}
                {field(
                    "address",
                    "Address (optional)",
                    <input
                        {...control("address")}
                        className={controlClasses}
                    />,
                )}
                {field(
                    "coordinates",
                    "Map location (optional)",
                    <input
                        {...control("coordinates")}
                        className={controlClasses}
                    />,
                    "In Google Maps, right-click the place, click the numbers to copy them, and paste them here.",
                )}
                {field(
                    "price",
                    "Price in birr",
                    <input
                        {...control("price")}
                        type="number"
                        min={0}
                        step={1}
                        className={controlClasses}
                    />,
                    "Use 0 for a free event.",
                )}
                {field(
                    "picture",
                    "Picture",
                    <select {...control("picture")} className={controlClasses}>
                        <option value="">No picture</option>
                        {hasOwnPicture ? (
                            <option value={values.picture}>
                                Current picture
                            </option>
                        ) : null}
                        {eventPictures.map((picture) => (
                            <option key={picture.src} value={picture.src}>
                                {picture.label}
                            </option>
                        ))}
                    </select>,
                )}
            </div>

            <div className="flex gap-3">
                <Button type="submit" disabled={pending}>
                    {pending
                        ? "Saving..."
                        : id
                          ? "Save changes"
                          : "Save as draft"}
                </Button>
                <ButtonLink href={routes.admin} variant="ghost">
                    Cancel
                </ButtonLink>
            </div>
        </form>
    );
}
