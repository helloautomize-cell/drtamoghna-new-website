import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/normal-haemoglobin-level/");

export default function Page() {
  return <PostPage url="/health-library/normal-haemoglobin-level/" />;
}
