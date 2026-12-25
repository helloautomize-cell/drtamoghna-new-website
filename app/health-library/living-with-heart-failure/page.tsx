import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/living-with-heart-failure/");

export default function Page() {
  return <PostPage url="/health-library/living-with-heart-failure/" />;
}
