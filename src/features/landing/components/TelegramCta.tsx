import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionIds } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { TelegramPostPreview } from "./TelegramPostPreview";

export function TelegramCta() {
    return (
        <Section id={sectionIds.telegram} tone="secondary">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div>
                    <SectionHeading
                        sectionId={sectionIds.telegram}
                        tone="inverse"
                        title="Get new events on Telegram"
                        description="We post each new event to our Telegram channel as soon as it is approved, with the date, place and price. Tap the link to see photos, the map and ticket details here."
                    />
                    <p className="text-foreground-inverse-muted mt-4">
                        The channel also links to our support group, so you can
                        report a problem or ask a question.
                    </p>
                    <div className="mt-8">
                        <ButtonLink
                            href={siteConfig.social.telegramUrl}
                            variant="accent"
                            size="lg"
                        >
                            <Icon name="send" size={20} />
                            Join the Telegram channel
                        </ButtonLink>
                    </div>
                </div>

                <Suspense>
                    <TelegramPostPreview />
                </Suspense>
            </div>
        </Section>
    );
}
