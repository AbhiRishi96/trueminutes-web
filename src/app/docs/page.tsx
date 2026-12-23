import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/Section";
import { isPreview, LIBRARY_UPDATE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Getting started",
  description:
    "Install TrueMinutes, prepare local models, understand permissions, and capture your first meeting on Mac.",
  alternates: { canonical: "/docs/" },
};
const SECTIONS = [
  {
    id: "install",
    title: "1. Install TrueMinutes",
    body: (
      <>
        <p>
          You need an Apple silicon Mac running {SITE.macosMin}. The standard
          local summary model requires 16 GB RAM and about 9.5 GB of available
          disk space for installation. Other models have different requirements.
        </p>
        <ol>
          <li>
            <Link href="/download">Download the official DMG</Link>, open it,
            and drag TrueMinutes into Applications.
          </li>
          <li>
            Open TrueMinutes from Applications. Review the release-specific{" "}
            <Link href="/download#install-note">first-launch instructions</Link>{" "}
            if macOS blocks it.
          </li>
          <li>
            Start locally without an account, or sign in with Google or
            Microsoft if you want sync. Follow setup to prepare local models.
            Initial model downloads need internet and can take time depending on
            your connection.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "permissions",
    title: "2. Understand the permissions",
    body: (
      <>
        <p>
          Grant each permission from guided setup or Settings when you’re ready
          to use the related feature.
        </p>
        <ul>
          <li>
            <strong>Accessibility:</strong> reads visible call controls so
            TrueMinutes can distinguish a joined meeting from an open page.
          </li>
          <li>
            <strong>Screen & system audio recording:</strong> enables
            application audio capture through macOS. Permission names vary by
            macOS version. TrueMinutes records audio, not a video of your
            screen.
          </li>
          <li>
            <strong>Microphone:</strong> enables your local voice track. By
            default it follows verified mute controls. If they can’t be read
            and meeting audio stays silent, room mic capture can start. Pause
            the mic on the recording control to prevent this fallback.
          </li>
          <li>
            <strong>Calendar (optional):</strong> connect Apple Calendar,
            Google Calendar, or Outlook to see upcoming meetings and join
            links. You can use a different account from the one you use for sync.
          </li>
        </ul>
        <p>
          Browser audio permission applies to the selected browser application
          and can include other tabs. Close or mute unrelated audio before
          recording.
        </p>
      </>
    ),
  },
  {
    id: "first-meeting",
    title: "3. Capture your first meeting",
    body: (
      <ol>
        <li>
          Let participants know you are recording and follow your organization’s
          policy.
        </li>
        <li>
          Join the call and wait for TrueMinutes to recognize its controls.
          If the prompt disappears, open the menu bar with ⇧⌘K.
        </li>
        <li>
          Choose Transcribe on the join island, or open the menu for series
          rules or Skip. For browser calls, review and authorize the application
          audio scope for that session.
        </li>
        <li>
          Use the floating recording control to see audio levels and check
          whether your microphone is included. Drag it to another display if needed.
        </li>
        <li>
          Leave the meeting or choose Stop. Transcription and summary generation
          continue in the background; check the meeting’s status in the library.
        </li>
        <li>
          Open the ready meeting. Check the summary, decisions, and owners
          against the transcript, then copy or export what you need.
          For an in-person meeting, start from Home or the menu bar and stop
          recording yourself when the conversation ends.
        </li>
      </ol>
    ),
  },
  {
    id: "transcripts",
    title: "Transcripts & imports",
    body: (
      <>
        <p>
          Correct a speaker label for one line or a group, and check which
          lines will change before a merge. Save a spelling in your Personal
          Dictionary to reuse it. Only save an experimental local voice profile
          with the speaker’s permission. <Link href="/tour#corrections">Try a correction.</Link>
        </p>
        <p>
          To bring in an existing transcript, paste text or choose a TXT,
          Markdown, SRT, VTT, DOCX, or PDF file up to 20 MiB. PDFs need
          selectable text. Check the preview and warnings, then choose a
          recording or create a meeting with the right title and date.
        </p>
        <p>
          Subtitle cues retain their own times. You can remove an import without
          changing the recording. <Link href="/tour#imports">Try a sample import.</Link>
        </p>
      </>
    ),
  },
  {
    id: "organize",
    title: "Organize recordings",
    body: (
      <>
        <p>
          Search with ⌘F, keep a manual folder or let a smart folder collect
          matching calls. Check the library for transcription or summary errors.
        </p>
        <p>
          {isPreview(LIBRARY_UPDATE) && <strong>Preview, not in v{SITE.version}: </strong>}
          Group by date, project or series. In Unassigned, open Organize meeting
          to choose a destination. Leave Apply to the whole series on for past
          and future meetings, or turn it off to move just one recording.{" "}
          <Link href="/tour#series">Try organizing a series.</Link>
        </p>
      </>
    ),
  },
  {
    id: "memory",
    title: "Ask & Memory",
    body: (
      <>
        <p>
          Open Ask TrueMinutes, choose your meetings, and ask a specific
          question such as “Who agreed to send the walkthrough?” Open a
          citation to check the source. You don’t need Memory enabled to use Ask.
        </p>
        <ol>
          <li>For a connected history, open Settings → Integrations → TrueMinutes Memory (Context Graph). It’s off by default.</li>
          <li>Choose existing and future meetings or future meetings only. Select recorded transcripts, imported transcripts, and personal notes separately.</li>
          <li>Open Trace History from a decision, task, question, or note. Check suggested connections before accepting them.</li>
          <li>Use Home for follow-ups or open a calendar briefing before your next call.</li>
        </ol>
        <p>
          You can pause, rebuild, or delete Memory without deleting your
          meetings. <Link href="/privacy#memory">Learn what syncs between Macs.</Link>
        </p>
      </>
    ),
  },
  {
    id: "compatibility",
    title: "Meeting app compatibility",
    body: (
      <>
        <p>
          The Mac app includes detection for {SITE.detectedPlatforms.join(", ")}, using
          recognized browser, PWA, and native client call controls. Support
          depends on the exact app version, visible controls, and macOS
          permissions.
        </p>
        <p>
          A provider name is not a guarantee that every client or layout has
          been validated. If TrueMinutes cannot verify a joined call, it does
          not guess and start recording. Calendar events and open meeting URLs
          alone are insufficient. The <Link href="/tour#identity">platform badges in the tour</Link>{" "}
          include Discord for labeling recordings. A badge doesn’t mean the app
          can detect that call in every browser.
        </p>
        <p>
          Browser capture applies to the selected browser, not a single tab.
          Mute or close other tabs playing audio. The current installer is for
          Apple silicon Macs only.
        </p>
      </>
    ),
  },
  {
    id: "local-ai",
    title: "Local models & optional connections",
    body: (
      <>
        <p>
          WhisperKit transcribes on-device. On supported Macs you can add
          Parakeet v3 for an English accuracy pass after recording. Let model
          downloads complete, then check transcription and summary model
          readiness in Settings before your first meeting.
        </p>
        <p>
          Once your local models are installed, local processing can work
          offline. Connecting online calendars, syncing, using cloud AI, and
          sending exports to other services require internet access.
        </p>
        <p>
          Cloud transcription, cloud summaries, and encrypted sync are
          separate choices. For sync, choose Google Drive or OneDrive and
          use the same account on the next Mac. You can save a recovery key
          as a backup. Sync excludes audio.
          Resolve pending changes before switching providers. See{" "}
          <Link href="/privacy">the privacy guide</Link> before connecting.
        </p>
      </>
    ),
  },
  {
    id: "troubleshooting",
    title: "If something needs attention",
    body: (
      <ul>
        <li>
          <strong>No recording prompt:</strong> check Accessibility and system
          audio permissions, confirm you are inside the joined call, and ensure
          its controls are visible. An unsupported layout will not start
          capture.
        </li>
        <li>
          <strong>Your voice is missing:</strong> check Microphone permission
          and the meeting’s mute state. Verify the selected input and the
          recording control’s mic indicator. If Meet’s mute state is unreadable,
          check whether Use room mic is appropriate for the room.
        </li>
        <li>
          <strong>Models aren’t ready:</strong> check download progress,
          available disk space, and your selected model in Settings.
        </li>
        <li>
          <strong>Notes are still processing:</strong> check the meeting status.
          Transcription and summaries finish after capture stops. If recovery
          fails and Retry is offered, use it while saved audio is available.
        </li>
        <li>
          <strong>Sync needs attention:</strong> review your connection in
          Settings and reconnect if requested. Some organizations restrict
          OneDrive access. Keep your local library; do not delete it to
          troubleshoot a connection.
        </li>
      </ul>
    ),
  },
  {
    id: "updates",
    title: "Updates & release information",
    body: (
      <>
        <p>
          Use the in-app updater or the{" "}
          <a href={SITE.releases} target="_blank" rel="noopener noreferrer">
            official latest release
          </a>
          .{" "}
          <a
            href={`${SITE.releasesRepo}/releases`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Release notes
          </a>{" "}
          describe changes and known install requirements.
        </p>
        <p>
          When reporting a problem through a contact listed in the official
          release information, include the app version, macOS version, meeting
          client, and steps to reproduce. Do not post recordings, transcripts,
          credentials, or private diagnostic logs.
        </p>
      </>
    ),
  },
];
export default function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="GETTING STARTED"
        title={<>Your first meeting, <em>step by step.</em></>}
        description="Install the app, prepare your local models, and understand what each permission does."
      />
      <div className="mx-auto grid max-w-5xl gap-10 px-5 pb-20 lg:grid-cols-[210px_1fr]">
        <nav aria-label="On this page">
          <div className="docs-contents lg:sticky lg:top-24">
            <p className="eyebrow mb-4">ON THIS PAGE</p>
            <ul className="flex flex-col gap-3 text-xs text-muted">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-text">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div>
          {SECTIONS.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`docs-article scroll-mt-24 pb-10 ${i > 0 ? "border-t border-border pt-10" : ""}`}
            >
              <h2 className="text-xl font-medium tracking-tight">{s.title}</h2>
              <div className="mt-5 text-sm leading-7 text-muted">{s.body}</div>
            </article>
          ))}
          <Link href="/download" className="text-link">
            Get TrueMinutes for Mac <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </>
  );
}
