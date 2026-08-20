import { SITE } from "@/lib/site";

export type WorkExperience = {
	role: string;
	org: string;
	href?: string;
	location: string;
	period: string;
	description: string;
};

export const WORK_EXPERIENCE: WorkExperience[] = [
	{
		role: "Software Engineer",
		org: "Community for Rigor",
		href: SITE.workLinks.c4r,
		location: "Philadelphia, PA",
		period: "May 2026 to present",
		description:
			"Scaled an NIH-funded research-rigor platform to 10,000+ students across 7+ institutions with interactive React/Next.js exercises, building the MongoDB backend plus the D3.js peer-comparison tools behind it.",
	},
	{
		role: "AI Researcher",
		org: "The Wharton School, UPenn",
		href: SITE.workLinks.wharton,
		location: "Philadelphia, PA",
		period: "March 2026 to present",
		description:
			"Built an explainable pipeline on 40,000+ UK Biobank records comparing a Random Forest baseline to a fine-tuned LLaMA-3-8B, plus a multi-agent pipeline scoring literature evidence for 1,700+ candidate predictors.",
	},
	{
		role: "Quantitative Researcher",
		org: "University of Sydney",
		href: SITE.workLinks.sydney,
		location: "Sydney, Australia",
		period: "May 2025 to August 2025",
		description:
			"Built econometric and time-series models in Python and MATLAB to detect speculative price bubbles across 26+ S&P 500 companies, then ran rolling-window backtests across volatility regimes to test signal stability.",
	},
];
