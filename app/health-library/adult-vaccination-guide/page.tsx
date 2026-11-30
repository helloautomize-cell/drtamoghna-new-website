import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/adult-vaccination-guide/");

export default function Page() {
  return <PostPage url="/health-library/adult-vaccination-guide/" />;
}
