import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/vitamin-b12-deficiency/");

export default function Page() {
  return <PostPage url="/health-library/vitamin-b12-deficiency/" />;
}
