import Image from "next/image";
import { PEOPLE, type Excerpt, type Platform, type Speaker } from "@/lib/mock-data";
import providers from "@/lib/providers.json";

export function Avatar({ name }: { name: Speaker }) {
  return (
    <Image
      className="participant-avatar"
      src={`/brand/avatar-${PEOPLE[name]}.webp`}
      alt=""
      width={32}
      height={32}
      unoptimized
    />
  );
}

export function Quote({ source, highlight }: { source: Excerpt; highlight?: string }) {
  const start = highlight ? source.text.toLowerCase().indexOf(highlight.toLowerCase()) : -1;
  const end = start + (highlight?.length ?? 0);
  return (
    <blockquote className="meeting-quote">
      <Avatar name={source.speaker} />
      <div>
        <strong>{source.speaker}</strong> <span>{source.time}</span>
        <p>“{start < 0 ? source.text : (
          <>{source.text.slice(0, start)}<mark>{source.text.slice(start, end)}</mark>{source.text.slice(end)}</>
        )}”</p>
      </div>
    </blockquote>
  );
}

// A recording can have a badge even when automatic join detection isn't supported.
export const PLATFORM_NAMES = Object.keys(providers) as Platform[];

export function PlatformIcon({ name, size = 18 }: { name: Platform; size?: number }) {
  return (
    <Image
      className="platform-icon"
      src={`/brand/providers/${providers[name]}.png`}
      width={size}
      height={size}
      alt=""
      unoptimized
    />
  );
}
