import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/hypothyroidism-weight-gain/");

export default function Page() {
  return <PostPage url="/health-library/hypothyroidism-weight-gain/" />;
}
