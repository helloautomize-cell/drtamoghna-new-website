import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/pregnancy-planning-diabetes/");

export default function Page() {
  return <PostPage url="/health-library/pregnancy-planning-diabetes/" />;
}
