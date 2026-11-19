import AnswerPage, { answerMetadata } from "@/components/templates/AnswerPage";

export const metadata = answerMetadata("/answers/asthma-or-copd/");

export default function Page() {
  return <AnswerPage url="/answers/asthma-or-copd/" />;
}
