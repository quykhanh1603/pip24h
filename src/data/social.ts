// Official ReviewNest social profiles — single source for the footer, the About
// page contact section and the Organization JSON-LD `sameAs` list.
// Icon paths: Simple Icons (CC0), 24x24 viewBox.
//
// Empty since 12/12/2026: the former Pip24h channels went with that brand.
// To add a channel, push an entry like
//   { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/…', color: '#1877F2', icon: '<svg path d>' }
// and SocialLinks.astro, the About pages and the JSON-LD pick it up automatically.

export interface SocialLink {
	key: string;
	label: string;
	href: string;
	/** Brand colour used for the hover state and the button icon. */
	color: string;
	/** SVG path data (24x24 viewBox). */
	icon: string;
}

export const socialLinks: readonly SocialLink[] = [];
