import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/copd-in-non-smokers/");

export default function Page() {
  return <PostPage url="/health-library/copd-in-non-smokers/" />;
}
