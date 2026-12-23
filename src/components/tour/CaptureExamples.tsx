"use client";

import { useState } from "react";
import { AudioLines, Check, FileText, Mic, PanelsTopLeft, RotateCcw, Square, Volume2, VolumeX } from "lucide-react";
import { MEETINGS } from "@/lib/mock-data";
import { PlatformIcon, Quote } from "../MeetingVisuals";
import { SampleWindow } from "./SampleWindow";

const meeting = MEETINGS[0];

export function BrowserDemo() {
  const [otherTab, setOtherTab] = useState(false);
  const [playing, setPlaying] = useState(false);
  return (
    <SampleWindow icon={PanelsTopLeft} title="Browser recording">
      <div className="browser-sample">
        <div role="group" aria-label="Sample browser tabs">
          <button aria-pressed={!otherTab} onClick={() => setOtherTab(false)}>
            <PlatformIcon name={meeting.platform} size={21} /> Google Meet
          </button>
          <button aria-pressed={otherTab} onClick={() => setOtherTab(true)}>
            {playing ? <Volume2 size={17} /> : <FileText size={17} />} Other tab
          </button>
        </div>
        <div className="browser-content">
          {otherTab ? (
            <>
              <h4>Product walkthrough</h4>
              <button className="button button-secondary button-small" onClick={() => setPlaying(!playing)}>
                {playing ? <><VolumeX size={16} /> Mute other tab</> : <><Volume2 size={16} /> Play sample audio</>}
              </button>
            </>
          ) : (
            <>
              <h4>{meeting.title}</h4>
              <Quote source={meeting.transcript[1]} />
            </>
          )}
        </div>
      </div>
      <div className="sample-row browser-status" role="status">
        {playing ? <VolumeX size={22} /> : <AudioLines size={22} />}
        <div>
          {playing ? "Other tab audio detected" : "Meeting audio active"}
          <small>
            {playing
              ? "The session is still open. TrueMinutes writes silence to the meeting track until you mute the other tab."
              : "One recording, even when you switch tabs. No second prompt."}
          </small>
        </div>
      </div>
      <small>Silent simulation. The Mac app captures browser-wide audio and can miss other tabs playing sound.</small>
    </SampleWindow>
  );
}

export function InPersonDemo() {
  const [stage, setStage] = useState<"ready" | "recording" | "done">("ready");
  const [input, setInput] = useState("MacBook microphone");
  const review = MEETINGS[1];
  return (
    <SampleWindow icon={Mic} title="Record in person">
      <label className="sample-field">
        Microphone
        <select disabled={stage === "recording"} value={input} onChange={(e) => setInput(e.target.value)}>
          <option>MacBook microphone</option>
          <option>USB conference mic</option>
        </select>
      </label>
      <div className="room-sample" aria-live="polite">
        {stage === "ready" && (
          <>
            <Mic size={30} />
            <h4>Design review</h4>
            <p>Let everyone know before you start. Use {input} to capture the room.</p>
          </>
        )}
        {stage === "recording" && (
          <>
            <AudioLines size={30} />
            <h4>Recording · {input}</h4>
            <Quote source={review.transcript[0]} />
          </>
        )}
        {stage === "done" && (
          <>
            <Check size={30} />
            <h4>Design review · Summary</h4>
            <p>{review.summary}</p>
          </>
        )}
      </div>
      <div className="sample-actions">
        {stage === "ready" && (
          <button className="button button-primary button-small" onClick={() => setStage("recording")}><Mic size={15} /> Start sample</button>
        )}
        {stage === "recording" && (
          <button className="button button-primary button-small" onClick={() => setStage("done")}><Square size={12} fill="currentColor" /> Stop</button>
        )}
        {stage === "done" && (
          <button className="text-link" onClick={() => setStage("ready")}><RotateCcw size={14} /> Try again</button>
        )}
        <small>No microphone access</small>
      </div>
    </SampleWindow>
  );
}
