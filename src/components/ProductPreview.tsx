"use client";

import { useState } from "react";
import {
  CalendarDays, ChevronRight, CircleHelp, History, House, LockKeyhole,
  NotebookPen, PanelLeft, Search, Settings2, Sparkles, Video,
} from "lucide-react";
import { BRIEFINGS, MEETINGS, type Excerpt, type Meeting } from "@/lib/mock-data";
import { AskDemo } from "./AskDemo";
import { MeetingDocument, type DocumentTab } from "./MeetingDocument";
import { PlatformIcon, Quote } from "./MeetingVisuals";
import { MemoryDemo } from "./MemoryDemo";
import { SyncDemo } from "./SyncDemo";
import "./product.css";

const navigation = [
  { id: "home", label: "Home", icon: House },
  { id: "meetings", label: "Meetings", icon: Video },
  { id: "ask", label: "Ask TrueMinutes", icon: Sparkles },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "notes", label: "Notes", icon: NotebookPen },
  { id: "memory", label: "Memory", icon: History },
] as const;

export type PreviewView = (typeof navigation)[number]["id"] | "settings" | DocumentTab;

function MeetingList({ select }: { select: (meeting: Meeting) => void }) {
  const [query, setQuery] = useState("");
  const matches = MEETINGS.filter(({ title, platform, summary, note, transcript }) =>
    [title, platform, summary, note, ...transcript.map(({ speaker, text }) => `${speaker} ${text}`)]
      .join(" ").toLowerCase().includes(query.toLowerCase().trim()),
  );
  return (
    <>
      <label className="tm-search">
        <Search size={17} />
        <input
          type="search"
          aria-label="Search example meetings"
          placeholder="Search by title, speaker, or phrase…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="tm-list">
        {matches.map((meeting) => (
          <button key={meeting.title} onClick={() => select(meeting)}>
            <PlatformIcon name={meeting.platform} size={24} />
            <span>{meeting.title}<small>{meeting.date} · {meeting.platform}</small></span>
            <ChevronRight size={17} />
          </button>
        ))}
        {!matches.length && (
          <p role="status"><CircleHelp size={16} /> No sample meetings found. Try “design” or “Zoom”.</p>
        )}
      </div>
    </>
  );
}

function CalendarIntent({ visible }: { visible: boolean }) {
  const [intent, setIntent] = useState<"Record" | "Skip">();
  if (!visible) return null;
  return (
    <div className="tm-intent">
      <div role="group" aria-label="Upcoming meeting recording preference">
        <span>Starts in 10 min</span>
        {(["Record", "Skip"] as const).map((action) => (
          <button
            key={action}
            aria-pressed={intent === action}
            onClick={() => setIntent(intent === action ? undefined : action)}
          >
            {action}
          </button>
        ))}
      </div>
      <p role="status">
        {intent === "Record"
          ? "Waiting for a verified join. Browser audio still requires approval."
          : intent === "Skip" ? "Only this meeting will be skipped." : "Choose what to do when you join."}
      </p>
    </div>
  );
}

