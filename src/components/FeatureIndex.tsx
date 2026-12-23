"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Search } from "lucide-react";
import { FEATURES, previewLabel, STAGES } from "@/lib/features";
import { SeriesDemo } from "./tour/SeriesDemo";

export function FeatureIndex() {
  const [search, setSearch] = useState("");
  const index = useRef<HTMLDivElement>(null);
  const term = search.toLowerCase().trim();
  const matches = FEATURES.filter((feature) => {
    const { stage, title, label, body, details } = feature;
    return [stage, title, label, body, previewLabel(feature), ...details].join(" ").toLowerCase().includes(term);
  });
  const sections = STAGES.map(({ label, chapters }) => ({
    label, chapters: chapters.filter((chapter) => matches.includes(chapter)),
  })).filter(({ chapters }) => chapters.length);

  function filter(value: string) {
    setSearch(value);
    if (index.current && index.current.getBoundingClientRect().top < 80) {
      index.current.scrollIntoView({ behavior: "instant" });
    }
  }

  return (
    <div ref={index} className="feature-index">
      <aside>
        <label className="feature-search">
          <Search size={16} />
          <input
            type="search"
            aria-label="Search features"
            placeholder="Search features"
            value={search}
            onChange={(event) => filter(event.target.value)}
          />
        </label>
        {matches.length > 0 && (
          <>
            <nav aria-label="Feature sections">
              {sections.map(({ label, chapters }) => (
                <div key={label}>
                  <p>{label}</p>
                  {chapters.map((feature) => (
                    <a href={`#${feature.id}`} key={feature.id}>
                      <feature.icon size={16} /> {feature.label}
                      {previewLabel(feature) && <small>Preview</small>}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
            <select
              aria-label="Jump to a feature"
              value=""
              onChange={(e) => { window.location.hash = e.currentTarget.value; }}
            >
              <option value="" disabled>Jump to a feature ({matches.length})</option>
              {sections.map(({ label, chapters }) => (
                <optgroup key={label} label={label}>
                  {chapters.map((feature) => (
                    <option key={feature.id} value={feature.id}>
                      {feature.label}{previewLabel(feature) && " · Preview"}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </>
        )}
        <p role="status" className="sr-only">{matches.length} feature sections</p>
      </aside>
      <div>
        {matches.length === 0 && (
          <div className="feature-empty">
            <h2>No matching features</h2>
            <p>Try “speakers”, “calendar”, or “OneDrive”.</p>
            <button className="text-link" onClick={() => filter("")}>Show all features</button>
          </div>
        )}
        {matches.map((feature) => (
          <section key={feature.id} id={feature.id} className="feature-group">
            <p className="eyebrow"><feature.icon size={18} /> {feature.label}</p>
            {previewLabel(feature) && <p className="preview-label">{previewLabel(feature)}</p>}
            <h2>{feature.title}</h2>
            <p className="lede">{feature.body}</p>
            {feature.id === "series" && <SeriesDemo />}
            <ul>
              {feature.details.map((item) => (
                <li key={item}><Check size={16} aria-hidden />{item}</li>
              ))}
            </ul>
            <Link href={`/tour#${feature.id}`} className="text-link">
              Try {feature.label} in the tour <ArrowUpRight size={16} />
            </Link>
          </section>
        ))}
      </div>
    </div>
  );
}
