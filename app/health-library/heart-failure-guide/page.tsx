import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/heart-failure-guide/");

export default function Page() {
  return <PostPage url="/health-library/heart-failure-guide/" />;
}
