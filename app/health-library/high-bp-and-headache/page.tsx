import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/high-bp-and-headache/");

export default function Page() {
  return <PostPage url="/health-library/high-bp-and-headache/" />;
}
