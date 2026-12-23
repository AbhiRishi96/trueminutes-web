import Link from "next/link";
import Image from "next/image";
import { ContactLinks } from "@/components/ContactLinks";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="wrap flex flex-col gap-12 py-14 md:flex-row md:justify-between">
        <div>
          <Link className="wordmark mb-3" href="/">
            <Image src="/brand/app-icon.png" alt="" width={42} height={42} />
            {SITE.name}
          </Link>
          <p className="max-w-[240px] text-sm leading-relaxed text-dim">
            Private AI meeting notes for Mac. No meeting bot required.
          </p>
        </div>

        <div className="flex flex-wrap gap-9 text-sm lg:gap-20">
          <div>
            <p className="mb-3 text-[11px] font-medium tracking-[0.06em] text-dim uppercase">
              Product
            </p>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-muted no-underline transition-colors hover:text-text"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[11px] font-medium tracking-[0.06em] text-dim uppercase">
              Resources
            </p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/download"
                  className="text-muted no-underline transition-colors hover:text-text"
                >
                  Download
                </Link>
              </li>
              <li>
                <Link
                  href="/download#changelog"
                  className="text-muted no-underline transition-colors hover:text-text"
                >
                  Changelog
                </Link>
              </li>
              <li>
                <a
                  href={SITE.releases}
                  className="text-muted no-underline transition-colors hover:text-text"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Releases
                </a>
              </li>
              <li>
                <a
                  href={SITE.privacyPolicy}
                  className="text-muted no-underline transition-colors hover:text-text"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[11px] font-medium tracking-[0.06em] text-dim uppercase">
              Contact
            </p>
            <ContactLinks />
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {SITE.name}
          </span>
          <span>
            {SITE.macosMin} · {SITE.arch} · v{SITE.version}
          </span>
        </div>
      </div>
    </footer>
  );
}
