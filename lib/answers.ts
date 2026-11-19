/**
 * answers.ts · Patient answer pages (/answers/). Each answer is a
 * question-led page that supports one existing main page. Main pages get a
 * "Patient answers" link block back, so the pair reinforce each other.
 */
import {
  allContentUrls,
  contentFile,
  getPage,
  pageH1,
  readContentFile,
} from "./content";

export const ANSWERS_HUB = "/answers/";

export const ANSWER_TOPICS: { key: string; label: string }[] = [
  { key: "doctor", label: "Choosing a doctor and the clinic" },
  { key: "diabetes", label: "Diabetes and blood sugar" },
  { key: "weight", label: "Weight and obesity" },
  { key: "heart", label: "Blood pressure and heart" },
  { key: "other", label: "Thyroid, breathing and sleep" },
  { key: "general", label: "Liver, fever, anaemia and check-ups" },
];

export interface Answer {
  url: string;
  /** Question-led title (also used as link text). */
  question: string;
  h1: string;
  description: string;
  topic: string;
  no: number;
  mainPage: string;
  canonical?: string;
  relatedLinks: { name: string; href: string }[];
  directAnswer: string;
}

function toAnswer(url: string): Answer {
  const p = getPage(url);
  const fm = p.frontmatter as Record<string, unknown>;
  return {
    url,
    question: p.frontmatter.title,
    h1: pageH1(p).replace(/\*/g, ""),
    description: p.frontmatter.description || "",
    topic: String(fm.topic || "general"),
    no: Number(fm.answerNo || 0),
    mainPage: String(fm.mainPage || "/"),
    canonical: typeof fm.canonical === "string" ? fm.canonical : undefined,
    relatedLinks: Array.isArray(fm.relatedLinks)
      ? (fm.relatedLinks as { name: string; href: string }[])
      : [],
    directAnswer: String(fm.directAnswer || ""),
  };
}

export function allAnswers(): Answer[] {
  return allContentUrls()
    .filter((u) => u.startsWith(ANSWERS_HUB) && u !== ANSWERS_HUB)
    .map(toAnswer)
    .sort((a, b) => a.no - b.no);
}

export function getAnswer(url: string): Answer {
  return toAnswer(url);
}

/**
 * Answers to show on an existing page: those that name it as their main
 * page first, then those that link to it. Answers whose canonical points
 * elsewhere are left out, so link equity goes to indexable pages only.
 */
export function answersFor(url: string, max = 4): Answer[] {
  const list = allAnswers().filter((a) => !a.canonical);
  const primary = list.filter((a) => a.mainPage === url);
  const secondary = list.filter(
    (a) => a.mainPage !== url && a.relatedLinks.some((l) => l.href === url),
  );
  return [...primary, ...secondary].slice(0, max);
}

/** Other answers for the "Related answers" block on an answer page. */
export function relatedAnswers(a: Answer, max = 4): Answer[] {
  const list = allAnswers().filter((x) => x.url !== a.url && !x.canonical);
  const hrefs = new Set(a.relatedLinks.map((l) => l.href));
  const linked = list.filter((x) => hrefs.has(x.url) || hrefs.has(x.mainPage));
  const sameTopic = list.filter((x) => x.topic === a.topic && !linked.includes(x));
  return [...linked, ...sameTopic].slice(0, max);
}

/** Preamble blocks: who the page is for, the quick answer, then the lead. */
export function answerPreamble(url: string): {
  whoFor: string;
  quick: string;
  lead: string;
} {
  const file = contentFile(url);
  if (!file) return { whoFor: "", quick: "", lead: "" };
  const raw = readContentFile(file);
  const yaml = raw.match(/```yaml\n[\s\S]*?```/);
  const body = yaml ? raw.slice(yaml.index! + yaml[0].length) : raw;
  const pre = body.split(/^###\s/m)[0].trim();
  const blocks = pre.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  let whoFor = "";
  let quick = "";
  const rest: string[] = [];
  for (const b of blocks) {
    if (/^\*\*Who this page is for:\*\*/.test(b)) {
      whoFor = b.replace(/^\*\*Who this page is for:\*\*\s*/, "");
    } else if (/^\*\*Quick answer\*\*/.test(b)) {
      quick = b.replace(/^\*\*Quick answer\*\*\s*/, "");
    } else rest.push(b);
  }
  return { whoFor, quick, lead: rest.join("\n\n") };
}

/** Short label for the existing page an answer supports. */
export function mainPageLabel(url: string): string {
  if (url === "/") return "Medcare, Bongaigaon (home)";
  try {
    return pageH1(getPage(url)).replace(/\*/g, "");
  } catch {
    return url;
  }
}
