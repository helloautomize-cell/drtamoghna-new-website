import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/uti-in-adults/");

export default function Page() {
  return <PostPage url="/health-library/uti-in-adults/" />;
}
