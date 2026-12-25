import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/migraine-and-headache-guide/");

export default function Page() {
  return <PostPage url="/health-library/migraine-and-headache-guide/" />;
}
