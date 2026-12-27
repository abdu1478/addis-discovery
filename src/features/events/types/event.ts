export interface EventImage {
    src: string;
    alt: string;
    width: number;
    height: number;
}

export interface Event {
    id: string;
    slug: string;
    title: string;
    description?: string;
    category: string;
    area: string;
    venue: string;
    startDate: string;
    endDate?: string;
    priceLabel: string;
    image?: EventImage;
    location?: {
        lat: number;
        lng: number;
        address?: string;
    };
    /** Demo listing: labelled as such and kept out of search engines. */
    isSample: boolean;
}
