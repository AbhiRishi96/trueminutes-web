"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Cloud, HardDrive, Laptop, LockKeyhole, Palette, RotateCcw, Trash2 } from "lucide-react";
import { MEETINGS } from "@/lib/mock-data";
import { PlatformIcon } from "../MeetingVisuals";
import { SyncDemo } from "../SyncDemo";
import { Choices, SampleWindow } from "./SampleWindow";

export function SetupDemo() {
  const [controls, setControls] = useState(true);
  const [audio, setAudio] = useState(true);
  const [mic, setMic] = useState(false);
  return (
    <SampleWindow icon={Laptop} title="Continue on this Mac">
      <div>
        <h4>Recording readiness</h4>
        <small>Sample permissions · No sign-in or system changes</small>
      </div>
      <div className="permission-list">
        <label className="sample-check">
          <input type="checkbox" checked={controls} onChange={(e) => setControls(e.target.checked)} />
          <span>Accessibility<small>Recognize visible call controls</small></span>
        </label>
        <label className="sample-check">
          <input type="checkbox" checked={audio} onChange={(e) => setAudio(e.target.checked)} />
          <span>Screen &amp; System Audio Recording<small>Receive meeting sound, not video</small></span>
        </label>
        <label className="sample-check">
          <input type="checkbox" checked={mic} onChange={(e) => setMic(e.target.checked)} />
          <span>Microphone<small>Include your voice or record in person</small></span>
        </label>
      </div>
      <div className="sample-feedback" role="status">
        {controls && audio ? "Call detection and meeting audio are ready." : "Meeting capture needs both Accessibility and system audio."}
        <small>{mic ? "Microphone available for room recording." : "Your microphone is unavailable."}</small>
      </div>
      <Link href="/docs#permissions" className="text-link">Setup instructions <ArrowRight size={14} /></Link>
    </SampleWindow>
  );
}

export function ProcessingDemo() {
  const [audio, setAudio] = useState(false);
  const [text, setText] = useState(false);
  return (
    <SampleWindow icon={LockKeyhole} title="Processing choices">
      <p>Try the optional connections independently. Nothing on this page connects to a provider.</p>
      <label className="sample-check">
        <input type="checkbox" checked={audio} onChange={(e) => setAudio(e.target.checked)} /> Cloud transcription
      </label>
      <label className="sample-check">
        <input type="checkbox" checked={text} onChange={(e) => setText(e.target.checked)} /> Cloud summaries
      </label>
      <div className="sample-feedback" role="status">
        <h4>{audio || text ? "What the provider would receive" : "Local processing"}</h4>
        <p>
          {audio && "Audio for the requested transcription after recording. "}
          {text && "Selected transcript text for summarization. "}
          {!audio && !text && "Local models can transcribe and summarize offline. No cloud AI provider receives the meeting."}
        </p>
        <small>Encrypted library sync is a separate choice.</small>
      </div>
      <Link href="/privacy" className="text-link">Privacy details <ArrowRight size={14} /></Link>
    </SampleWindow>
  );
}

export function SyncExample() {
  return (
    <SampleWindow icon={Cloud} title="Library sync">
      <SyncDemo initial="google" showConflict />
    </SampleWindow>
  );
}

const retention = ["24 hours", "7 days", "30 days", "90 days", "180 days", "365 days", "Indefinitely"];

export function RetentionDemo() {
  const [period, setPeriod] = useState(retention[0]);
  const [recycled, setRecycled] = useState(false);
  const sample = MEETINGS[0];
  return (
    <SampleWindow icon={HardDrive} title="Saved audio">
      <label className="sample-field">
        Keep recordings
        <select value={period} onChange={(e) => setPeriod(e.target.value)}>
          {retention.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <div className="sample-row">
        <PlatformIcon name={sample.platform} size={34} />
        <div>{sample.title}<small>Recorded today · {sample.duration}</small></div>
      </div>
      <div className="sample-feedback" role="status">
        <h4>{recycled ? "Audio recycle bin" : "Audio on this Mac"}</h4>
        <p>{recycled
          ? "You can restore this manually recycled recording for 30 days."
          : period === "Indefinitely" ? "No automatic audio cleanup." : `Automatic cleanup after ${period}.`}</p>
        <small>Transcript, summary and notes stay in the library.</small>
      </div>
      <button className="text-link" onClick={() => setRecycled(!recycled)}>
        {recycled ? <><RotateCcw size={15} /> Restore audio</> : <><Trash2 size={15} /> Recycle sample audio</>}
      </button>
      <small>Automatic cleanup does not use this 30-day window.</small>
    </SampleWindow>
  );
}

// Dark sidebar and active item colors in the Mac app's BrandAccent settings order.
const palettes = [
  ["TrueMinutes", "#030720", "#75a7ff"], ["Indigo", "#12121c", "#6366f1"],
  ["Aubergine", "#3c0e40", "#4a90d9"], ["Hoth", "#1a1d21", "#1264a3"],
  ["Signal", "#042f2e", "#14b8a6"], ["Ocean", "#0c4a6e", "#38bdf8"],
  ["Forest", "#14532d", "#4ade80"], ["Sunrise", "#7c2d12", "#fb923c"],
  ["Berry", "#500724", "#f472b6"], ["Rose", "#4c0519", "#fb7185"],
  ["Slate", "#0f172a", "#94a3b8"],
];

export function AppearanceDemo() {
  const [palette, setPalette] = useState(palettes[0]);
  const [orientation, setOrientation] = useState<"Horizontal" | "Vertical">("Horizontal");
  const [fade, setFade] = useState(90);
  return (
    <SampleWindow icon={Palette} title="Appearance">
      <div className="theme-preview" style={{ backgroundColor: palette[1] }}>
        <div className="theme-pill" data-vertical={orientation === "Vertical"} style={{ opacity: fade / 100 }} aria-hidden>
          <span />
          {[6, 12, 9, 17, 22, 15, 10, 16, 9, 4].map((height, i) => (
            <i key={i} style={{ height, backgroundColor: palette[2] }} />
          ))}
        </div>
      </div>
      <p className="sample-label">App theme · {palette[0]}</p>
      <div className="theme-options" role="group" aria-label="Sample app theme">
        {palettes.map((item) => (
          <button
            key={item[0]} aria-label={item[0]} title={item[0]} aria-pressed={item === palette}
            style={{ backgroundColor: item[1], borderColor: item[2] }} onClick={() => setPalette(item)}
          >
            {item === palette && <Check size={17} />}
          </button>
        ))}
      </div>
      <div className="sample-split">
        <p className="sample-label">Recording pill</p>
        <Choices label="Pill orientation" value={orientation} onChange={setOrientation} options={["Horizontal", "Vertical"]} />
      </div>
      <label className="sample-field">
        Fade
        <input type="range" min={25} max={100} step={5} value={fade} onChange={(e) => setFade(e.target.valueAsNumber)} />
        {fade}%
      </label>
    </SampleWindow>
  );
}
