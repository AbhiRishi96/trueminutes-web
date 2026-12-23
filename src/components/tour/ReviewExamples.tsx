"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Download, FileText, Languages, PencilLine, RotateCcw, Share } from "lucide-react";
import { MEETINGS } from "@/lib/mock-data";
import { REPORT_FORMATS, sampleReport, type ReportFormat } from "@/lib/sample-report";
import { Avatar, PlatformIcon, Quote } from "../MeetingVisuals";
import { Choices, SampleWindow } from "./SampleWindow";

const sample = MEETINGS[0];
const languages = [
  { mode: "English", lang: "en", line: "Let’s launch onboarding on Friday." },
  { mode: "Hindi + English", lang: "hi", line: "शुक्रवार को onboarding launch करते हैं।" },
  { mode: "Indian languages (keep original)", lang: "ta", line: "வெள்ளிக்கிழமை புதிய வரவேற்புத் திரையை அறிமுகப்படுத்தலாம்." },
  { mode: "Translate to English", lang: "en", line: "Let’s launch onboarding on Friday." },
];

export function LanguageDemo() {
  const [language, setLanguage] = useState(languages[1]);
  const [quality, setQuality] = useState<"Faster" | "Balanced" | "Best quality">("Balanced");
  return (
    <SampleWindow icon={Languages} title="Meeting transcription">
      <label className="sample-field">
        Spoken language
        <select value={language.mode} onChange={(e) => setLanguage(languages[e.target.selectedIndex])}>
          {languages.map(({ mode }) => <option key={mode}>{mode}</option>)}
        </select>
      </label>
      <div className="language-preview" aria-live="polite">
        <div className="sample-row"><Avatar name="Maya" /> Maya <small>18:26</small></div>
        <p lang={language.lang}>{language.line}</p>
        {language.mode === "Translate to English" && <small lang="hi">{languages[1].line}</small>}
      </div>
      <div className="sample-split">
        <p className="sample-label">Speed and detail</p>
        <Choices label="Speed and detail" options={["Faster", "Balanced", "Best quality"]} value={quality} onChange={setQuality} />
      </div>
      <small role="status">
        {language.mode !== "English" && "Multilingual model download required. "}
        {quality === "Faster" ? "Prioritizes quicker text." : quality === "Best quality" ? "Allows more time for detail." : "Balances speed and detail."}
      </small>
    </SampleWindow>
  );
}

export function CorrectionDemo() {
  const [scope, setScope] = useState<"This turn" | "Both turns">("This turn");
  const [remember, setRemember] = useState(true);
  const [applied, setApplied] = useState(false);
  return (
    <SampleWindow icon={PencilLine} title="Correct transcript">
      <div className="sample-split">
        <p className="sample-label">Speaker 2 → Maya</p>
        <Choices
          label="Turns to rename" options={["This turn", "Both turns"]} value={scope}
          onChange={(next) => { setScope(next); setApplied(false); }}
        />
      </div>
      <div className="correction-lines">
        {["Share the True Minutes report with support.", "Keep the welcome screen to one question."].map((text, i) => {
          const change = i === 0 || scope === "Both turns";
          return (
            <div key={text} data-selected={change}>
              <small>{i === 0 ? "14:11" : "14:25"} · {change && applied ? "Maya" : "Speaker 2"}</small>
              <p>{applied ? text.replace("True Minutes", "TrueMinutes") : text}</p>
            </div>
          );
        })}
      </div>
      <label className="sample-check">
        <input
          type="checkbox" checked={remember}
          onChange={(e) => { setRemember(e.target.checked); setApplied(false); }}
        />
        Remember “TrueMinutes” in Personal Dictionary
      </label>
      <div className="sample-actions">
        <button className="button button-primary button-small" onClick={() => setApplied(!applied)}>
          {applied ? <><RotateCcw size={15} /> Undo example</> : <><Check size={16} /> Apply corrections</>}
        </button>
        <small role="status">
          {applied
            ? `Spelling corrected${remember ? " and remembered in this example" : " here only"}.`
            : `1 spelling · ${scope === "This turn" ? "1 speaker turn" : "2 speaker turns"}`}
        </small>
      </div>
    </SampleWindow>
  );
}

const imports = [
  { file: "product-sync.vtt", location: "Cue 8 · 04:12" },
  { file: "minutes.docx", location: "Paragraph 5" },
  { file: "transcript.pdf", location: "Page 2" },
];

export function ImportDemo() {
  const [source, setSource] = useState(imports[0]);
  const [existing, setExisting] = useState(true);
  const [review, setReview] = useState(false);
  return (
    <SampleWindow icon={FileText} title="Import transcript">
      <label className="sample-field">
        Sample source
        <select value={source.file} onChange={(e) => setSource(imports[e.target.selectedIndex])}>
          {imports.map(({ file }) => <option key={file}>{file}</option>)}
        </select>
      </label>
      <div>
        <small>{source.file} · {source.location}</small>
        <Quote source={sample.transcript[0]} />
      </div>
      {review ? (
        <>
          <div className="sample-feedback" role="status">
            <h4>{existing ? sample.title : "Product sync · Imported"}</h4>
            <p>{existing
              ? "A separate source sits alongside the recording, without changing its timing."
              : "A new meeting holds the imported text. Ask can cite it without a recording."}</p>
            <small>Source link → {source.file} · {source.location}</small>
          </div>
          <button className="text-link" onClick={() => setReview(false)}><ArrowLeft size={14} /> Change destination</button>
        </>
      ) : (
        <>
          <fieldset>
            <legend className="sample-label">Where should this transcript go?</legend>
            <label className="sample-check"><input type="radio" name="target" checked={existing} onChange={() => setExisting(true)} /> Add to {sample.title}</label>
            <label className="sample-check"><input type="radio" name="target" checked={!existing} onChange={() => setExisting(false)} /> Create a new meeting</label>
          </fieldset>
          <button className="text-link" onClick={() => setReview(true)}>Preview result <ArrowRight size={14} /></button>
        </>
      )}
    </SampleWindow>
  );
}

export function ShareDemo() {
  const [format, setFormat] = useState<ReportFormat>("Minutes");
  const { sections, href } = sampleReport(sample, { format });
  return (
    <SampleWindow icon={Share} title="Share meeting">
      <Choices label="Report contents" options={REPORT_FORMATS} value={format} onChange={setFormat} />
      <div className="report-sample" role="region" tabIndex={0} aria-label="Report preview">
        <div className="sample-row"><PlatformIcon name={sample.platform} size={23} /><h4>{sample.title}</h4></div>
        {sections.map(({ title, text }) => (
          <div key={title}>
            <h5 className="sample-label">{title}</h5>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className="sample-actions">
        <a href={href} download="trueminutes-example.md" className="button button-primary button-small">
          <Download size={15} /> Download example
        </a>
        <small>Markdown · Personal notes excluded</small>
      </div>
    </SampleWindow>
  );
}
