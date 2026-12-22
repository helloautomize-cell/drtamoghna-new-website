import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/chronic-cough-causes/");

export default function Page() {
  return <PostPage url="/health-library/chronic-cough-causes/" />;
}
