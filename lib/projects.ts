export type Project = {
	slug: string;
	description: string;
	href: string;
};

export const PROJECTS: Project[] = [
	{
		slug: "option-implied-bubbles",
		description:
			"Option-implied bubble estimates for the S&P 500 and 26 stocks over 1996 to 2023, using the Jarrow-Kwok estimator and validated with a 2,000-trial Monte Carlo.",
		href: "https://github.com/lukaadzic/option-implied-bubbles",
	},
	{
		slug: "freight-implied-earnings",
		description:
			"Point-in-time revenue nowcast for Maersk, Hapag-Lloyd, COSCO and ZIM from freight prices, tested out of sample against naive and seasonal baselines.",
		href: "https://github.com/lukaadzic/freight-implied-earnings",
	},
	{
		slug: "gnt-ai",
		description:
			"Governs what deployed AI agents are allowed to do at a company. Checks every action against real, PR-approved company rules before it runs, and blocks or escalates anything that doesn't clear.",
		href: "https://github.com/gnt-ai/gnt",
	},
];
