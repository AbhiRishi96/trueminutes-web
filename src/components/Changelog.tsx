import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

/** Renders release notes already sanitized into plain bullet lines by the sync script. */
export function Changelog({ className = "" }: { className?: string }) {
  const history = SITE.release.history ?? [];
  const latestNotes = SITE.release.changelog ?? [];

  if (!history.length && !latestNotes.length) {
    return (
      <p className={`text-sm text-muted ${className}`}>
        Release notes are available on{" "}
        <a
          href={`${SITE.releasesRepo}/releases`}
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub Releases
        </a>
        .
      </p>
    );
  }

  const entries =
    history.length > 0
      ? history.map((entry) => entry.tag === SITE.release.tag && latestNotes.length
          ? { ...entry, changelog: latestNotes }
          : entry)
      : [
          {
            version: SITE.version,
            tag: SITE.release.tag,
            publishedAt: SITE.release.publishedAt,
            releaseUrl: SITE.release.releaseUrl,
            changelog: latestNotes,
          },
        ];

  return (
    <div className={`changelog ${className}`}>
      {entries.map((entry, index) => (
        <details key={entry.tag} className="changelog-entry" open={index === 0}>
          <summary>
            <strong className="text-lg font-medium">v{entry.version}</strong>
            {index === 0 && <span>Latest</span>}
            <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
            <ChevronDown size={16} />
          </summary>
          {entry.changelog?.length > 0 && (
            <ul>
              {entry.changelog.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
          <a className="text-link" href={entry.releaseUrl} target="_blank" rel="noopener noreferrer">
            Full release notes <ArrowUpRight size={14} />
          </a>
        </details>
      ))}
    </div>
  );
}
