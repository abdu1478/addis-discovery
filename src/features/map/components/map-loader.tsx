"use client";

import dynamic from "next/dynamic";

const MapView = dynamic(() => import("./map-view"), {
    ssr: false,
    loading: () => (
        <div className="h-500px flex items-center justify-center rounded-2xl bg-zinc-100">
            <p className="text-sm text-zinc-500">Loading map...</p>
        </div>
    ),
});

export default function MapLoader() {
    return (
        <div className="h-500px w-full overflow-hidden rounded-2xl">
            <MapView />
        </div>
    );
}
