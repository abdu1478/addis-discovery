import Link from "next/link";
import { getErrorMessage, getNotice } from "../lib/messages";
import { FormAlert } from "./FormAlert";

interface AuthNoticeProps {
  notice?: string;
  error?: string;
}

/** Shows the result of a redirect: email confirmed, password updated, or an expired link. */
export function AuthNotice({ notice, error }: AuthNoticeProps) {
  const success = getNotice(notice);
  const failure = getErrorMessage(error);
  if (!success && !failure) return null;

  return (
    <div className="space-y-3">
      {success ? (
        <FormAlert tone="success">
          <p>{success.text}</p>
          {success.action ? (
            <Link href={success.action.href} className="mt-2 inline-block font-semibold text-interactive hover:text-interactive-hover">
              {success.action.label}
            </Link>
          ) : null}
        </FormAlert>
      ) : null}
      {failure ? <FormAlert tone="error">{failure}</FormAlert> : null}
    </div>
  );
}
