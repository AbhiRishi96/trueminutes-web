import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/Section";
import { DownloadButton } from "@/components/DownloadButton";
import { SITE, INSTALL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Price, privacy, compatible Macs, local AI, meeting capture, and first-install questions about TrueMinutes.",
  alternates: { canonical: "/faq/" },
};
const GROUPS = [
  {
    title: "Getting started",
    items: [
      {
        q: "Is TrueMinutes free?",
        a: "Yes. The current Mac release is free to download. Local AI runs on your own hardware. Optional cloud providers may charge you for usage; those costs are separate.",
      },
      {
        q: "Do I need an account?",
        a: "No. Start locally, download the models, and use the app without signing in. If you want a connected calendar or encrypted sync later, set them up separately in Settings.",
      },
      {
        q: "Which Macs can run it?",
        a: `Apple silicon Macs (M1 or later) running ${SITE.macosMin}. The standard local summary model requires 16 GB RAM and about 9.5 GB of free disk space for installation. Model requirements vary. Intel Mac, Windows, and Linux installers are not currently offered.`,
      },
      {
        q: "Why does macOS warn when I first open it?",
        a: INSTALL.description,
      },
      {
        q: "Can I use it offline?",
        a: "Local transcription, summaries, and Ask can work offline once models are downloaded. Downloads, updates, connected online calendars, sync, cloud AI, and sharing to external services need internet access.",
      },
    ],
  },
  {
    title: "Recording meetings",
    items: [
      {
        q: "Will TrueMinutes join as a participant?",
        a: "No. Capture happens on your Mac. TrueMinutes does not add a bot to the participant list. You still need to inform participants and follow recording policies.",
      },
      {
        q: "What about in-person meetings?",
        a: "Choose Record in person from Home or the menu bar. It uses the microphone, so put your Mac where it can hear everyone. Tell people before you start and stop the recording yourself.",
      },
      {
        q: "Which meeting apps does it detect?",
        a: `TrueMinutes looks for joined-call controls in supported layouts of ${SITE.detectedPlatforms.join(", ")}. Detection depends on visible controls, permissions and client version. The Discord badge in the tour is a recording label, not a promise of automatic browser detection.`,
      },
      {
        q: "Does it record every browser tab?",
        a: "Browser audio capture is scoped to the selected browser application and can include other tabs playing audio. It is not exact-tab capture. Native client capture is scoped to the selected meeting application.",
      },
      {
        q: "Will a calendar event start a recording automatically?",
        a: "No. An event from Apple Calendar, Google Calendar, or Outlook can prompt you to record or skip. A recurring rule still waits until you join the call. Browser calls need fresh audio authorization each time.",
      },
      {
        q: "How does microphone recording work?",
        a: "A separate microphone track normally follows verified mute controls. If the controls are unreadable and the meeting audio stays silent, TrueMinutes can turn on the room mic. A verified mute or manually pausing the mic prevents that fallback. Check the mic indicator and any overrides on the recording control.",
      },
    ],
  },
  {
    title: "Notes, AI & privacy",
    items: [
      {
        q: "Are summaries ready the moment the call ends?",
        a: "Processing continues in the background after capture stops. Timing depends on the recording, selected models, and your Mac. The library shows processing status and whether recovery needs attention. Review AI-generated notes for accuracy.",
      },
      {
        q: "What can I ask my meetings?",
        a: "Try “Why did the plan change?” or “Who agreed to follow up?” Choose a meeting, project, folder, date range, or your library. Check the cited passages before acting and export conversations to Markdown or PDF.",
      },
      {
        q: "What’s the difference between Ask and Memory?",
        a: "Ask answers questions using your saved conversations. Memory is an optional local history of decisions, actions, questions, and notes across meetings. Use Trace History to see what changed and review suggested connections. Turn it on in Settings → Integrations.",
      },
      {
        q: "Can I keep a multilingual transcript?",
        a: "Yes. Choose English, Hindi + English, Indian languages or Translate to English in transcription settings. Multilingual modes require an extra model download. Review the original wording and translations before sharing.",
      },
      {
        q: "Can I import transcripts from another app?",
        a: "Yes. Paste text or import TXT, Markdown, SRT, VTT, DOCX, and selectable-text PDF files up to 20 MiB each. Review the preview and attach it to a recording or create a new meeting. Scanned PDFs need to be converted to text first.",
      },
      {
        q: "Can I correct names and speaker labels?",
        a: "Yes. Edit one line or a group of speaker turns and save spellings in your Personal Dictionary. Experimental voice profiles can suggest names locally. Only save a voice profile with the speaker’s permission.",
      },
      {
        q: "Can I keep processing on my Mac?",
        a: "Yes. WhisperKit transcribes locally, and local models handle summaries and Ask. Cloud processing stays optional. If enabled, the selected provider receives audio or text required for the operation.",
      },
      {
        q: "What goes to Google Drive or OneDrive?",
        a: "Optional sync encrypts transcripts, summaries, notes, Ask chats, folders, and rules on your Mac before upload. It can include imported text and references, Memory events, quotes, connections, and reviews. Audio and original import files stay out of sync. Disconnecting stops future transfers but doesn’t erase previous copies.",
      },
      {
        q: "Is the local database encrypted?",
        a: "Not by the application. Local audio and the meeting database rely on your Mac’s protections. Use FileVault and secure account access. Encrypted sync is a separate protection for synced data.",
      },
      {
        q: "How do I share the notes?",
        a: "Copy summaries, Minutes of Meeting, Markdown reports, or transcripts; export meeting PDFs and Ask threads. Notion and Slack exports are available after configuring the destination. Share only what you intend recipients to receive.",
      },
    ],
  },
];
export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Frequently asked <em>questions.</em></>}
        description="What you need, how recording works, and where your data goes."
      />
      <div className="mx-auto max-w-3xl px-5 pb-20">
        {GROUPS.map((group) => (
          <section key={group.title} className="mb-14">
            <h2 className="mb-6 text-xl font-medium tracking-tight">
              {group.title}
            </h2>
            <div className="faq-home">
              {group.items.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
          <Link href="/docs#troubleshooting" className="text-link">
            Setup & troubleshooting <ArrowRight size={15} />
          </Link>
          <DownloadButton />
        </div>
      </div>
    </>
  );
}
