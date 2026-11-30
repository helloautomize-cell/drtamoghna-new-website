import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, User } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Badge from "@/components/Badge";
import RouteLink from "@/components/RouteLink";
import Faqs from "@/components/content/Faqs";
import RichHtml from "@/components/content/RichHtml";
import { CtaBand, PostNotice, ReviewerBox, Sources, sectionId } from "@/components/content/PageParts";
import { accent, getPage, mdToHtml, pageH1 } from "@/lib/content";
import {
  ANSWERS_HUB,
  answerPreamble,
  getAnswer,
  mainPageLabel,
  relatedAnswers,
} from "@/lib/answers";
import { answerGraph } from "@/lib/page-schema";
import { pageMeta, SITE_BASE } from "@/lib/metadata";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";
import type { BadgeSlug } from "@/lib/service-badges";

export function answerMetadata(url: string): Metadata {
  const page = getPage(url);
  const fm = page.frontmatter;
  const a = getAnswer(url);
  const meta = pageMeta({
    title: fm.title,
    description: fm.description,
    url,
    publishedTime: fm.datePublished,
    modifiedTime: fm.dateModified || fm.datePublished,
  });
  if (a.canonical) {
    // Same entity as an existing page: that page stays the one Google ranks.
    meta.alternates = { canonical: `${SITE_BASE}${a.canonical}` };
  }
  return meta;
}

const inline = (md: string) => mdToHtml(md);

export default function AnswerPage({ url }: { url: string }) {
  const page = getPage(url);
  const fm = page.frontmatter;
  const fx = fm as Record<string, unknown>;
  const heroBadge = typeof fx.heroBadge === "string" ? (fx.heroBadge as BadgeSlug) : undefined;
  const a = getAnswer(url);
  const h1 = pageH1(page);
  const pre = answerPreamble(url);
  const crumbs = [
    { label: "Patient answers", href: ANSWERS_HUB },
    { label: a.question, href: url },
  ];
  const faqs =
    page.sections.find((s) => s.kind === "faqs" && /frequently asked/i.test(s.heading))?.faqs || [];
  const sources = page.sections.find((s) => s.kind === "sources")?.sources || [];
  const related = relatedAnswers(a);
  const graph = answerGraph({
    page,
    crumbs: crumbs.map((c) => ({ name: c.label, href: c.href })),
    faqs,
    mainPage: a.mainPage,
    directAnswer: a.directAnswer,
    sources,
  });
  const d = siteConfig.doctor;

  return (
    <>
      <JsonLd data={graph} />

      <article className="post answer">
        <Breadcrumbs items={crumbs} jsonLd={false} />
        <header className="post-head">
          <span className="chip">Patient answer</span>
          <h1 dangerouslySetInnerHTML={{ __html: accent(h1) }} />
          <p className="byline">
            Prepared by the {siteConfig.name} team. Medically reviewed and approved by{" "}
            <RouteLink href="/dr-tamoghna-das/">
              {d.name}, {d.qualifications}
            </RouteLink>
            {fm.lastReviewed ? (
              <span className="nbw">
                {" "}(last reviewed{" "}
                <time dateTime={fm.lastReviewed}>{formatDate(fm.lastReviewed)}</time>)
              </span>
            ) : null}
            {fm.datePublished ? (
              <>
                {" "}· Published{" "}
                <time dateTime={fm.datePublished}>{formatDate(fm.datePublished)}</time>
                {" "}· Updated{" "}
                <time dateTime={fm.dateModified || fm.datePublished}>
                  {formatDate(fm.dateModified || fm.datePublished)}
                </time>
              </>
            ) : null}
            {fm.readingTime ? (
              <span className="nbw">{" "}· {fm.readingTime} min read</span>
            ) : null}
          </p>
        </header>

        {heroBadge ? (
          <figure
            className="post-hero-badge"
            style={{ display: "flex", justifyContent: "center", margin: "8px 0 24px" }}
          >
            <Badge slug={heroBadge} size="lg" eager />
          </figure>
        ) : null}

        {pre.whoFor ? (
          <div className="answer-who">
            <User size={20} strokeWidth={2} aria-hidden />
            <p>
              <b>Who this page is for:</b>{" "}
              <span dangerouslySetInnerHTML={{ __html: inline(pre.whoFor).replace(/^<p>|<\/p>\s*$/g, "") }} />
            </p>
          </div>
        ) : null}

        {pre.quick ? (
          <div className="glance inbrief answer-quick-box">
            <h2 className="glance-h">
              <CheckCircle2 size={20} strokeWidth={2} aria-hidden /> Quick answer
            </h2>
            <div className="answer-quick" dangerouslySetInnerHTML={{ __html: inline(pre.quick) }} />
          </div>
        ) : null}

        <RouteLink className="answer-main" href={a.mainPage}>
          <span className="answer-main-k">Main page on this topic</span>
          <span className="answer-main-t">{mainPageLabel(a.mainPage)}</span>
          <ArrowRight size={20} strokeWidth={2} aria-hidden />
        </RouteLink>

        {pre.lead ? <div className="answer-lead" dangerouslySetInnerHTML={{ __html: inline(pre.lead) }} /> : null}

        <div className="post-body">
          {page.sections.map((s, i) => {
            const id = sectionId(s.heading);
            if (s.kind === "sources") {
              return (
                <section className="psec" key={i} aria-label="Sources">
                  <Sources items={s.sources || []} />
                </section>
              );
            }
            return (
              <section className="psec" key={i} aria-labelledby={id}>
                <h2 id={id}>{s.heading}</h2>
                {s.kind === "faqs" && /frequently asked/i.test(s.heading) ? (
                  <Faqs faqs={s.faqs || []} />
                ) : s.kind === "faqs" ? (
                  // A numbered list of bold lines, not an FAQ: render as prose.
                  <RichHtml html={mdToHtml(s.raw)} tokens={[]} />
                ) : (
                  <RichHtml html={s.html} tokens={page.tokens} />
                )}
              </section>
            );
          })}
        </div>

        {related.length ? (
          <section className="psec" aria-labelledby="rel-answers">
            <h2 id="rel-answers">Related answers</h2>
            <div className="post-links">
              {related.map((r) => (
                <RouteLink className="post-link" key={r.url} href={r.url}>
                  <span>{r.question}</span>
                </RouteLink>
              ))}
            </div>
          </section>
        ) : null}

        {a.relatedLinks.length ? (
          <section className="psec" aria-labelledby="rel-pages">
            <h2 id="rel-pages">Related pages</h2>
            <div className="post-links">
              {a.relatedLinks.map((l) => (
                <RouteLink className="post-link" key={l.href} href={l.href}>
                  <span>{l.name}</span>
                </RouteLink>
              ))}
            </div>
          </section>
        ) : null}

        <ReviewerBox lastReviewed={fm.lastReviewed} />
        <PostNotice />
        <p className="answer-hub-link">
          <RouteLink href={ANSWERS_HUB}>All patient answers</RouteLink>
        </p>
      </article>

      <CtaBand url={url} />
    </>
  );
}
