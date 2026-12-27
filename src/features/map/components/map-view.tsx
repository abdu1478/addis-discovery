"use client";

import { MapContainer, TileLayer } from "react-leaflet";

import {
    ADDIS_CENTER,
    DEFAULT_ZOOM,
    MAP_ATTRIBUTION,
    MAP_TILE_URL,
} from "../lib/map-config";

export default function MapView() {
    return (
        <MapContainer
            center={ADDIS_CENTER}
            zoom={DEFAULT_ZOOM}
            scrollWheelZoom
            className="h-full w-full rounded-2xl"
        >
            <TileLayer
                attribution={MAP_ATTRIBUTION}
                url={MAP_TILE_URL}
                maxZoom={19}
            />
        </MapContainer>
    );
}
