import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/health-check-up-after-40/");

export default function Page() {
  return <PostPage url="/health-library/health-check-up-after-40/" />;
}
