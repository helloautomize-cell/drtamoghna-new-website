import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/preventive-health-check-ups/");

export default function Page() {
  return <PostPage url="/health-library/preventive-health-check-ups/" />;
}
