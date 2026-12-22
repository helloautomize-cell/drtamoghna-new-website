import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/spirometry-test/");

export default function Page() {
  return <PostPage url="/health-library/spirometry-test/" />;
}
