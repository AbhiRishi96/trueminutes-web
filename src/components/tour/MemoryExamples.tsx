"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, FolderKanban, Network, PencilLine, Quote as QuoteIcon, Waypoints } from "lucide-react";
import { HISTORY, MEETINGS } from "@/lib/mock-data";
import { PlatformIcon, Quote } from "../MeetingVisuals";
import { Choices, SampleWindow } from "./SampleWindow";

const questions = [
  {
    question: "What changed about the “pricing test”?",
    phrase: "pricing test",
    meetings: MEETINGS,
    answer: "Friday was the original plan. Maya later moved the test to next sprint so the team could measure onboarding separately.",
  },
  {
    question: "Who owns the “launch checklist”?",
    phrase: "launch checklist",
    meetings: [MEETINGS[0]],
    answer: "Jordan volunteered to run the checklist on Friday morning, before launch.",
  },
];

export function EvidenceDemo() {
  const [current, setCurrent] = useState(questions[0]);
  const [answered, setAnswered] = useState(false);
  const matches = current.meetings.flatMap((meeting) => meeting.transcript
    .filter(({ text }) => text.toLowerCase().includes(current.phrase))
    .map((source) => ({ meeting, source }))).reverse();
  return (
    <SampleWindow icon={QuoteIcon} title="Ask TrueMinutes">
      <label className="sample-field">
        Question
        <select value={current.question} onChange={(e) => { setCurrent(questions[e.target.selectedIndex]); setAnswered(false); }}>
          {questions.map(({ question }) => <option key={question}>{question}</option>)}
        </select>
      </label>
      <div className="sample-feedback" role="status">
        {answered ? <p>{current.answer}</p> : <p>From the transcript · Answer in progress</p>}
        <small>
          {current.meetings.length === 1 ? current.meetings[0].title : "All meetings"} · {matches.length} exact {matches.length === 1 ? "match" : "matches"}
        </small>
      </div>
      {matches.map(({ meeting, source }) => (
        <div key={meeting.title}>
          <small>{meeting.title} · {meeting.date}</small>
          <Quote source={source} highlight={current.phrase} />
        </div>
      ))}
      <button className="text-link" onClick={() => setAnswered(!answered)}>
        {answered ? <><ArrowLeft size={15} /> Replay excerpt preview</> : <>Reveal checked answer <ArrowRight size={15} /></>}
      </button>
    </SampleWindow>
  );
}

const outcomes = {
  Confirm: "Connection confirmed. Trace History can show the original plan and the later change together.",
  Dismiss: "Suggestion dismissed. No change was added to the history.",
  "Not related": "Marked as unrelated. These statements won’t be treated as the same decision.",
};
type Verdict = keyof typeof outcomes;

export function ConnectionDemo() {
  const [review, setReview] = useState<Verdict>();
  return (
    <SampleWindow icon={Waypoints} title="Review a connection">
      <h4>Did the team change the launch plan?</h4>
      {[HISTORY[0], HISTORY[2]].map(({ meeting, source }) => (
        <div key={meeting.title}>
          <small>{meeting.title} · {meeting.date}</small>
          <Quote source={source} />
        </div>
      ))}
      <div className="sample-actions" role="group" aria-label="Review the suggested change">
        {(Object.keys(outcomes) as Verdict[]).map((choice) => (
          <button
            key={choice} className="button button-secondary button-small"
            aria-pressed={review === choice} onClick={() => setReview(review === choice ? undefined : choice)}
          >
            {review === choice && <Check size={14} />}{choice}
          </button>
        ))}
      </div>
      <div className="sample-feedback" role="status">
        {review ? outcomes[review] : "Possible reversal · Waiting for your review"}
      </div>
    </SampleWindow>
  );
}

const timeline = [
  { name: "Launch planning", when: "Already processed", type: "Recording" },
  { name: "Design review", when: "While Memory was off", type: "Import" },
  { name: "Product sync", when: "After resuming", type: "Recording" },
  { name: "Launch checklist", when: "After resuming", type: "Personal note" },
];

export function SourcesDemo() {
  const [range, setRange] = useState<"Future meetings only" | "Existing and future">("Future meetings only");
  const [sources, setSources] = useState(["Recording", "Import", "Personal note"]);
  return (
    <SampleWindow icon={Network} title="Resume Memory">
      <Choices
        label="Time range" options={["Future meetings only", "Existing and future"]}
        value={range} onChange={setRange}
      />
      <div className="sample-actions">
        {["Recording", "Import", "Personal note"].map((type) => (
          <label key={type} className="sample-check">
            <input type="checkbox" checked={sources.includes(type)} onChange={(e) => {
              setSources(e.target.checked ? [...sources, type] : sources.filter((source) => source !== type));
            }} />
            {type}s
          </label>
        ))}
      </div>
      <div className="memory-sources" aria-live="polite">
        {timeline.map(({ name, when, type }) => {
          const kept = when === "Already processed";
          const include = sources.includes(type) && (range === "Existing and future" || when === "After resuming");
          return (
            <div key={name} className="sample-row">
              <div>{name}<small>{type} · {when}</small></div>
              <span data-active={kept || include}>{kept ? "Kept" : include ? "Include" : "Skip"}</span>
            </div>
          );
        })}
      </div>
      <small>These choices are for new processing. Turning Memory off doesn’t erase a previously built history.</small>
    </SampleWindow>
  );
}

export function ProjectDemo() {
  const meeting = MEETINGS[0];
  const [task, setTask] = useState(meeting.tasks[0]);
  const [draft, setDraft] = useState<string>();
  return (
    <SampleWindow icon={FolderKanban} title="Onboarding launch">
      <div className="sample-row">
        <PlatformIcon name={meeting.platform} size={28} />
        <div>{meeting.title}<small>Project brief · {meeting.decision}</small></div>
      </div>
      <label className="sample-field">
        Commitments
        <select value={task.text} onChange={(e) => { setTask(meeting.tasks[e.target.selectedIndex]); setDraft(undefined); }}>
          {meeting.tasks.map(({ text }) => <option key={text}>{text}</option>)}
        </select>
      </label>
      <Quote source={task.source} />
      {draft === undefined ? (
        <button className="text-link" onClick={() => setDraft(task.text)}><PencilLine size={15} /> Draft task</button>
      ) : (
        <>
          <label className="sample-label">
            Task for {task.source.speaker}
            <input type="text" value={draft} maxLength={120} onChange={(e) => setDraft(e.target.value)} />
          </label>
          <div className="sample-feedback">
            Proposed acceptance criteria: share the result in the project channel.
            <small>This is a suggestion, not part of the quote. No task will be sent.</small>
          </div>
          <button className="text-link" onClick={() => setDraft(undefined)}><ArrowLeft size={15} /> Discard sample draft</button>
        </>
      )}
    </SampleWindow>
  );
}
