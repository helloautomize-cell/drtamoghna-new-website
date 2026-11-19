import AnswerPage, { answerMetadata } from "@/components/templates/AnswerPage";

export const metadata = answerMetadata("/answers/palpitations-ecg-or-holter/");

export default function Page() {
  return <AnswerPage url="/answers/palpitations-ecg-or-holter/" />;
}
