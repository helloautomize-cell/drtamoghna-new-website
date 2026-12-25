import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/ejection-fraction-normal/");

export default function Page() {
  return <PostPage url="/health-library/ejection-fraction-normal/" />;
}
