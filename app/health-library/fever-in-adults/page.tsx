import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/fever-in-adults/");

export default function Page() {
  return <PostPage url="/health-library/fever-in-adults/" />;
}
