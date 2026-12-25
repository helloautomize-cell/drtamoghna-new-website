import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/migraine-vs-tension-headache/");

export default function Page() {
  return <PostPage url="/health-library/migraine-vs-tension-headache/" />;
}
