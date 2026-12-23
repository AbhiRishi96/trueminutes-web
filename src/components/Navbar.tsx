"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { DownloadButton } from "@/components/DownloadButton";
import { ThemeToggle } from "@/components/ThemeToggle";

function NavLinks({ close }: { close?: () => void }) {
  const pathname = usePathname();
  return NAV_LINKS.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname.replace(/\/$/, "") === href ? "page" : undefined}
      onClick={close}
    >
      {label}
    </Link>
  ));
}

export function Navbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const close = () => menu.current?.close();

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const desktop = matchMedia("(min-width: 900px)");
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", close);
    };
  }, []);

  return (
    <header className={`site-nav${scrolled ? " glass" : ""}`}>
      <div className="nav-inner">
        <Link href="/" className="wordmark">
          <Image src="/brand/app-icon.png" alt="" width={42} height={42} priority />
          {SITE.name}
        </Link>
        <nav aria-label="Primary">
          <NavLinks />
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <DownloadButton variant="nav" />
          <button
            type="button"
            className="menu-trigger"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="mobile-nav"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              menu.current?.showModal();
            }}
          >
            <Menu size={21} />
          </button>
        </div>
      </div>
      <dialog ref={menu} id="mobile-nav" aria-label="Navigation">
        <div className="flex items-center justify-between">
          <ThemeToggle />
          <button type="button" onClick={close} aria-label="Close menu"><X size={22} /></button>
        </div>
        <nav aria-label="Mobile navigation">
          <NavLinks close={close} />
          <Link href="/download" onClick={close}>Download for Mac <ArrowUpRight size={20} /></Link>
        </nav>
      </dialog>
    </header>
  );
}
