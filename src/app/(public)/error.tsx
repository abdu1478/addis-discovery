"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function PublicError() {
    return (
        <Container className="py-20 text-center">
            <h1 className="font-display text-heading font-bold">
                This page could not load
            </h1>
            <p className="text-foreground-muted mt-3 mb-6">
                Something went wrong on our side. Please try again in a moment.
            </p>
            <Button type="button" onClick={() => window.location.reload()}>
                Try again
            </Button>
        </Container>
    );
}
