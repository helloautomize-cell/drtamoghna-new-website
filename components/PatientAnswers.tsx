import RouteLink from "@/components/RouteLink";
import { ANSWERS_HUB, answersFor } from "@/lib/answers";

/**
 * "Patient answers" link block for an existing page: points to the answer
 * pages that support it. Adds links only; the page's own copy is untouched.
 */
export default function PatientAnswers({ url, max = 4 }: { url: string; max?: number }) {
  const list = answersFor(url, max);
  if (!list.length) return null;
  return (
    <section className="psec patient-answers" aria-labelledby="patient-answers">
      <h2 id="patient-answers">Patient answers</h2>
      <p className="pa-intro">
        Short, doctor-reviewed answers to the questions patients ask most about this topic.
      </p>
      <div className="post-links">
        {list.map((a) => (
          <RouteLink className="post-link" key={a.url} href={a.url}>
            <span>{a.question}</span>
          </RouteLink>
        ))}
      </div>
      <p className="pa-all">
        <RouteLink href={ANSWERS_HUB}>See all patient answers</RouteLink>
      </p>
    </section>
  );
}
