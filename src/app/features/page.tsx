import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/Section";
import { DownloadButton } from "@/components/DownloadButton";
import { FeatureIndex } from "@/components/FeatureIndex";
import "./features.css";

export const metadata: Metadata = {
  title: "Features",
  description: "Explore TrueMinutes for Mac, from multilingual transcripts and personal notes to series, projects, Ask, Memory, calendar briefings and encrypted sync.",
  alternates: { canonical: "/features/" },
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title={<>From first word to <em>follow-up.</em></>}
        description="Explore what TrueMinutes can do before, during, and after a call. Try each step with a sample meeting."
      />
      <div className="wrap">
        <FeatureIndex />
        <div className="feature-end">
          <div>
            <Link className="text-link" href="/docs#compatibility">Check compatibility <ArrowRight size={15} /></Link>
            <Link className="text-link" href="/privacy">Read about privacy <ArrowRight size={15} /></Link>
          </div>
          <DownloadButton showMeta />
        </div>
      </div>
    </>
  );
}
