"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowUpRight, AudioLines, CalendarDays, Check, CircleCheck,
  Clock3, FileText, History, PenLine, RefreshCw, Share, Sparkles,
} from "lucide-react";
import { MEETINGS, type Excerpt, type Meeting } from "@/lib/mock-data";
import { sampleReport } from "@/lib/sample-report";
import { Avatar, PlatformIcon, Quote } from "./MeetingVisuals";
import { Tabs } from "./Tabs";
import { TranscriptPlayer } from "./TranscriptPlayer";

export type DocumentTab = "summary" | "transcript" | "actions" | "notes";

export function MeetingDocument({
  meeting, tab, selectTab, note, editNote, checked, toggleTask, source, showSource, openAsk, openMemory, back,
}: {
  meeting: Meeting;
  tab: DocumentTab;
  selectTab: (tab: DocumentTab) => void;
  note: string;
  editNote: (note: string) => void;
  checked: string[];
  toggleTask: (task: string) => void;
  source: Excerpt | null;
  showSource: (source: Excerpt) => void;
  openAsk: () => void;
  openMemory: () => void;
  back?: () => void;
}) {
  const [comparing, setComparing] = useState(false);
  const [useDraft, setUseDraft] = useState(false);
  const summary = useDraft ? meeting.draft : meeting.summary;
  const people = Array.from(new Set(meeting.transcript.map((line) => line.speaker)));
  const citation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (source) {
      citation.current?.focus({ preventScroll: true });
      citation.current?.scrollIntoView({ block: "nearest" });
    }
  }, [source]);
  const tabs = [
    { id: "summary", label: "Summary", icon: FileText },
    { id: "transcript", label: "Transcript", icon: AudioLines },
    { id: "actions", label: "Action items", icon: CircleCheck, count: meeting.tasks.length },
    { id: "notes", label: "Your notes", icon: PenLine },
  ] as const;

  return (
    <>
      {back && <button className="tm-back" onClick={back}><ArrowLeft size={14} /> Back</button>}
      <div className="tm-heading">
        <h3>{meeting.title}</h3>
        <div className="tm-actions">
          <button onClick={openAsk} aria-label="Ask TrueMinutes">
            <Sparkles size={15} /> <span>Ask TrueMinutes</span>
          </button>
          <a
            aria-label="Export meeting and notes as Markdown"
            title="Export meeting and notes as Markdown"
            download="trueminutes-meeting.md"
            href={sampleReport(meeting, { note, checked, summary }).href}
          >
            <Share size={16} />
          </a>
        </div>
      </div>
      <div className="tm-meta">
        <span><CalendarDays size={14} /> {meeting.date}</span>
        <span><Clock3 size={14} /> {parseInt(meeting.duration)} min</span>
        <span><PlatformIcon name={meeting.platform} size={17} /> {meeting.platform}</span>
        <div className="tm-people" title={people.join(", ")}>
          {people.map((name) => <Avatar key={name} name={name} />)}
          <span className="sr-only">Speakers: {people.join(", ")}</span>
        </div>
      </div>
      <TranscriptPlayer meeting={meeting} />
      <div className="tm-document">
        <Tabs<DocumentTab> label="Meeting sections" options={tabs} value={tab} onChange={selectTab}>
          <div key={tab} className="scene-change">
            {tab === "summary" && (
              <div className="tm-summary">
                <h4><Sparkles size={18} /> Meeting summary</h4>
                <p>{summary}</p>
                {comparing && (
                  <div className="tm-draft scene-change">
                    <h4>New draft</h4>
                    <p>{meeting.draft}</p>
                    <div className="example-links">
                      <button onClick={() => { setUseDraft(true); setComparing(false); }}>Use this draft</button>
                      <button onClick={() => setComparing(false)}>Keep current</button>
                    </div>
                  </div>
                )}
                <div className="tm-decision">
                  <h4><Check size={17} /> Key decision</h4>
                  <p>{meeting.decision}</p>
                  <div className="example-links">
                    {meeting === MEETINGS[0] && (
                      <button className="source-link" onClick={openMemory}><History size={14} /> Trace history</button>
                    )}
                    {!comparing && (
                      <button onClick={() => useDraft ? setUseDraft(false) : setComparing(true)}>
                        <RefreshCw size={14} /> {useDraft ? "Restore original" : "Compare new draft"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
            {tab === "transcript" && (
              <div className="tm-transcript">
                {meeting.transcript.map((line) => (
                  <div
                    key={line.time}
                    ref={line === source ? citation : undefined}
                    tabIndex={-1}
                    className={line === source ? "is-cited" : ""}
                  >
                    <Quote source={line} />
                  </div>
                ))}
              </div>
            )}
            {tab === "actions" && (
              <div className="tm-tasks">
                {meeting.tasks.map(({ text, source }) => (
                  <div key={text}>
                    <label>
                      <input type="checkbox" checked={checked.includes(text)} onChange={() => toggleTask(text)} />
                      <span>{text}<small>{source.speaker}</small></span>
                    </label>
                    <button className="source-link" onClick={() => showSource(source)} aria-label={`Read transcript at ${source.time}`}>
                      {source.time} <ArrowUpRight size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {tab === "notes" && (
              <div className="tm-notes">
                <textarea
                  rows={4}
                  aria-label="Edit sample meeting notes"
                  placeholder="Write a sample note…"
                  value={note}
                  onChange={(e) => editNote(e.target.value)}
                  maxLength={2000}
                  spellCheck={false}
                />
                <div>
                  <span>Demo notes reset when you leave.</span>
                  <button onClick={() => editNote(meeting.note)}>Reset note</button>
                </div>
              </div>
            )}
          </div>
        </Tabs>
      </div>
    </>
  );
}
