/** Every internal URL used by the UI. Pages that do not exist yet are still listed here so links stay consistent. */
export const routes = {
    home: "/",
    events: "/events",
    favorites: "/favorites",
    signIn: "/sign-in",
    signUp: "/sign-up",
    forgotPassword: "/forgot-password",
    submitEvent: "/organizer/events/new",
    admin: "/admin/dashboard",
    adminNewEvent: "/admin/events/new",
    guidelines: "/guidelines",
    resetPassword: "/reset-password",
    callback: "/callback",
    about: "/about",
    contact: "/contact",
    privacy: "/privacy",
    terms: "/terms",
} as const;

export const eventsRoute = {
    today: `${routes.events}?when=today`,
    weekend: `${routes.events}?when=weekend`,
    free: `${routes.events}?price=free`,
    byCategory: (category: string): string =>
        `${routes.events}?category=${encodeURIComponent(category)}`,
    byArea: (area: string): string =>
        `${routes.events}?area=${encodeURIComponent(area)}`,
} as const;

export const adminEventRoute = (id: string): string => `/admin/events/${id}`;
