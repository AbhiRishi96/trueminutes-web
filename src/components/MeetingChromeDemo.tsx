"use client";

import { useEffect, useState } from "react";
import { AudioLines, Check, ChevronDown, Mic, MicOff, RotateCcw, Square, X } from "lucide-react";
import { MEETINGS } from "@/lib/mock-data";
import { PlatformIcon, Quote } from "./MeetingVisuals";

type Stage = "ready" | "recording" | "skipped" | "done";
const sample = MEETINGS[0];

/** A simulated call. The site never requests microphone or meeting access. */
export function MeetingChromeDemo() {
  const [stage, setStage] = useState<Stage>("ready");
  const [menu, setMenu] = useState(false);
  const [mic, setMic] = useState(false);
  const [details, setDetails] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [recurring, setRecurring] = useState(false);

  useEffect(() => {
    if (stage !== "recording") return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [stage]);

  function changeStage(next: Stage) {
    setStage(next);
    setMenu(false);
    setDetails(false);
    setSeconds(0);
    setMic(false);
  }

  const elapsed = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  const excerpt = sample.transcript[Math.floor(seconds / 6) % sample.transcript.length];
  return (
    <div className="capture-example" role="group" aria-label="Try recording a fictional call">
      <div className="capture-stage">
        {stage === "ready" && (
          <div className="capture-prompt scene-change" onKeyDown={(e) => {
            if (e.key === "Escape") setMenu(false);
          }}>
            <div className="capture-pill">
              <PlatformIcon name={sample.platform} size={21} />
              <span>Meeting detected</span>
              <button className="capture-start" onClick={() => changeStage("recording")}>Transcribe</button>
              <button aria-label="More recording options" aria-expanded={menu} onClick={() => setMenu(!menu)}>
                <ChevronDown size={16} />
              </button>
            </div>
            {menu && (
              <div className="capture-options">
                <button onClick={() => { setRecurring(true); changeStage("recording"); }}>
                  Always transcribe this series
                </button>
                <button onClick={() => changeStage("skipped")}>Skip this meeting</button>
              </div>
            )}
          </div>
        )}
        {stage === "recording" && (
          <div className="capture-pill scene-change">
            <button aria-expanded={details} aria-label="Recording details" onClick={() => setDetails(!details)}>
              <i /><AudioLines size={22} /> {elapsed}
            </button>
            <button
              aria-label="Include sample microphone"
              aria-pressed={mic}
              onClick={() => setMic(!mic)}
            >
              {mic ? <Mic size={16} /> : <MicOff size={16} />}
            </button>
            <button className="capture-stop" onClick={() => changeStage("done")}>
              <Square size={11} fill="currentColor" /> Stop
            </button>
          </div>
        )}
        <div className="capture-paper scene-change" key={stage}>
          {stage === "ready" && (
            <>
              <PlatformIcon name={sample.platform} size={32} />
              <strong>{sample.title}</strong>
              <p>Try Transcribe to see the floating controls and live captions.</p>
            </>
          )}
          {stage === "recording" && (
            <>
              <strong>{details ? "Recording details" : "Live captions"}</strong>
              {details && <p>Meeting audio received · Transcript up to date</p>}
              <Quote source={excerpt} />
              <small>{mic ? "Sample mic included" : "Sample mic off"} · {recurring ? "Recurring rule on" : "This meeting only"}</small>
            </>
          )}
          {(stage === "skipped" || stage === "done") && (
            <>
              {stage === "skipped" ? <X /> : <Check />}
              <strong>{stage === "skipped" ? "Meeting skipped" : "Sample meeting summary"}</strong>
              <p>{stage === "skipped" ? "No recording started." : sample.summary}</p>
              <button onClick={() => { setRecurring(false); changeStage("ready"); }}>
                <RotateCcw size={14} /> Try again
              </button>
            </>
          )}
        </div>
      </div>
      <small>Interactive example · No microphone access</small>
    </div>
  );
}
