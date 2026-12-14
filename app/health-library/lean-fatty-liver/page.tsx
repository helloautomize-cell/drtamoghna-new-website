import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/lean-fatty-liver/");

export default function Page() {
  return <PostPage url="/health-library/lean-fatty-liver/" />;
}
