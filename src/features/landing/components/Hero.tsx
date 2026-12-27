import { AddisSkyline } from "@/components/scene/AddisSkyline";
import { CityScroll } from "@/components/scene/CityScroll";
import { Container } from "@/components/ui/Container";
import { HeroSearch } from "./HeroSearch";

export function Hero() {
    return (
        // Starts behind the floating header.
        <CityScroll labelledBy="hero-heading" className="-mt-19">
            <div className="absolute inset-0 bg-linear-to-b from-[#a9c4ff] via-[#d6ceff] to-[#ffe0b8]" />
            <div
                data-sky="dusk"
                className="from-primary-900 via-primary-600 absolute inset-0 bg-linear-to-b via-45% to-[#ff9a62] to-85% opacity-0"
            />
            <div
                data-sky="night"
                className="from-ink-950 via-primary-950 to-primary-800 absolute inset-0 bg-linear-to-b opacity-0"
            />
            <AddisSkyline id="evening" />

            <Container className="relative pt-24 lg:pt-28">
                <div data-day-copy>
                    <h1
                        id="hero-heading"
                        className="font-poster text-billboard max-w-[11ch] sm:max-w-none"
                    >
                        Discover what’s happening{" "}
                        <br className="hidden sm:block" />
                        in Addis Ababa
                    </h1>
                    <HeroSearch />
                </div>
                <p
                    data-night-copy
                    className="font-poster text-billboard scenes:block absolute top-24 right-0 left-0 hidden px-5 text-white opacity-0 sm:px-8 lg:top-28 lg:px-10"
                >
                    Jazz in Bole. <br />
                    Coffee in Kazanchis. <br />
                    Sunrise on Entoto.
                </p>
            </Container>
        </CityScroll>
    );
}
