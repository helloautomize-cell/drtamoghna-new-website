import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/anaemia-in-adults/");

export default function Page() {
  return <PostPage url="/health-library/anaemia-in-adults/" />;
}
