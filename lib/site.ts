export const SITE = {
	name: "Luka Adzic",
	url: "https://lukaadzic.dev",
	title: "Luka Adzic's Portfolio",
	description:
		"Here's some stuff I've built, things I've worked on, and where to find me online.",
	keywords: [
		"Luka Adzic",
		"Luka Adzic Portfolio",
		"Luka Adzic Investment banking",
		"Luka Adzic Quant Trading",
		"Luka Adzic Projects",
		"Luka Adzic Startup",
		"Startup founder Luka Adzic",
		"Portfolio",
		"Programmer Luka Adzic",
		"Software Engineer Luka Adzic",
		"University of Pennsylvania Luka Adzic",
		"Luka Adzic GitHub",
		"Luka Adzic Twitter",
		"Luka Adzic Instagram",
		"Luka Adzic Facebook",
		"Luka Adzic Wharton",
		"Luka Adzic LinkedIn",
		"Personal Website",
		"Contact Luka Adzic",
	],
	email: "lukaadz@wharton.upenn.edu",
	tagline: "Finance & AI research @ Wharton · Philadelphia",
	work: "Finance & AI research @ Wharton · Founder @ Maritime@Penn",
	school: "The Wharton School, UPenn",
	location: "Philadelphia, PA",
	roots: "Montenegro 🇲🇪 & Croatia 🇭🇷",
	focus: "finance · markets · code",
	// Matches `new Date(2005, 11, 7)` from the LiveAge calculation in app/page.tsx.
	// `month` is 0-indexed (JS Date constructor convention), so 11 = December.
	birthDate: {
		year: 2005,
		month: 11,
		day: 7,
	},
	githubUsername: "lukaadzic",
	/** This site's own repo — the footer's "last commit" line and `view source`. */
	repo: "lukaadzic/lukaadzic",
	signaturePath: "/signature.svg",
	footer: {
		commitLabel: "last portfolio commit",
		owner: "Luka",
		sourceLabel: "view source",
	},
	resumePath: "/ADZIC_LUKA_RESUME.pdf",
	workLinks: {
		wharton: "https://www.wharton.upenn.edu/",
		sydney: "https://www.sydney.edu.au/",
		maritime: "https://pennmaritime.club/",
	},
} as const;

export type Site = typeof SITE;

/** One segment of a copy string that's rendered with some words linked out —
 * `href` marks the segments that become `ExternalLink`s, plain segments
 * render as text. `tagline` and `work` above stay plain strings for
 * text-only contexts (SEO block, `whoami`'s fallback); these part lists are
 * the single source for the linked renders in `welcome-output.tsx` and
 * `about-output.tsx`, so the org names never get hardcoded twice. */
export type CopyPart = { text: string; href?: string };

/** Renders as `SITE.tagline` — used by the pinned `welcome` greeting. */
export const TAGLINE_PARTS: readonly CopyPart[] = [
	{ text: "Finance & AI research @ " },
	{ text: "Wharton", href: SITE.workLinks.wharton },
	{ text: " · Philadelphia" },
];

/** Renders as `SITE.work` — used by the `about` card's `work` row. */
export const WORK_PARTS: readonly CopyPart[] = [
	{ text: "Finance & AI research @ " },
	{ text: "Wharton", href: SITE.workLinks.wharton },
	{ text: " · Founder @ " },
	{ text: "Maritime@Penn", href: SITE.workLinks.maritime },
];
