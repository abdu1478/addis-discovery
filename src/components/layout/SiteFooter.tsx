import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { cacheLife } from "next/cache";

async function CopyrightYear() {
    "use cache";
    cacheLife("days");
    return new Date().getFullYear();
}

export function SiteFooter() {
    return (
        <footer className="bg-ink-950 text-foreground-inverse-muted">
            <Container className="py-14 lg:py-20">
                <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
                    <div className="max-w-sm">
                        <Logo inverse />
                        <p className="mt-5 leading-relaxed">
                            Addis Discovery helps people find events and things
                            to do in {siteConfig.city}, {siteConfig.country},
                            and helps organizers reach them.
                        </p>
                        <div className="mt-6">
                            <ButtonLink
                                href={siteConfig.social.telegramUrl}
                                variant="inverse"
                                size="sm"
                            >
                                Follow on Telegram
                            </ButtonLink>
                        </div>
                    </div>

                    <div className="grid gap-10 sm:grid-cols-3">
                        {footerNav.map((group) => (
                            <nav key={group.title} aria-label={group.title}>
                                <h2 className="text-base font-bold text-white">
                                    {group.title}
                                </h2>
                                <ul className="mt-4 space-y-1">
                                    {group.links.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="inline-flex min-h-10 items-center transition-colors hover:text-white"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ))}
                    </div>
                </div>

                <div className="mt-14 border-t border-white/10 pt-6 text-sm">
                    <p>
                        &copy; <CopyrightYear /> {siteConfig.name}. Made in{" "}
                        {siteConfig.city}.
                    </p>
                </div>
            </Container>
        </footer>
    );
}
