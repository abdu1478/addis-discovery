export const ADDIS_CENTER: [number, number] = [8.9806, 38.7578];

export const DEFAULT_ZOOM = 12;

export const MAP_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

export const MAP_ATTRIBUTION =
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
export const mapConfig = {
    /** OSM's own server is fine for launch. For real traffic, set NEXT_PUBLIC_MAP_TILE_URL to a provider URL (MapTiler, Stadia, ...). */
    tileUrl:
        process.env.NEXT_PUBLIC_MAP_TILE_URL ??
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    maxZoom: 19,
    zoom: 15,
    attributionHref: "https://www.openstreetmap.org/copyright",
} as const;
