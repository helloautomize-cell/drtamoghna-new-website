import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/asthma-and-copd-guide/");

export default function Page() {
  return <PostPage url="/health-library/asthma-and-copd-guide/" />;
}
