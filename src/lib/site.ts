import release from "../../public/release.json";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://trueminutes-website.trueminutes-google-oauth.workers.dev";
const parsedUrl = new URL(siteUrl);
if (
  parsedUrl.protocol !== "https:" ||
  parsedUrl.pathname !== "/" ||
  parsedUrl.search ||
  parsedUrl.hash ||
  parsedUrl.username ||
  parsedUrl.password
) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path or credentials.",
  );
}

export type ReleaseHistoryEntry = {
  version: string;
  tag: string;
  publishedAt: string;
  releaseUrl: string;
  changelog: string[];
};

export type ReleaseMetadata = {
  schema: number;
  repository: string;
  releaseId: number;
  version: string;
  tag: string;
  publishedAt: string;
  releaseUrl: string;
  assetId: number;
  assetUpdatedAt: string;
  assetSize: number;
  assetDigest: string;
  downloadUrl: string;
  signing: string;
  notarized: boolean | null;
  changelog?: string[];
  history?: ReleaseHistoryEntry[];
};

const typedRelease = release as ReleaseMetadata;

export const SITE = {
  name: "TrueMinutes",
  tagline: "Meetings, remembered.",
  description:
    "Private AI meeting notes for Mac. Transcribe calls without a bot, find decisions and action items, and ask questions across meetings with links to the original words.",
  url: parsedUrl.origin,
  version: typedRelease.version,
  release: typedRelease,
  macosMin: "macOS 14.4+",
  arch: "Apple Silicon",
  releases:
    "https://github.com/AbhiRishi96/TrueMinutes-releases/releases/latest",
  releasesRepo: "https://github.com/AbhiRishi96/TrueMinutes-releases",
  privacyPolicy:
    "https://abhirishi96.github.io/TrueMinutes-releases/privacy.html",
  github: "https://github.com/AbhiRishi96",
  linkedin: "https://www.linkedin.com/in/abhi-rai96/",
  email: "abhirai1196@gmail.com",

  dmg: typedRelease.downloadUrl,
  detectedPlatforms: [
    "Google Meet",
    "Zoom Workplace",
    "Microsoft Teams",
    "Cisco Webex",
    "Slack Huddles",
  ] as const,
} as const;

// Feature availability follows the verified public DMG, never the local app checkout.
export const LIBRARY_UPDATE = "0.9.14";
export function isPreview(version: string) {
  return SITE.version.localeCompare(version, "en", { numeric: true }) < 0;
}

// Show a publisher's caution without treating release prose as verification.
const launchCaution = typedRelease.changelog?.find((line) =>
  /(?:no|without) Apple notarization|not Apple[- ]notarized/i.test(line),
);
export const upgradeCaution = typedRelease.changelog?.find((line) =>
  /back up your library before updating/i.test(line),
);

export const INSTALL =
  typedRelease.notarized === false
    ? {
        link: "Current release is not notarized. See install notes",
        title: "First launch: this release is not notarized",
        description: `Version ${typedRelease.version} ${typedRelease.signing === "internal" ? "is internally signed and " : "is "}not Apple notarized. macOS may block the first launch. Only if you trust this official download, follow the instructions in the DMG and use System Settings → Privacy & Security → Open Anyway. On a managed Mac, check with your IT team.`,
      }
    : typedRelease.notarized === true
      ? {
          link: "See requirements and install notes",
          title: "First launch",
          description: `Version ${typedRelease.version} is Apple notarized. Open the official DMG, drag TrueMinutes into Applications, and open it from there. On a managed Mac, follow your organization's installation policy.`,
        }
      : {
          link: "Review this release's install notes",
          title: launchCaution ? "First launch: a note from the publisher" : "Before you open the app",
          description: `${launchCaution ? `“${launchCaution}” ` : ""}This site has not independently verified signing or notarization for v${typedRelease.version}. Review the official release notes and DMG instructions. If macOS blocks the app, consult your IT team or the release maintainer before opening it.`,
        };

/** Primary chrome links — Download stays a CTA (nav button / dedicated page), not a text item. */
export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/tour", label: "Product tour" },
  { href: "/privacy", label: "Privacy" },
  { href: "/docs", label: "Docs" },
  { href: "/faq", label: "FAQ" },
] as const;
