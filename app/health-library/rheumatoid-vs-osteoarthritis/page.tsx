import PostPage, { postMetadata } from "@/components/templates/PostPage";

export const metadata = postMetadata("/health-library/rheumatoid-vs-osteoarthritis/");

export default function Page() {
  return <PostPage url="/health-library/rheumatoid-vs-osteoarthritis/" />;
}
