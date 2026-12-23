import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const width = 1200;
const height = 630;

// next/og needs the TrueType versions of the two next/font faces.
async function font(path) {
  const response = await fetch(`https://fonts.gstatic.com/s/${path}`);
  if (!response.ok) throw new Error(`Font download failed: ${response.status} ${path}`);
  return response.arrayBuffer();
}

const [geist, instrument, icon, ribbon] = await Promise.all([
  font("geist/v5/gyBhhwUxId8gMGYQMKR3pzfaWI_RruM4nQ.ttf"),
  font("instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zATiw.ttf"),
  readFile("public/brand/app-icon.png"),
  sharp("public/brand/ribbon.webp")
    .resize(width, height, { fit: "fill" })
    .extract({ left: 0, top: 0, width, height: 505 })
    .png().toBuffer(),
]);

const response = new ImageResponse(
  h(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 112,
        color: "#fafafd",
        fontFamily: "Geist",
        fontWeight: 500,
      },
    },
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 30 } },
      h("img", {
        src: `data:image/png;base64,${icon.toString("base64")}`,
        width: 68,
        height: 68,
        style: { borderRadius: 16 },
      }),
      h("span", { style: { fontSize: 38, letterSpacing: -1.8 } }, "TrueMinutes"),
    ),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 18, lineHeight: 1.1 } },
      h("span", { style: { fontSize: 98, letterSpacing: -6 } }, "Meetings,"),
      h("span", {
        style: {
          fontFamily: "Instrument Serif",
          fontStyle: "italic",
          fontWeight: 400,
          fontSize: 114,
          letterSpacing: -3.8,
          paddingRight: 12,
          backgroundImage: "linear-gradient(105deg, #9ac7ff, #baa8ff, #e0b3fe, #ffb7ca)",
          backgroundClip: "text",
          color: "transparent",
        },
      }, "remembered."),
    ),
    h(
      "div",
      { style: { fontSize: 27, color: "#c7c7d4", marginTop: 16, letterSpacing: -0.6 } },
      "Private AI meeting notes for Mac. No bot joins your call.",
    ),
  ),
  {
    width,
    height,
    fonts: [
      { name: "Geist", data: geist, weight: 500, style: "normal" },
      { name: "Instrument Serif", data: instrument, weight: 400, style: "italic" },
    ],
  },
);

await sharp({ create: { width, height, channels: 3, background: "#07080d" } })
  .composite([
    { input: ribbon, top: 125, left: 0, blend: "screen" },
    { input: Buffer.from(await response.arrayBuffer()) },
  ])
  .png()
  .toFile("public/brand/social-card.png");
console.log("Generated 1200 × 630 social card with the official app icon.");
