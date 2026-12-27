import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/prepare-for-blood-test/");

export default function Page() {
  return <PostPage url="/health-library/prepare-for-blood-test/" />;
}
