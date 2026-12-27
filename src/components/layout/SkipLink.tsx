interface SkipLinkProps {
  targetId: string;
}

/** First focusable element on the page. Lets keyboard users jump past the header. */
export function SkipLink({ targetId }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-interactive focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
    >
      Skip to main content
    </a>
  );
}
