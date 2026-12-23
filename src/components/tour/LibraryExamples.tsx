"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Database, ListFilter, PencilLine, Plus, RotateCcw, Tags } from "lucide-react";
import { MEETINGS, type Platform } from "@/lib/mock-data";
import { PLATFORM_NAMES, PlatformIcon } from "../MeetingVisuals";
import { Choices, SampleWindow } from "./SampleWindow";

const recordings = [
  { ...MEETINGS[0], project: "Onboarding launch", series: "Product syncs", status: "Ready" },
  { ...MEETINGS[1], project: "Onboarding launch", series: "Design reviews", status: "Summary error" },
  { title: "Partner check-in", date: "Yesterday, 11:00 AM", platform: "Slack", project: "Partnerships", series: "Other meetings", status: "Transcription error" },
  { ...MEETINGS[2], project: "Onboarding launch", series: "Other meetings", status: "Ready" },
] as const;

export function GroupDemo() {
  const [group, setGroup] = useState<"Date" | "Project" | "Series">("Date");
  const [filter, setFilter] = useState<"All" | "With transcript" | "Needs attention">("All");
  const [retried, setRetried] = useState<string[]>([]);
  const groups = new Map<string, typeof recordings[number][]>();
  for (const item of recordings) {
    const ready = item.status === "Ready" || retried.includes(item.title);
    if (filter === "Needs attention" && ready) continue;
    if (filter === "With transcript" && !ready && item.status === "Transcription error") continue;
    const heading = group === "Date" ? item.date.split(",")[0] : group === "Project" ? item.project : item.series;
    groups.set(heading, [...(groups.get(heading) ?? []), item]);
  }
  return (
    <SampleWindow icon={ListFilter} title="Meeting library">
      <div className="sample-split">
        <label className="sample-field">
          Group by
          <select value={group} onChange={(e) => setGroup(e.target.value as typeof group)}>
            <option>Date</option><option>Project</option><option>Series</option>
          </select>
        </label>
        <Choices
          label="Filter recordings" options={["All", "With transcript", "Needs attention"]}
          value={filter} onChange={setFilter}
        />
      </div>
      <div className="library-groups" key={group + filter}>
        {Array.from(groups, ([heading, items]) => (
          <details key={heading} open>
            <summary><ChevronDown size={16} /> {heading} <small>{items.length}</small></summary>
            {items.map(({ title, platform, date, status }) => {
              const error = status !== "Ready" && !retried.includes(title);
              return (
                <div key={title} className="sample-row">
                  <PlatformIcon name={platform} size={27} />
                  <div>{title}<small>{date} · {error ? status : "Ready"}</small></div>
                  {error && (
                    <button className="text-link" aria-label={`Retry ${title}`} onClick={() => setRetried([...retried, title])}>
                      Retry
                    </button>
                  )}
                </div>
              );
            })}
          </details>
        ))}
      </div>
      {retried.length > 0 && (
        <div className="sample-split">
          <small role="status">{groups.size ? `Sample recovered: ${retried.at(-1)}` : "All sample recordings are ready."}</small>
          <button className="text-link" onClick={() => setRetried([])}><RotateCcw size={14} /> Reset</button>
        </div>
      )}
    </SampleWindow>
  );
}

export function IdentityDemo() {
  const meeting = MEETINGS[0];
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState<Platform | undefined>(() => {
    if (typeof window === "undefined") return;
    const badge = new URLSearchParams(window.location.search).get("platform");
    return PLATFORM_NAMES.find((name) => name === badge);
  });
  const selected = platform ?? meeting.platform;
  return (
    <SampleWindow icon={Tags} title="Meeting details">
      <div className="sample-row title-preview">
        <PlatformIcon name={selected} size={50} />
        <div>
          <label>
            <input
              type="text" aria-label="Rename sample meeting" maxLength={70} placeholder="Unnamed meeting"
              value={title} onChange={(e) => setTitle(e.target.value)}
            />
            <PencilLine size={17} />
          </label>
          <small>{meeting.date} · {selected}</small>
        </div>
      </div>
      <div className="title-suggestion">
        {title === meeting.title ? (
          <>
            <div className="sample-row"><Check size={16} /> Calendar title applied</div>
            <button className="text-link" onClick={() => setTitle("")}>Clear title</button>
          </>
        ) : (
          <>
            <div><small>Calendar suggestion</small>{meeting.title}</div>
            <button className="text-link" onClick={() => setTitle(meeting.title)}>
              Use as title <ArrowRight size={14} />
            </button>
          </>
        )}
      </div>
      <div className="sample-split">
        <p className="sample-label">Meeting platform</p>
        <button className="text-link" onClick={() => setPlatform(undefined)} aria-pressed={!platform}>
          {!platform ? <Check size={14} /> : <RotateCcw size={14} />} Automatic
        </button>
      </div>
      <div className="provider-grid" role="group" aria-label="Correct the platform">
        {PLATFORM_NAMES.map((name) => (
          <button key={name} aria-pressed={platform === name} onClick={() => setPlatform(name)}>
            <PlatformIcon name={name} size={36} /> {name}
          </button>
        ))}
      </div>
      <small role="status">{platform ? `${platform} · Corrected on this Mac` : `Detected automatically · ${selected}`}</small>
    </SampleWindow>
  );
}

const rows = [
  { title: "Welcome screen", note: MEETINGS[1].note },
  { title: "Launch metrics", note: MEETINGS[0].note },
];

export function WorkspaceDemo() {
  const [entries, setEntries] = useState(rows);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [newTitle, setNewTitle] = useState("");
  const filtered = entries.filter((item) => item.title.toLowerCase().includes(query.trim().toLowerCase()));
  const active = filtered.includes(entries[selected]) ? entries[selected] : filtered[0];

  return (
    <SampleWindow icon={Database} title="Notes · Launch tracker">
      <input
        type="search" aria-label="Filter sample database" placeholder="Filter rows by title…"
        value={query} onChange={(e) => setQuery(e.target.value)}
      />
      <div className="workspace-editor">
        <div className="sample-list" role="group" aria-label="Tracker rows">
          {filtered.map((item) => (
            <button key={entries.indexOf(item)} aria-pressed={active === item} onClick={() => setSelected(entries.indexOf(item))}>
              {item.title}
            </button>
          ))}
        </div>
        {active ? (
          <label>
            <span className="sample-label">{active.title} · Row notes</span>
            <textarea
              value={active.note} rows={4} maxLength={800} placeholder="Write a note…" spellCheck={false}
              onChange={(e) => setEntries(entries.map((item) => item === active ? { ...item, note: e.target.value } : item))}
            />
          </label>
        ) : <p role="status">No matching rows. Clear the filter or add a new row.</p>}
      </div>
      <form className="sample-split" onSubmit={(e) => {
        e.preventDefault();
        if (!newTitle.trim()) return;
        setEntries([...entries, { title: newTitle.trim(), note: "" }]);
        setSelected(entries.length);
        setNewTitle("");
        setQuery("");
      }}>
        <input
          type="text" aria-label="New row title" placeholder="Next review…" value={newTitle} maxLength={50}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button className="button button-secondary button-small" disabled={!newTitle.trim()}>
          <Plus size={15} /> Add row
        </button>
      </form>
      <small>Sample edits reset when you leave this chapter.</small>
    </SampleWindow>
  );
}
