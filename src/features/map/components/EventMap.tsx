"use client";

import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { mapConfig } from "@/features/map/lib/map-config";

interface EventMapProps {
    lat: number;
    lng: number;
    venue: string;
    /** Google Maps directions link. Tapping the map opens it. */
    directionsUrl: string;
}

const PIN_HTML = `
  <div style="color:var(--color-interactive);filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))">
    <svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true">
      <path d="M18 43C18 43 33 28.5 33 17.5a15 15 0 1 0-30 0C3 28.5 18 43 18 43Z" fill="currentColor" stroke="#fff" stroke-width="2.5"/>
      <circle cx="18" cy="17.5" r="6" fill="#fff"/>
    </svg>
  </div>`;

export function EventMap({ lat, lng, venue, directionsUrl }: EventMapProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        let map: LeafletMap | undefined;
        let cancelled = false;

        async function init() {
            try {
                const { default: L } = await import("leaflet");
                if (cancelled || !el) return;

                map = L.map(el, {
                    center: [lat, lng],
                    zoom: mapConfig.zoom,
                    zoomControl: false,
                    attributionControl: false, // credit is shown under the map instead
                    dragging: false,
                    touchZoom: false,
                    doubleClickZoom: false,
                    scrollWheelZoom: false,
                    boxZoom: false,
                    keyboard: false,
                });

                L.tileLayer(mapConfig.tileUrl, {
                    maxZoom: mapConfig.maxZoom,
                }).addTo(map);
                L.marker([lat, lng], {
                    icon: L.divIcon({
                        className: "",
                        html: PIN_HTML,
                        iconSize: [36, 44],
                        iconAnchor: [18, 44],
                    }),
                    interactive: false,
                    keyboard: false,
                }).addTo(map);

                requestAnimationFrame(() => map?.invalidateSize());
            } catch {
                // Leaflet failed to load: the placeholder and the link stay, so the user can still get directions.
            }
        }

        let observer: IntersectionObserver | undefined;
        if ("IntersectionObserver" in window) {
            observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry?.isIntersecting) {
                        observer?.disconnect();
                        void init();
                    }
                },
                { rootMargin: "200px" },
            );
            observer.observe(el);
        } else {
            void init();
        }

        return () => {
            cancelled = true;
            observer?.disconnect();
            map?.remove();
        };
    }, [lat, lng]);

    return (
        <figure className="mt-5">
            <div className="rounded-panel border-border bg-surface-muted relative h-64 overflow-hidden border sm:h-80">
                {/* Shown until the map loads, and kept if it never does. */}
                <div
                    aria-hidden="true"
                    className="text-foreground-muted absolute inset-0 flex flex-col items-center justify-center gap-2"
                >
                    <Icon
                        name="map-pin"
                        size={28}
                        className="text-interactive"
                    />
                    <span className="text-sm">Map</span>
                </div>

                <div
                    ref={containerRef}
                    aria-hidden="true"
                    className="absolute inset-0 z-0"
                />

                <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${venue} in Google Maps for directions (opens in a new tab)`}
                    className="absolute inset-0 z-10"
                >
                    <span className="bg-surface text-foreground shadow-pop absolute right-3 bottom-3 rounded-full px-4 py-2 text-sm font-semibold">
                        Open in Google Maps
                    </span>
                </a>
            </div>

            <figcaption className="text-foreground-muted mt-2 text-xs">
                Map data &copy;{" "}
                <a
                    href={mapConfig.attributionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground underline"
                >
                    OpenStreetMap
                </a>{" "}
                contributors
            </figcaption>
        </figure>
    );
}
