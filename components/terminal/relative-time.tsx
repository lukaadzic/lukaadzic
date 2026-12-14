"use client";

import { useEffect, useState } from "react";

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
	["year", 365 * 24 * 3600],
	["month", 30 * 24 * 3600],
	["week", 7 * 24 * 3600],
	["day", 24 * 3600],
	["hour", 3600],
	["minute", 60],
];

function fromNow(iso: string) {
	const seconds = (Date.now() - new Date(iso).getTime()) / 1000;
	const format = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
	for (const [unit, size] of UNITS) {
		if (seconds >= size)
			return format.format(-Math.floor(seconds / size), unit);
	}
	return "just now";
}

/** "8 days ago", computed in the browser so the ISR-cached page never shows
 * a stale relative time. SSR renders the plain date until hydration. */
export function RelativeTime({ iso }: { iso: string }) {
	const [label, setLabel] = useState(() =>
		new Date(iso).toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			timeZone: "UTC",
		}),
	);
	useEffect(() => setLabel(fromNow(iso)), [iso]);
	return <time dateTime={iso}>{label}</time>;
}
