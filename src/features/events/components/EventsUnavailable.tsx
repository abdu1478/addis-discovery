export function EventsUnavailable() {
    return (
        <p
            role="status"
            className="rounded-card border-border-strong text-foreground-muted border border-dashed p-10 text-center"
        >
            Events could not be loaded right now. Please try again in a moment.
        </p>
    );
}
