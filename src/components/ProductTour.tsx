"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, MousePointerClick } from "lucide-react";
import { FEATURES, previewLabel, STAGES, type FeatureId } from "@/lib/features";
import { DownloadButton } from "./DownloadButton";
import { MeetingChromeDemo } from "./MeetingChromeDemo";
import { ProductPreview } from "./ProductPreview";
import { Tabs } from "./Tabs";
import { BrowserDemo, InPersonDemo } from "./tour/CaptureExamples";
import { CorrectionDemo, ImportDemo, LanguageDemo, ShareDemo } from "./tour/ReviewExamples";
import { GroupDemo, IdentityDemo, WorkspaceDemo } from "./tour/LibraryExamples";
import { SeriesDemo } from "./tour/SeriesDemo";
import { ConnectionDemo, EvidenceDemo, ProjectDemo, SourcesDemo } from "./tour/MemoryExamples";
import { AppearanceDemo, ProcessingDemo, RetentionDemo, SetupDemo, SyncExample } from "./tour/MacExamples";

// Adding a chapter to the guide requires a matching interactive example.
const demos = {
  capture: MeetingChromeDemo,
  browser: BrowserDemo,
  room: InPersonDemo,
  home: () => <ProductPreview view="home" />,
  calendar: () => <ProductPreview view="calendar" />,
  languages: LanguageDemo,
  speech: () => <ProductPreview view="transcript" />,
  corrections: CorrectionDemo,
  imports: ImportDemo,
  notes: () => <ProductPreview view="actions" />,
  sharing: ShareDemo,
  library: () => <ProductPreview view="meetings" />,
  groups: GroupDemo,
  identity: IdentityDemo,
  series: SeriesDemo,
  workspace: WorkspaceDemo,
  ask: () => <ProductPreview view="ask" />,
  evidence: EvidenceDemo,
  memory: () => <ProductPreview view="memory" />,
  connections: ConnectionDemo,
  sources: SourcesDemo,
  projects: ProjectDemo,
  setup: SetupDemo,
  privacy: ProcessingDemo,
  sync: SyncExample,
  retention: RetentionDemo,
  settings: AppearanceDemo,
} satisfies Record<FeatureId, React.ComponentType>;

export function ProductTour() {
  const [chapter, setChapter] = useState<FeatureId>("capture");
  const tour = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLSelectElement>(null);
  const index = FEATURES.findIndex(({ id }) => id === chapter);
  const current = FEATURES[index];
  const stage = STAGES.find(({ label }) => label === current.stage)!;
  const preview = previewLabel(current);
  const Demo = demos[chapter];

  useEffect(() => {
    function readHash() {
      const match = FEATURES.find(({ id }) => id === location.hash.slice(1));
      setChapter(match?.id ?? "capture");
      // Every chapter has a permanent option, including those outside the active stage.
      if (match) tour.current?.scrollIntoView({ behavior: "instant" });
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  function choose(id: FeatureId) {
    setChapter(id);
    window.history.replaceState(null, "", `#${id}`);
  }

  function step(delta: number) {
    choose(FEATURES[index + delta].id);
    // Crossing a section replaces the visible chapter tabs.
    requestAnimationFrame(() => {
      const target = picker.current?.offsetWidth
        ? picker.current
        : tour.current?.querySelector<HTMLButtonElement>(':scope > [role="tablist"] [aria-selected="true"]');
      target?.focus({ preventScroll: true });
      tour.current?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <div className="tour wrap" ref={tour}>
      <div className="tour-stages" role="group" aria-label="Tour sections">
        {STAGES.map(({ label, chapters }, i) => (
          <button
            key={label}
            aria-pressed={label === current.stage}
            onClick={() => choose(chapters[0].id)}
          >
            <span>0{i + 1}</span>{label}
          </button>
        ))}
      </div>
      <label className="tour-picker">
        <current.icon size={18} />
        <select
          ref={picker}
          aria-label="Choose a product tour chapter"
          value={chapter}
          onChange={(event) => choose(event.currentTarget.value as FeatureId)}
        >
          {STAGES.map(({ label, chapters }) => (
            <optgroup label={label} key={label}>
              {chapters.map((feature) => (
                <option id={feature.id} key={feature.id} value={feature.id}>
                  {feature.label}{previewLabel(feature) && " · Preview"}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <ChevronDown size={18} />
      </label>
      <Tabs<FeatureId> label={`${current.stage} chapters`} options={stage.chapters} value={chapter} onChange={choose}>
        <div key={chapter} className="tour-stop scene-change">
          <div className="tour-copy">
            <p className="eyebrow">{current.stage} · {index + 1} of {FEATURES.length}</p>
            {preview && <p className="preview-label">{preview}</p>}
            <h2>{current.title}</h2>
            <p className="lede">{current.body}</p>
            <p className="tour-hint"><MousePointerClick size={18} />{current.tryIt}</p>
            <details className="tour-details">
              <summary>How it works on Mac <ChevronDown size={15} /></summary>
              <ul>{current.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <Link href={`/features#${chapter}`} className="text-link">Full feature guide <ArrowUpRight size={14} /></Link>
            </details>
          </div>
          <div className="tour-demo"><Demo /></div>
          <div className="tour-controls">
            <button
              className="button button-secondary button-small"
              aria-label="Previous chapter"
              disabled={index === 0}
              onClick={() => step(-1)}
            >
              <ArrowLeft size={17} />
            </button>
            {index + 1 === FEATURES.length ? <DownloadButton /> : (
              <button className="button button-primary button-small" onClick={() => step(1)}>
                Next: {FEATURES[index + 1].label} <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </Tabs>
    </div>
  );
}
