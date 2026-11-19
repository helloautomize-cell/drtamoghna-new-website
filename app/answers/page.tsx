import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import RouteLink from "@/components/RouteLink";
import { CtaBand, ReviewerBox } from "@/components/content/PageParts";
import { accent, getPage, mdToHtml, pageH1 } from "@/lib/content";
import { ANSWER_TOPICS, ANSWERS_HUB, allAnswers } from "@/lib/answers";
import { answersHubGraph } from "@/lib/page-schema";
import { pageMeta } from "@/lib/metadata";

const page = getPage(ANSWERS_HUB);

export const metadata: Metadata = pageMeta({
  title: page.frontmatter.title,
  description: page.frontmatter.description,
  url: ANSWERS_HUB,
});

export default function AnswersHub() {
  const answers = allAnswers();
  const crumbs = [{ label: "Patient answers", href: ANSWERS_HUB }];
  const graph = answersHubGraph(
    answers.map((a) => ({ url: a.url, name: a.question })),
    crumbs.map((c) => ({ name: c.label, href: c.href })),
    page.frontmatter.description || "",
  );
  const intro = mdToHtml(page.preambleRest);
  return (
    <>
      <JsonLd data={graph} />
      <article className="post answer-hub">
        <Breadcrumbs items={crumbs} jsonLd={false} />
        <header className="post-head">
          <h1 dangerouslySetInnerHTML={{ __html: accent(pageH1(page)) }} />
        </header>
        <div className="answer-lead" dangerouslySetInnerHTML={{ __html: intro }} />
        {ANSWER_TOPICS.map((t) => {
          const list = answers.filter((a) => a.topic === t.key);
          if (!list.length) return null;
          const id = `topic-${t.key}`;
          return (
            <section className="psec" key={t.key} aria-labelledby={id}>
              <h2 id={id}>{t.label}</h2>
              <div className="post-links">
                {list.map((a) => (
                  <RouteLink className="post-link" key={a.url} href={a.url}>
                    <span>{a.question}</span>
                  </RouteLink>
                ))}
              </div>
            </section>
          );
        })}
        <ReviewerBox lastReviewed={page.frontmatter.lastReviewed} />
      </article>
      <CtaBand url={ANSWERS_HUB} />
    </>
  );
}
