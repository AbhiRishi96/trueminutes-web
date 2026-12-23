import Link from "next/link";
import { Download } from "lucide-react";
import { SITE } from "@/lib/site";

export function DownloadButton({
  variant = "primary",
  showMeta = false,
}: {
  variant?: "primary" | "nav";
  showMeta?: boolean;
}) {
  const compact = variant === "nav";
  const button = (
    <Link href="/download" className={`button button-primary${compact ? " button-small" : ""}`}>
      <Download size={compact ? 15 : 18} aria-hidden />
      {compact ? "Download" : "Download for Mac"}
    </Link>
  );
  if (!showMeta) return button;
  return (
    <div className="inline-flex flex-col items-center gap-3">
      {button}
      <p className="text-xs text-dim">
        v{SITE.version} · {SITE.arch} · {SITE.macosMin}
      </p>
    </div>
  );
}

export function SecondaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="button button-secondary">
      {children}
    </Link>
  );
}
