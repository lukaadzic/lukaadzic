/** One labeled row of a project's research note (`question`, `method`,
 * `result`, ...). Numbers in `text` get picked out in the accent color by
 * `projects-output.tsx`, so the copy here stays plain. */
export type ProjectNote = { label: string; text: string };

export type Project = {
	slug: string;
	/** One-line summary for text-only contexts (SEO block). */
	description: string;
	href: string;
	stack: string;
	notes: readonly ProjectNote[];
};

export const PROJECTS_HEADER = "research";

export const PROJECTS: Project[] = [
	{
		slug: "option-implied-bubbles",
		description:
			"Option-implied bubble estimates for the S&P 500 and 26 stocks over 1996 to 2023, using the Jarrow-Kwok estimator and validated with a 2,000-trial Monte Carlo.",
		href: "https://github.com/lukaadzic/option-implied-bubbles",
		stack: "python · numpy · scipy · react",
		notes: [
			{
				label: "question",
				text: "is the market trading above fair value, and does that predict returns?",
			},
			{
				label: "method",
				text: "Jarrow-Kwok (2021) estimator via put-call parity on OptionMetrics IvyDB, S&P 500 + 26 stocks, 1996 to 2023",
			},
			{
				label: "result",
				text: "94.5% CI coverage over a 2,000-trial Monte Carlo, near-zero bias",
			},
		],
	},
	{
		slug: "freight-implied-earnings",
		description:
			"Point-in-time revenue nowcast for Maersk, Hapag-Lloyd, COSCO and ZIM from freight prices, tested out of sample against naive and seasonal baselines.",
		href: "https://github.com/lukaadzic/freight-implied-earnings",
		stack: "python · scikit-learn · react",
		notes: [
			{
				label: "question",
				text: "can freight prices nowcast container-carrier revenue before earnings?",
			},
			{
				label: "method",
				text: "point-in-time nowcast for Maersk, Hapag-Lloyd, COSCO, ZIM · Diebold-Mariano vs. naive and seasonal baselines",
			},
			{
				label: "result",
				text: "the index lags carrier results by one quarter (0.61 corr). an honest negative.",
			},
		],
	},
	{
		slug: "gnt-ai",
		description:
			"Governs what deployed AI agents are allowed to do at a company. Checks every action against real, PR-approved company rules before it runs, and blocks or escalates anything that doesn't clear.",
		href: "https://github.com/gnt-ai/gnt",
		stack: "node · postgres · mcp · anthropic api",
		notes: [
			{
				label: "problem",
				text: "AI agents act at companies with no rulebook checking them first",
			},
			{
				label: "method",
				text: "every action checked against PR-approved company rules before it runs, with a git audit trail",
			},
			{
				label: "result",
				text: "5,000+ npm downloads, 30+ outside contributors in month one",
			},
		],
	},
];
