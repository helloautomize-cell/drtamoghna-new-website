import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/kidney-function-tests/");

export default function Page() {
  return <PostPage url="/health-library/kidney-function-tests/" />;
}
