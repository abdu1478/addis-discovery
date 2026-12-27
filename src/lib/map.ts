export interface GeoPoint {
    lat: number;
    lng: number;
}

export function googleMapsDirectionsUrl(
    destination: GeoPoint | string,
): string {
    const value =
        typeof destination === "string"
            ? destination
            : `${destination.lat},${destination.lng}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(value)}`;
}
