import type { ReactNode, SVGProps } from "react";

export type IconName =
    | "search"
    | "calendar"
    | "map-pin"
    | "music"
    | "image"
    | "coffee"
    | "laptop"
    | "trophy"
    | "users"
    | "sparkles"
    | "moon"
    | "book-open"
    | "ticket"
    | "bookmark"
    | "share"
    | "shield-check"
    | "send"
    | "arrow-right"
    | "menu"
    | "close"
    | "chevron-down"
    | "check"
    | "globe"
    | "clock"
    | "eye"
    | "eye-off";

const iconPaths: Record<IconName, ReactNode> = {
    search: (
        <>
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.2-4.2" />
        </>
    ),
    calendar: (
        <>
            <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
            <path d="M3.5 10h17M8 3v4M16 3v4" />
        </>
    ),
    "map-pin": (
        <>
            <path d="M12 21s6.8-5.9 6.8-11.2a6.8 6.8 0 1 0-13.6 0C5.2 15.1 12 21 12 21Z" />
            <circle cx="12" cy="9.8" r="2.4" />
        </>
    ),
    music: (
        <>
            <path d="M9 18V6.5l10-2V16" />
            <circle cx="6.5" cy="18" r="2.5" />
            <circle cx="16.5" cy="16" r="2.5" />
        </>
    ),
    image: (
        <>
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <circle cx="9" cy="10" r="1.8" />
            <path d="m21 16-5-5-8 8" />
        </>
    ),
    coffee: (
        <>
            <path d="M5 9.5h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14V9.5Z" />
            <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H15.5" />
            <path d="M8.5 3.5V6M12.5 3.5V6" />
        </>
    ),
    laptop: (
        <>
            <rect x="4.5" y="5" width="15" height="10.5" rx="1.8" />
            <path d="M2.5 19h19" />
        </>
    ),
    trophy: (
        <>
            <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
            <path d="M8 6H5v1.5A3 3 0 0 0 8 10.5M16 6h3v1.5a3 3 0 0 1-3 3M12 13v4M8.5 20h7M10 17h4" />
        </>
    ),
    users: (
        <>
            <circle cx="9" cy="8" r="3.2" />
            <path d="M3 19.5a6 6 0 0 1 12 0" />
            <circle cx="17.2" cy="9" r="2.6" />
            <path d="M16.5 14.3a5 5 0 0 1 4.5 5" />
        </>
    ),
    sparkles: (
        <>
            <path d="m12 3.5 1.9 5 5 1.9-5 1.9-1.9 5-1.9-5-5-1.9 5-1.9 1.9-5Z" />
            <path d="m19 15.5.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
        </>
    ),
    moon: <path d="M20 14.2A8.2 8.2 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2Z" />,
    "book-open": (
        <>
            <path d="M12 6.5C10.5 5 8 4.5 4 4.5v13c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-13c-4 0-6.5.5-8 2Z" />
            <path d="M12 6.5v13" />
        </>
    ),
    ticket: (
        <>
            <path d="M4 6.5h16a1 1 0 0 1 1 1V10a2 2 0 0 0 0 4v2.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V14a2 2 0 0 0 0-4V7.5a1 1 0 0 1 1-1Z" />
            <path d="M14 6.5v11" strokeDasharray="1.5 2.5" />
        </>
    ),
    bookmark: (
        <path d="M6.5 4h11a.5.5 0 0 1 .5.5V20l-6-4-6 4V4.5a.5.5 0 0 1 .5-.5Z" />
    ),
    share: (
        <>
            <circle cx="6" cy="12" r="2.5" />
            <circle cx="18" cy="6" r="2.5" />
            <circle cx="18" cy="18" r="2.5" />
            <path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" />
        </>
    ),
    "shield-check": (
        <>
            <path d="M12 3l7 3v5.2c0 4.4-2.9 8-7 9.8-4.1-1.8-7-5.4-7-9.8V6l7-3Z" />
            <path d="m8.8 12 2.2 2.2 4.2-4.4" />
        </>
    ),
    send: (
        <>
            <path d="M21 3 10.5 13.5" />
            <path d="m21 3-6.5 18-4-7.5L3 9.5 21 3Z" />
        </>
    ),
    "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    "chevron-down": <path d="m6 9 6 6 6-6" />,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    globe: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
        </>
    ),
    clock: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </>
    ),
    eye: (
        <>
            <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
        </>
    ),
    "eye-off": (
        <>
            <path d="M3 3l18 18" />
            <path d="M6.6 7.7A16.6 16.6 0 0 0 2 12s3.6 6.5 10 6.5c1.5 0 2.9-.3 4.1-.8" />
            <path d="M10.6 5.6c.46-.07.93-.1 1.4-.1 6.4 0 10 6.5 10 6.5a17 17 0 0 1-3.2 4" />
            <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
        </>
    ),
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
    name: IconName;
    size?: number | string;
    /** Accessible name. Leave empty for decorative icons, which are hidden from screen readers. */
    label?: string;
}

export function Icon({
    name,
    size = 24,
    label,
    className,
    ...rest
}: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            role={label ? "img" : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            focusable="false"
            className={className}
            {...rest}
        >
            {iconPaths[name]}
        </svg>
    );
}
