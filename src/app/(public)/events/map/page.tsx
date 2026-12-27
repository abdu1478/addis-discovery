import MapLoader from "@/features/map/components/map-loader";

export default function EventMapPage() {
    return (
        <main className="mx-auto max-w-7xl px-4 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-zinc-900">
                    Explore events on the map
                </h1>

                <p className="mt-2 text-zinc-600">
                    Discover experiences and events happening around Addis
                    Ababa.
                </p>
            </div>

            <MapLoader />
        </main>
    );
}
