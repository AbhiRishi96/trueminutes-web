"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { Excerpt, Meeting } from "@/lib/mock-data";
import { Quote } from "./MeetingVisuals";

// A single static path keeps the decorative bars out of the accessibility tree.
function waveform(count: number) {
  const gap = 688 / count;
  return Array.from({ length: count }, (_, i) => {
    const envelope = Math.abs(Math.sin(i * .237) * .64 + Math.cos(i * .11) * .36);
    const amplitude = 1 + Math.round((5 + 22 * envelope) * (.32 + .68 * Math.abs(Math.sin(i * 17.43))));
    return `M${(i + .5) * gap} ${30 - amplitude}v${amplitude * 2}`;
  }).join("");
}
const bars = waveform(172);
const compactBars = waveform(86);

function seconds(time: string) {
  const [minutes, seconds] = time.split(":").map(Number);
  return minutes * 60 + seconds;
}

/** Play the public excerpts, never a recording or visitor-entered text. */
export function TranscriptPlayer({ meeting }: { meeting: Meeting }) {
  const gradient = useId();
  const [highlight, setHighlight] = useState<Excerpt | null>(null);
  const [playing, setPlaying] = useState(false);
  const [silent, setSilent] = useState(false);
  const [rate, setRate] = useState(1);
  const length = seconds(meeting.duration);
  const time = highlight?.time ?? "00:00";
  const position = seconds(time);

  useEffect(() => {
    if (!playing || !highlight) return;
    let stopped = false;
    let timer: number;
    const advance = () => {
      if (stopped) return;
      const next = meeting.transcript[meeting.transcript.indexOf(highlight) + 1];
      if (!next) setPlaying(false);
      setHighlight(next ?? null);
    };
    const synth = window.speechSynthesis;
    const voice = synth?.getVoices().find((v) => v.localService && /^en\b/i.test(v.lang));
    let speech: SpeechSynthesisUtterance | undefined;
    const captionsOnly = () => {
      if (stopped) return;
      setSilent(true);
      timer = window.setTimeout(advance, 6100 / rate);
    };
    if (voice) {
      setSilent(false);
      speech = new SpeechSynthesisUtterance(highlight.text);
      speech.voice = voice;
      speech.rate = rate;
      speech.onend = advance;
      speech.onerror = captionsOnly;
      synth.speak(speech);
    } else {
      captionsOnly();
    }
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      if (speech) synth.cancel();
    };
  }, [highlight, meeting, playing, rate]);

  return (
    <div className="tm-player">
      <div className="tm-transport">
        <button
          className="tm-play"
          aria-label={playing ? "Pause highlights" : "Play transcript highlights"}
          title="Replay excerpts with on-device narration when available"
          onClick={() => {
            setHighlight(highlight ?? meeting.transcript[0]);
            setPlaying(!playing);
          }}
        >
          {playing ? <Pause fill="currentColor" size={16} /> : <Play fill="currentColor" size={16} />}
        </button>
        <span>{time}</span>
        <div className="tm-wave">
          <svg viewBox="0 0 688 60" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id={gradient}>
                <stop stopColor="#68baff" />
                <stop offset=".34" stopColor="#8a8cff" />
                <stop offset=".62" stopColor="#c395ff" />
                <stop offset="1" stopColor="#ff9cb9" />
              </linearGradient>
            </defs>
            <path className="wide-wave" d={bars} stroke={`url(#${gradient})`} strokeWidth="2.6" strokeLinecap="round" />
            <path className="compact-wave" d={compactBars} stroke={`url(#${gradient})`} strokeWidth="5" strokeLinecap="round" />
          </svg>
          {highlight && <i style={{ left: `${position / length * 100}%` }} />}
          <input
            type="range"
            min={0}
            max={length}
            aria-label="Seek to an example transcript highlight"
            aria-valuetext={time}
            value={position}
            onChange={(event) => {
              const seek = Number(event.target.value);
              const distance = (clip: Excerpt) => Math.abs(seconds(clip.time) - seek);
              setHighlight(meeting.transcript.reduce((a, b) => distance(a) < distance(b) ? a : b));
            }}
            onKeyDown={(event) => {
              const clips = meeting.transcript;
              const index = highlight ? clips.indexOf(highlight) : -1;
              if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                event.preventDefault();
                setHighlight(clips[Math.min(index + 1, clips.length - 1)]);
              } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                event.preventDefault();
                setHighlight(clips[Math.max(0, index - 1)]);
              }
            }}
          />
        </div>
        <span>{meeting.duration}</span>
        <button
          className="tm-speed"
          aria-label={`Highlight playback speed: ${rate} times`}
          onClick={() => setRate(rate === 2 ? 1 : rate + .5)}
        >
          {rate}×
        </button>
      </div>
      {highlight && (
        <div className="tm-highlight" aria-live={playing && !silent ? "off" : "polite"}>
          <Quote source={highlight} />
          <button onClick={() => { setPlaying(false); setHighlight(null); }}>
            {silent ? "Captions only" : "Highlights"} · Close
          </button>
        </div>
      )}
    </div>
  );
}
