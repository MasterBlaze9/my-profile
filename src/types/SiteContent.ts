export type Language = 'en' | 'pt';

export interface SiteProject {
	name: string;
	description: string;
	tags: string[];
	image: string;
	source: string;
	demo?: string;
}

export interface SiteContent {
	name: string;
	role: string;
	location: string;
	hero: { greeting: string; tagline: string; intro: string };
	projects: SiteProject[];
	skills: { title: string; items: string[] }[];
	about: string[];
	interests: { title: string; text: string }[];
	timeline: { kind: 'work' | 'study'; date: string; title: string; place: string; text?: string }[];
	stamps: { title: string; issuer?: string; year?: string }[];
}
