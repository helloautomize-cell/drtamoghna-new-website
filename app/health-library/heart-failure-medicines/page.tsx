import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/heart-failure-medicines/");

export default function Page() {
  return <PostPage url="/health-library/heart-failure-medicines/" />;
}
