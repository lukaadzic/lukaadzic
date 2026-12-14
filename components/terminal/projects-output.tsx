import { ExternalLink } from "@/components/shared/external-link";
import { PROJECTS, PROJECTS_HEADER } from "@/lib/projects";

/** Figures like `94.5%`, `2,000`, `5,000+`, `0.61` — not digits glued to the
 * end of a word (`LLaMA-3`). With a capture group, `split` keeps matches at odd
 * indexes. */
const FIGURE = /(?<![\w-])(\d[\d,.]*\d%?\+?|\d%?\+?)(?!\w)/;

/** Picks the figures in a result line out in the accent color, the same
 * way a research note bolds its headline numbers. */
function Figures({ text }: { text: string }) {
	let offset = 0;
	return text.split(FIGURE).map((part, index) => {
		const key = offset;
		offset += part.length;
		return index % 2 === 1 ? (
			<span key={key} className="text-accent tabular-nums">
				{part}
			</span>
		) : (
			part
		);
	});
}

/** Research-desk layout: each project is a short note (question / method /
 * result) under a ruled memo header — still plain terminal text, no cards. */
export function ProjectsOutput() {
	return (
		<div>
			<div className="flex justify-between text-[11px] uppercase tracking-[0.14em] text-faint">
				<span>
					{PROJECTS_HEADER} · {PROJECTS.length} notes
				</span>
			</div>
			<div className="mt-1 border-t border-foreground/50" />
			<div className="mt-[3px] border-t border-hairline" />
			{PROJECTS.map((project) => (
				<div key={project.slug} className="border-b border-hairline py-3.5">
					<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
						<ExternalLink
							href={project.href}
							className="group inline-flex max-w-full items-center gap-1"
						>
							<span className="min-w-0 break-words text-foreground underline decoration-white/20 underline-offset-4 transition-colors duration-200 group-hover:text-accent group-hover:decoration-white/40">
								{project.slug}
							</span>
							<span
								aria-hidden="true"
								className="shrink-0 text-[12px] text-faint transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
							>
								↗
							</span>
						</ExternalLink>
						<span className="text-[11px] text-faint">{project.stack}</span>
					</div>
					<dl className="mt-2 grid grid-cols-[76px_1fr] gap-x-4 gap-y-1.5 sm:grid-cols-[96px_1fr] sm:gap-x-5">
						{project.notes.map((note) => (
							<div key={note.label} className="contents">
								<dt className="pt-[3px] text-[11px] uppercase tracking-[0.12em] text-faint">
									{note.label}
								</dt>
								<dd
									className={`leading-relaxed ${note.label === "result" ? "text-foreground" : "text-muted"}`}
								>
									{note.label === "result" ? (
										<Figures text={note.text} />
									) : (
										note.text
									)}
								</dd>
							</div>
						))}
					</dl>
				</div>
			))}
		</div>
	);
}
