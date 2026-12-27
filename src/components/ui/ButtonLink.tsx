import Link from "next/link";
import type { ReactNode } from "react";
import {
    buttonStyles,
    type ButtonSize,
    type ButtonVariant,
} from "./button-styles";

interface ButtonLinkProps {
    href: string;
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    className?: string;
    onClick?: () => void;
}

const externalPattern = /^https?:\/\//;

export function ButtonLink({
    href,
    children,
    variant,
    size,
    fullWidth,
    className,
    onClick,
}: ButtonLinkProps) {
    const classes = buttonStyles({ variant, size, fullWidth, className });

    if (externalPattern.test(href)) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
                onClick={onClick}
            >
                {children}
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        );
    }

    return (
        <Link href={href} className={classes} onClick={onClick}>
            {children}
        </Link>
    );
}
