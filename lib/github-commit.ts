import { SITE } from "@/lib/site";

export type LatestCommit = {
	date: string;
	additions: number;
	deletions: number;
	url: string;
};

/** The footer's "last commit" line. Cached for an hour (ISR), so GitHub sees
 * at most one request per hour per region regardless of traffic. Any failure
 * returns null and the footer just leaves the line out. */
export async function getLatestCommit(): Promise<LatestCommit | null> {
	const token = process.env.GITHUB_TOKEN;
	try {
		const res = await fetch(
			`https://api.github.com/repos/${SITE.repo}/commits/main`,
			{
				headers: {
					Accept: "application/vnd.github+json",
					...(token ? { Authorization: `Bearer ${token}` } : {}),
				},
				next: { revalidate: 3600 },
				signal: AbortSignal.timeout(5000),
			},
		);
		if (!res.ok) return null;
		const data = await res.json();
		const date = data?.commit?.committer?.date;
		const additions = data?.stats?.additions;
		const deletions = data?.stats?.deletions;
		if (
			typeof date !== "string" ||
			typeof additions !== "number" ||
			typeof deletions !== "number"
		) {
			return null;
		}
		return { date, additions, deletions, url: data.html_url };
	} catch {
		return null;
	}
}
