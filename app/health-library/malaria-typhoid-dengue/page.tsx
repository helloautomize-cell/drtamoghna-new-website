import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/malaria-typhoid-dengue/");

export default function Page() {
  return <PostPage url="/health-library/malaria-typhoid-dengue/" />;
}
