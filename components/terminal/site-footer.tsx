import { ExternalLink } from "@/components/shared/external-link";
import { RelativeTime } from "@/components/terminal/relative-time";
import { getLatestCommit } from "@/lib/github-commit";
import { SITE } from "@/lib/site";

const LINK_CLASS =
	"underline decoration-white/20 underline-offset-4 transition-colors duration-200 hover:text-accent";

/** Quiet sign-off under the session: signature, the repo's last commit, and
 * a view-source link. Server-rendered; the commit line drops out if GitHub
 * can't be reached. */
export async function SiteFooter() {
	const commit = await getLatestCommit();
	const sourceUrl = `https://github.com/${SITE.repo}`;

	return (
		<footer className="site-footer mt-auto pt-16 font-mono text-[12px] text-faint">
			<span
				role="img"
				aria-label={`${SITE.name}'s signature`}
				className="mb-4 block h-[34px] w-[75px] bg-muted"
				style={{
					maskImage: `url(${SITE.signaturePath})`,
					WebkitMaskImage: `url(${SITE.signaturePath})`,
					maskSize: "contain",
					WebkitMaskSize: "contain",
					maskRepeat: "no-repeat",
					WebkitMaskRepeat: "no-repeat",
				}}
			/>
			<div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-hairline pt-3">
				{commit ? (
					<ExternalLink
						href={commit.url}
						className="transition-colors duration-200 hover:text-muted"
					>
						{SITE.footer.commitLabel}{" "}
						<span className="text-muted">
							<RelativeTime iso={commit.date} />
						</span>
						{/* A binary-only commit (e.g. a resume PDF) has no line stats. */}
						{commit.additions + commit.deletions > 0 && (
							<>
								{" "}
								: <span className="text-prompt">+{commit.additions}</span>{" "}
								<span className="text-[#e63946]">-{commit.deletions}</span>
							</>
						)}
					</ExternalLink>
				) : (
					<span />
				)}
				<span>
					© {new Date().getFullYear()} {SITE.footer.owner} ·{" "}
					<ExternalLink href={sourceUrl} className={LINK_CLASS}>
						{SITE.footer.sourceLabel}
					</ExternalLink>
				</span>
			</div>
		</footer>
	);
}