export function ProductPreview({ view = "summary" }: { view?: PreviewView }) {
  const [page, setPage] = useState(view);
  const [previous, setPrevious] = useState<PreviewView>();
  const [meeting, setMeeting] = useState(MEETINGS[0]);
  const [source, setSource] = useState<Excerpt | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<string[]>([]);
  const [briefing, setBriefing] = useState(BRIEFINGS[0]);
  const [compact, setCompact] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const current = navigation.find((item) => item.id === page);
  const title = page === "settings" ? "Processing & sync" : current?.label ?? "Meetings";
  const documentOpen = page === "summary" || page === "transcript" || page === "actions" || page === "notes";
  // Keep the referring panel mounted so Back restores its search, question, or quote.
  const panel = documentOpen ? previous : page;

  function navigate(next: PreviewView, from?: PreviewView) {
    setSource(null);
    setPrevious(from);
    setMobileNav(false);
    setPage(next);
  }

  function select(next: Meeting, from?: PreviewView) {
    setMeeting(next);
    navigate("summary", from);
  }

  function openSource(next: Meeting, excerpt: Excerpt) {
    setMeeting(next);
    navigate("transcript", page);
    setSource(excerpt);
  }

  const dots = <span className="tm-dots" aria-hidden><i /><i /><i /></span>;
  return (
    <div className="tm-frame" role="region" aria-label="Interactive TrueMinutes example with fictional meetings">
      <div className="tm-window" data-compact={compact}>
        <div className="tm-mobile">
          {dots}
          <button aria-expanded={mobileNav} onClick={() => setMobileNav(!mobileNav)}>
            <PanelLeft size={15} /> {mobileNav ? "Close sidebar" : title}
          </button>
        </div>
        <div className="tm-side" data-open={mobileNav}>
          <div className="tm-top">
            {dots}
            <button
              aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCompact(!compact)}
            >
              <PanelLeft size={17} />
            </button>
          </div>
          <nav aria-label="Sample app">
            {navigation.map(({ label, icon: Icon, id }) => (
              <button
                key={id}
                aria-label={label}
                title={label}
                aria-current={title === label ? "page" : undefined}
                onClick={() => navigate(id)}
              >
                <Icon size={17} /><span>{label}</span>
              </button>
            ))}
          </nav>
          <div className="tm-recent">
            <p>Recent meetings</p>
            {MEETINGS.map((item) => (
              <button key={item.title} onClick={() => select(item)}>
                <PlatformIcon name={item.platform} size={15} />{item.title}
              </button>
            ))}
          </div>
          <button
            className="tm-storage"
            title="Processing & sync"
            aria-label="Processing & sync"
            aria-current={page === "settings" ? "page" : undefined}
            onClick={() => navigate("settings")}
          >
            <LockKeyhole size={15} /><span>On this Mac <Settings2 size={15} /></span>
          </button>
        </div>
        <div className="tm-pane" data-menu={mobileNav}>
          {documentOpen && (
            <MeetingDocument
              key={meeting.title}
              meeting={meeting}
              tab={page}
              source={source}
              selectTab={(tab) => navigate(tab, previous === "meetings" ? previous : undefined)}
              showSource={(excerpt) => openSource(meeting, excerpt)}
              openAsk={() => navigate("ask")}
              openMemory={() => navigate("memory")}
              back={previous ? () => navigate(previous) : undefined}
              note={notes[meeting.title] ?? meeting.note}
              editNote={(note) => setNotes({ ...notes, [meeting.title]: note })}
              checked={checked}
              toggleTask={(task) => setChecked(checked.includes(task)
                ? checked.filter((text) => text !== task) : [...checked, task])}
            />
          )}
          {panel && panel !== "actions" && (
            <div className="tm-view scene-change" key={panel} hidden={documentOpen}>
              <h3>{title}</h3>
              {panel === "home" && (
                <div className="tm-list">
                  <button onClick={() => navigate("calendar")}>
                    <CalendarDays /><span>Up next: {briefing.title}<small>Open meeting briefing</small></span><ChevronRight />
                  </button>
                  <button onClick={() => navigate("actions")}>
                    <NotebookPen /><span>Review next steps<small>{meeting.title}</small></span><ChevronRight />
                  </button>
                  <button onClick={() => navigate("notes")}>
                    <NotebookPen /><span>Continue writing<small>Your notes · {meeting.title}</small></span><ChevronRight />
                  </button>
                  <button onClick={() => navigate("memory")}>
                    <History /><span>Pricing test moved<small>Trace the decision across three meetings</small></span><ChevronRight />
                  </button>
                  <button onClick={() => navigate("ask")}>
                    <Sparkles /><span>Return to Ask<small>Why did we move the pricing test?</small></span><ChevronRight />
                  </button>
                </div>
              )}
              {panel === "meetings" && <MeetingList select={(item) => select(item, "meetings")} />}
              {panel === "calendar" && (
                <>
                  <div className="tm-list">
                    {BRIEFINGS.map((item) => (
                      <button
                        key={item.title}
                        aria-pressed={item === briefing}
                        onClick={() => setBriefing(item)}
                      >
                        <CalendarDays size={18} />
                        <span>{item.title}<small>{item.date}</small></span>
                        <ChevronRight size={15} />
                      </button>
                    ))}
                  </div>
                  <CalendarIntent visible={briefing === BRIEFINGS[0]} />
                  <h4>Briefing · Last time in {briefing.from.title}</h4>
                  <Quote source={briefing.source} />
                </>
              )}
              {panel === "ask" && <AskDemo openSource={openSource} />}
              {panel === "memory" && <MemoryDemo openSource={openSource} />}
              {panel === "settings" && <SyncDemo />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
