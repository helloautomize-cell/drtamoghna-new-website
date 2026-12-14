import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/reverse-fatty-liver/");

export default function Page() {
  return <PostPage url="/health-library/reverse-fatty-liver/" />;
}
