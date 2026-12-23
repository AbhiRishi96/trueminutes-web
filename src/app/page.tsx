import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import { AskDemo } from "@/components/AskDemo";
import { DownloadButton, SecondaryLink } from "@/components/DownloadButton";
import { MeetingChromeDemo } from "@/components/MeetingChromeDemo";
import { PLATFORM_NAMES, PlatformIcon } from "@/components/MeetingVisuals";
import { MemoryDemo } from "@/components/MemoryDemo";
import { ProductDemo } from "@/components/ProductDemo";
import { SyncDemo } from "@/components/SyncDemo";
import { isPreview, LIBRARY_UPDATE, SITE } from "@/lib/site";
import "./home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const quickAnswers = [
  {
    q: "Is TrueMinutes free?",
    a: "Yes. The current Mac app is free to download and you can start without an account. Local models run on your Mac. If you choose a cloud AI provider, its own fees may apply.",
  },
  {
    q: "Does a bot join the meeting?",
    a: "No. TrueMinutes captures audio on your Mac, without appearing on the participant list. Let people know you’re recording and follow the rules for your meeting.",
  },
  {
    q: "Can I use it with transcripts I already have?",
    a: "Yes. Paste text or import TXT, Markdown, SRT, VTT, DOCX, or a PDF with selectable text. Review the preview, then attach it to a meeting or create a new one.",
  },
  {
    q: "Can I keep everything on my Mac?",
    a: "Yes. Once your local models are installed, transcription, summaries, and Ask can work offline. Memory is optional and runs locally. Cloud AI and encrypted sync are separate choices.",
  },
  {
    q: "What do I need to run it?",
    a: `An Apple silicon Mac with ${SITE.macosMin}. The standard local summary model needs 16 GB of RAM and about 9.5 GB of available disk space. Check the download page for current first-launch instructions.`,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-art" aria-hidden>
            <Image src="/brand/ribbon.webp" width={3200} height={1700} alt="" priority />
          </div>
          <a className="memory-link" href="#memory">
            <span aria-hidden>{[5, 11, 17, 9, 13, 6].map((height) => <i style={{ height }} key={height} />)}</span>
            Introducing TrueMinutes Memory <ChevronRight size={14} />
          </a>
          <h1 id="hero-title" className="hero-title">
            Meetings, <em>remembered.</em>
          </h1>
          <p className="hero-description">
            Get AI notes, clear next steps, and answers from past meetings.{" "}
            <br />All on your Mac, without a bot joining the call.
          </p>
          <div className="hero-actions">
            <DownloadButton />
            <SecondaryLink href="/tour">
              <Play size={15} fill="currentColor" /> Take a tour
            </SecondaryLink>
          </div>
          <Link className="hero-meta" href="/download#install-note" title="Requirements and first-launch notes">
            Free <span>·</span> {SITE.macosMin} <span>·</span> Apple silicon
          </Link>
        </div>
        <ProductDemo />
      </section>

      <section className="platforms wrap" aria-label="Meeting platforms">
        <p>{isPreview(LIBRARY_UPDATE) ? "Preview meeting badges" : "Meeting badges"} · Pick an app to try it in the tour.</p>
        <div>
          {PLATFORM_NAMES.map((name) => (
            <Link key={name} href={`/tour?platform=${encodeURIComponent(name)}#identity`} aria-label={`Try the ${name} badge in the tour`}>
              <PlatformIcon name={name} size={34} />
              {name}
            </Link>
          ))}
        </div>
        <Link href="/docs#compatibility">See supported call controls and browser limits <ArrowRight size={13} /></Link>
      </section>

      <div id="workflow" className="wrap">
        <section id="memory" className="story">
          <div className="story-copy">
            <p className="eyebrow">TrueMinutes Memory</p>
            <h2 className="display">See how a decision <em>changed.</em></h2>
            <p className="lede">
              Pricing was supposed to launch on Friday. What changed? Open a moment in Trace History to follow the decision back to the original words.
            </p>
            <p className="story-detail">Turn Memory on for the meetings, imported transcripts, and personal notes you choose. Review suggested connections yourself.</p>
            <Link className="text-link" href="/features#memory">Explore Memory <ArrowRight size={16} /></Link>
          </div>
          <div className="story-stage memory-stage"><MemoryDemo /></div>
        </section>
        <section id="overlays" className="story story-reverse">
          <div className="story-copy">
            <p className="eyebrow">Bot-free recording</p>
            <h2 className="display">Stay in the <em>conversation.</em></h2>
            <p className="lede">
              Join a call and choose Transcribe. A small floating control keeps your mic, timer, and stop button in reach while you listen.
            </p>
            <p className="story-detail">Meeting in person? Start from the menu bar. Always let people know you’re recording.</p>
            <Link className="text-link" href="/docs#first-meeting">Walk through your first recording <ArrowRight size={16} /></Link>
          </div>
          <MeetingChromeDemo />
        </section>
      </div>

      <section id="ask" className="ask-story">
        <div className="wrap">
          <p className="eyebrow">Ask TrueMinutes</p>
          <h2 className="display">Your meetings can <em>answer back.</em></h2>
          <p className="lede">Pick a question. Check the source. Take the answer with you.</p>
          <AskDemo />
          <p className="section-footnote">Prewritten answers from fictional meetings. The app can search one meeting, a project, or your library.</p>
        </div>
      </section>

      <div className="wrap">
        <section id="sync" className="story">
          <div className="story-copy">
            <p className="eyebrow">Privacy & sync</p>
            <h2 className="display">Your Mac is <em>enough.</em></h2>
            <p className="lede">
              Start without an account. Transcribe, summarize, and ask questions locally. If you use another Mac, you can turn on encrypted sync.
            </p>
            <p className="story-detail">Compare storage options in this example. Cloud AI is a separate choice and can send audio or text to a provider.</p>
            <Link className="text-link" href="/privacy">See exactly what leaves your Mac <ArrowRight size={16} /></Link>
          </div>
          <div className="story-stage"><SyncDemo /></div>
        </section>
        <section className="story faq-story">
          <div className="story-copy">
            <p className="eyebrow">FAQ</p>
            <h2 className="display">Before you <em>start.</em></h2>
            <Link className="text-link" href="/faq">All questions <ArrowRight size={16} /></Link>
          </div>
          <div className="faq-home">
            {quickAnswers.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}<span aria-hidden>+</span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="final-cta">
        <Image src="/brand/app-icon.png" alt="" width={78} height={78} />
        <h2 className="display">Bring it to your <em>next meeting.</em></h2>
        <div className="hero-actions">
          <DownloadButton />
          <SecondaryLink href="/features">Explore all features <ArrowRight size={16} /></SecondaryLink>
        </div>
        <Link href="/download#changelog" className="hero-meta">What’s new in v{SITE.version} <ArrowRight size={13} /></Link>
      </section>
    </>
  );
}
