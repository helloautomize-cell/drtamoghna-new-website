import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/vitamin-d-deficiency/");

export default function Page() {
  return <PostPage url="/health-library/vitamin-d-deficiency/" />;
}
