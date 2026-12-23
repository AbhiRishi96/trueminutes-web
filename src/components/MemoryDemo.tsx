"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, History } from "lucide-react";
import { HISTORY, type Excerpt, type Meeting } from "@/lib/mock-data";
import { Quote } from "./MeetingVisuals";

export function MemoryDemo({ openSource }: {
  openSource?: (meeting: Meeting, source: Excerpt) => void;
}) {
  const [active, setActive] = useState(2);
  return (
    <div className="memory-example">
      <div className="example-heading">
        <History size={17} /> Trace History <span>Pricing test</span>
      </div>
      <ol>
        {HISTORY.map(({ label, meeting, source }, index) => (
          <li key={label} data-active={index === active}>
            <button
              type="button"
              aria-expanded={index === active}
              onClick={() => setActive(active === index ? -1 : index)}
            >
              <span><small>{label} · {meeting.date.split(",")[0]}</small>{meeting.title}</span>
              <ChevronDown size={17} />
            </button>
            {index === active && (
              <div className="scene-change">
                <Quote source={source} />
                {openSource && (
                  <button className="source-link" onClick={() => openSource(meeting, source)}>
                    Open transcript <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
