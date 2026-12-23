"use client";

import { useState } from "react";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { MEETINGS, QUESTIONS, type Excerpt, type Meeting } from "@/lib/mock-data";
import { Quote } from "./MeetingVisuals";

export function AskDemo({ openSource }: {
  openSource?: (meeting: Meeting, source: Excerpt) => void;
}) {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(0);
  const [scope, setScope] = useState("");
  const item = QUESTIONS[active];
  const sources = item.sources.filter(({ meeting }) => !scope || meeting.title === scope);
  const citation = sources[selected];
  // A single meeting must never inherit an answer that depends on other calls.
  const answer = sources.length === item.sources.length ? item.answer : sources[0]?.scopedAnswer;
  const download = scope && answer
    ? `data:text/markdown;charset=utf-8,${encodeURIComponent([
        `# TrueMinutes — fictional example: ${scope}`,
        `## ${item.question}`,
        answer,
        ...sources.map(({ source }) => `> ${source.speaker} (${source.time}): ${source.text}`),
      ].join("\n\n"))}`
    : `/examples/${item.file}.md`;

  function chooseScope(title: string) {
    setScope(title);
    setSelected(0);
  }

  return (
    <div className="ask-example">
      <div className="example-prompts" role="group" aria-label="Try a sample question">
        {QUESTIONS.map(({ question }, index) => (
          <button
            type="button"
            key={question}
            aria-pressed={index === active}
            onClick={() => { setActive(index); setSelected(0); }}
          >
            <MessageCircle size={15} />
            {question}
          </button>
        ))}
      </div>
      <div className="example-answer scene-change" key={active}>
        <label className="example-heading">
          <Sparkles size={16} /> Search in
          <select value={scope} onChange={(event) => chooseScope(event.target.value)}>
            <option value="">All {MEETINGS.length} meetings</option>
            {MEETINGS.map(({ title }) => <option key={title}>{title}</option>)}
          </select>
        </label>
        <p aria-live="polite">{answer ?? `This question isn’t answered in ${scope}.`}</p>
        {answer && citation ? (
          <>
            <div className="example-citations" role="group" aria-label="Show an excerpt">
              {sources.map(({ source, meeting }, index) => (
                <button
                  key={`${meeting.title}-${source.time}`}
                  aria-pressed={index === selected}
                  onClick={() => setSelected(index)}
                >
                  {meeting.title} · {source.time}
                </button>
              ))}
            </div>
            <div aria-live="polite"><Quote source={citation.source} /></div>
            <div className="example-links">
              {openSource && (
                <button onClick={() => openSource(citation.meeting, citation.source)}>
                  Open transcript <ArrowUpRight size={14} />
                </button>
              )}
              <a href={download} download={`trueminutes-${item.file}.md`}>
                <ArrowDownToLine size={14} /> Export example
              </a>
            </div>
          </>
        ) : (
          <div className="example-links">
            <button onClick={() => chooseScope("")}>
              Search all meetings <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
