import type { Meeting } from "./mock-data";

export const REPORT_FORMATS = ["Summary", "Minutes", "Full report", "Transcript"] as const;
export type ReportFormat = (typeof REPORT_FORMATS)[number];

export function sampleReport(meeting: Meeting, {
  format = "Minutes", note, checked = [], summary = meeting.summary,
}: { format?: ReportFormat; note?: string; checked?: string[]; summary?: string }) {
  const sections = [];
  if (format !== "Transcript") sections.push({ title: "Summary", text: summary });
  if (format === "Minutes" || format === "Full report") {
    sections.push(
      { title: "Decision", text: meeting.decision },
      {
        title: "Action items",
        text: meeting.tasks.map(({ text, source }) =>
          `- [${checked.includes(text) ? "x" : " "}] ${source.speaker}: ${text} (${source.time})`
        ).join("\n"),
      },
    );
  }
  if (format === "Transcript" || format === "Full report") {
    sections.push({
      title: "Transcript",
      text: meeting.transcript.map(({ speaker, time, text }) => `${time} · ${speaker}: ${text}`).join("\n\n"),
    });
  }
  if (note) sections.push({ title: "Your notes", text: note });
  const markdown = [
    `# ${meeting.title} — TrueMinutes example`,
    ...sections.map(({ title, text }) => `## ${title}\n${text}`),
    "Fictional meeting for the TrueMinutes website demo.",
  ].join("\n\n");
  return { sections, href: `data:text/markdown;charset=utf-8,${encodeURIComponent(markdown)}` };
}
