import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/fatty-liver-diet/");

export default function Page() {
  return <PostPage url="/health-library/fatty-liver-diet/" />;
}
