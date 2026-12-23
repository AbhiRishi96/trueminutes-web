"use client";

import { useState } from "react";
import { Ban, Check, Folder, Layers, Repeat2, RotateCcw } from "lucide-react";
import { MEETINGS } from "@/lib/mock-data";
import { PlatformIcon } from "../MeetingVisuals";
import { Choices, SampleWindow } from "./SampleWindow";

const destinations = {
  Project: ["Onboarding launch", "Customer experience"],
  Series: ["Weekly design reviews", "Product critiques"],
};
const candidates = ["Last week · 2:03 PM", "Two weeks ago · 1:58 PM"];
type Destination = keyof typeof destinations;
const meeting = MEETINGS[1];

export function SeriesDemo() {
  const [kind, setKind] = useState<Destination>("Project");
  const [target, setTarget] = useState(destinations.Project[0]);
  const [name, setName] = useState("");
  const [whole, setWhole] = useState(true);
  const [unnamed, setUnnamed] = useState(false);
  const [included, setIncluded] = useState<string[]>([]);
  const [result, setResult] = useState<"assigned" | "excluded" | null>(null);
  const destination = target || name.trim();
  const scope = unnamed
    ? included.length ? `${included.length + 1} selected recordings` : "Only this recording"
    : whole ? "Past and future calls in this series" : "Only this recording";

  function changeKind(next: Destination) {
    setKind(next);
    setTarget(destinations[next][0]);
    setName("");
    setIncluded([]);
    setResult(null);
  }

  function changeExample(missingInvite: boolean) {
    setUnnamed(missingInvite);
    setWhole(true);
    changeKind(missingInvite ? "Series" : "Project");
  }

  return (
    <SampleWindow icon={Layers} title="Organize meeting" className="series-review">
      <div className="sample-split">
        <div className="sample-row">
          <PlatformIcon name={meeting.platform} size={38} />
          <div>
            <h4>{unnamed ? "Unnamed meeting" : meeting.title}</h4>
            <small>{meeting.date} · {result === "assigned" ? destination : "Unassigned"}</small>
          </div>
        </div>
        <button className="text-link" onClick={() => changeExample(!unnamed)}>
          <Repeat2 size={15} /> {unnamed ? "Try a recurring invite" : "Try without an invite"}
        </button>
      </div>
      <div className="sample-split">
        <Choices label="Assign to" options={["Project", "Series"]} value={kind} onChange={changeKind} />
        <label className="sample-field">
          {kind === "Project" ? <Folder size={17} /> : <Repeat2 size={17} />}
          <select
            aria-label={`Choose a ${kind.toLowerCase()}`}
            value={target}
            onChange={(e) => { setTarget(e.target.value); setResult(null); }}
          >
            {destinations[kind].map((item) => <option key={item}>{item}</option>)}
            <option value="">Create new…</option>
          </select>
        </label>
      </div>
      {!target && (
        <input
          type="text" aria-label={`New ${kind.toLowerCase()} name`} value={name}
          placeholder={`New ${kind.toLowerCase()} name`} maxLength={80}
          onChange={(e) => { setName(e.target.value); setResult(null); }}
        />
      )}
      {unnamed ? kind === "Series" && (
        <fieldset>
          <legend className="sample-label">Review other unassigned calls</legend>
          <small>Same app, similar time. Select only calls that belong together.</small>
          {candidates.map((time) => (
            <label key={time} className="sample-check">
              <input type="checkbox" checked={included.includes(time)} onChange={(e) => {
                setIncluded(e.target.checked ? [...included, time] : included.filter((item) => item !== time));
                setResult(null);
              }} />
              <PlatformIcon name={meeting.platform} /> {time}
            </label>
          ))}
        </fieldset>
      ) : (
        <>
          <label className="sample-check">
            <input type="checkbox" checked={whole} onChange={(e) => { setWhole(e.target.checked); setResult(null); }} />
            Apply to the whole series
          </label>
          <div className="series-range" aria-hidden>
            {["Last week", "This call", "Next week"].map((label, i) => (
              <span key={label} data-active={i === 1 || (whole && result !== "excluded")}><i />{label}</span>
            ))}
          </div>
        </>
      )}
      <div className="sample-feedback" role="status">
        {result === "assigned"
          ? `${scope} assigned to ${destination}.`
          : result === "excluded"
            ? `Suggestion excluded. This recording won’t be added to ${destination} automatically. Other meetings are unchanged.`
            : `${scope} will move.`}
      </div>
      <div className="sample-actions">
        <button className="button button-primary button-small" disabled={!destination || result === "assigned"} onClick={() => setResult("assigned")}>
          <Check size={15} /> {result === "assigned" ? "Assigned" : `Assign to ${kind.toLowerCase()}`}
        </button>
        {target && (
          <button className="button button-secondary button-small" disabled={result === "excluded"} onClick={() => setResult("excluded")}>
            <Ban size={14} /> Exclude
          </button>
        )}
        <button className="text-link" onClick={() => changeExample(unnamed)}>
          <RotateCcw size={14} /> Reset to automatic
        </button>
      </div>
    </SampleWindow>
  );
}
