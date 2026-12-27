"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/Button";
import { signInWithGoogle } from "../actions";
import { GoogleIcon } from "./GoogleIcon";
import { Spinner } from "./SubmitButton";

function GoogleSubmit({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant="outline" fullWidth disabled={pending} aria-busy={pending}>
      {pending ? <Spinner /> : <GoogleIcon />}
      {pending ? "Redirecting to Google…" : label}
    </Button>
  );
}

interface GoogleButtonProps {
  /** Where to send the person after they sign in. */
  next: string;
  label?: string;
}

export function GoogleButton({ next, label = "Continue with Google" }: GoogleButtonProps) {
  return (
    <form action={signInWithGoogle}>
      <input type="hidden" name="next" value={next} />
      <GoogleSubmit label={label} />
    </form>
  );
}
