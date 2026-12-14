import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/goitre-thyroid-nodules/");

export default function Page() {
  return <PostPage url="/health-library/goitre-thyroid-nodules/" />;
}
