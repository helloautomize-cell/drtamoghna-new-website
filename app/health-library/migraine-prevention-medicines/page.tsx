import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/migraine-prevention-medicines/");

export default function Page() {
  return <PostPage url="/health-library/migraine-prevention-medicines/" />;
}
