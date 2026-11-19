import AnswerPage, { answerMetadata } from "@/components/templates/AnswerPage";

export const metadata = answerMetadata("/answers/heart-tests-at-one-clinic/");

export default function Page() {
  return <AnswerPage url="/answers/heart-tests-at-one-clinic/" />;
}
