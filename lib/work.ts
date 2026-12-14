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
		role: "AI Researcher",
		org: "The Wharton School, UPenn",
		href: SITE.workLinks.wharton,
		location: "Philadelphia, PA",
		period: "March 2026 to present",
		description:
			"Built ML models predicting executive status from 324K+ UK Biobank health records, fine-tuned LLaMA-3-8B to 0.70 AUROC, fixed a data-leakage bug that cut features from 2,200 to 25 with no loss in accuracy, and built a multi-agent LLM pipeline scoring research evidence for 1,700+ predictors.",
	},
	{
		role: "Founder and President",
		org: "Maritime@Penn",
		href: SITE.workLinks.maritime,
		location: "Philadelphia, PA",
		period: "September 2024 to present",
		description:
			"Founded Penn's first maritime club and grew it to 160+ members across 6 committees, running 18 industry speaker events and recruiting sessions with maritime firms.",
	},
	{
		role: "Quantitative Researcher",
		org: "University of Sydney",
		href: SITE.workLinks.sydney,
		location: "Sydney, Australia",
		period: "May 2025 to August 2025",
		description:
			"Ran econometric and time-series models in Python and MATLAB to detect price bubbles in 26 S&P 500 stocks over 27 years of equity data (1996 to 2023), with rolling-window backtests that confirmed robustness and lifted forecast accuracy 15%.",
	},
];
