import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductTour } from "@/components/ProductTour";
import { PageHero } from "@/components/Section";
import { FEATURES } from "@/lib/features";
import "./tour.css";

export const metadata: Metadata = {
  title: "Product tour",
  description:
    "Try a sample call, correct transcripts, organize a series, check sources in Ask, trace decisions in Memory and explore private AI on Mac.",
  alternates: { canonical: "/tour/" },
};

export default function TourPage() {
  return (
    <div className="tour-page">
      <PageHero
        eyebrow="Interactive product tour"
        title={<>Try a meeting <em>for yourself.</em></>}
        description={`Start with a call or jump to any of ${FEATURES.length} chapters. Try fictional meetings and prewritten answers without signing in or using your mic.`}
      />
      <div className="pb-20">
        <ProductTour />
        <p className="section-footnote px-5">
          Ready to try it on your Mac?{" "}
          <Link href="/download" className="text-link">
            Download TrueMinutes <ArrowRight size={13} />
          </Link>
        </p>
      </div>
    </div>
  );
}
