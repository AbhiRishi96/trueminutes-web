"use client";

import { useState } from "react";
import { AudioLines, Cloud, FileText, HardDrive, Laptop, LockKeyhole, MessagesSquare } from "lucide-react";
import { Tabs } from "./Tabs";

const destinations = [
  { id: "local", label: "This Mac", icon: Laptop },
  { id: "google", label: "Google Drive", icon: Cloud },
  { id: "microsoft", label: "OneDrive", icon: Cloud },
] as const;
type Destination = (typeof destinations)[number]["id"];

export function SyncDemo({ initial = "local", showConflict = false }: { initial?: Destination; showConflict?: boolean }) {
  const [destination, setDestination] = useState<Destination>(initial);
  const sync = destination !== "local";
  return (
    <div className="sync-example">
      <Tabs label="Preview storage choices" options={destinations} value={destination} onChange={setDestination}>
        <div key={destination} className="scene-change">
          {[
            { label: "Meeting audio", icon: AudioLines, synced: false },
            { label: "Transcripts and notes", icon: FileText, synced: sync },
            { label: "Ask chats and Memory", icon: MessagesSquare, synced: sync },
          ].map(({ label, icon: Icon, synced }) => (
            <div key={label} className="sync-row">
              <Icon size={18} />
              {label}
              <span>
                {synced ? <LockKeyhole size={13} /> : <HardDrive size={13} />}
                {synced ? "Encrypted sync" : "On Mac"}
              </span>
            </div>
          ))}
          <p aria-live="polite">
            {destination === "local"
              ? "No account needed. After the models download, your Mac can transcribe, summarize, and answer questions offline."
              : `With sync on, your Mac encrypts the library before sending it to ${
                  destination === "google" ? "Google Drive’s private app data folder" : "the TrueMinutes app folder in OneDrive"
                }. Audio and original import files stay on your Mac.`}
          </p>
          {showConflict && sync && <ConflictExample />}
        </div>
      </Tabs>
    </div>
  );
}

function ConflictExample() {
  const [selected, setSelected] = useState("");
  return (
    <div className="sample-feedback sync-conflict">
      <h4>Two edits to the same note</h4>
      <p role="status">
        {selected
          ? `Selected note: “${selected}”`
          : "This Mac says “Review on Monday”. The other Mac says “Review on Tuesday”."}
      </p>
      <div className="sample-actions">
        {["Review on Monday", "Review on Tuesday"].map((note, index) => (
          <button
            key={note}
            className="button button-secondary button-small"
            aria-pressed={selected === note}
            onClick={() => setSelected(note)}
          >
            {index === 0 ? "Keep local" : "Accept remote"}
          </button>
        ))}
        {selected && <button className="text-link" onClick={() => setSelected("")}>Compare again</button>}
      </div>
    </div>
  );
}
