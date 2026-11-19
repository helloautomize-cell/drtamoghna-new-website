import AnswerPage, { answerMetadata } from "@/components/templates/AnswerPage";

export const metadata = answerMetadata("/answers/one-doctor-for-diabetes-bp-heart-thyroid/");

export default function Page() {
  return <AnswerPage url="/answers/one-doctor-for-diabetes-bp-heart-thyroid/" />;
}
