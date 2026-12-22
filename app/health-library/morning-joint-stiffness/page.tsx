import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/morning-joint-stiffness/");

export default function Page() {
  return <PostPage url="/health-library/morning-joint-stiffness/" />;
}
