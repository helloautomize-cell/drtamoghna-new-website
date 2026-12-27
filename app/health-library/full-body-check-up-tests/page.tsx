import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/full-body-check-up-tests/");

export default function Page() {
  return <PostPage url="/health-library/full-body-check-up-tests/" />;
}
