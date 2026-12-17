import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/persistent-fever-tests/");

export default function Page() {
  return <PostPage url="/health-library/persistent-fever-tests/" />;
}
