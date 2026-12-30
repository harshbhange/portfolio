import PostCard from "@/components/blog/post-card";
import { getMyPosts } from "../actions";
import { redirect } from "next/navigation";
import BlogHeader from "@/components/sections/blog/blog-header";
import PageContainer from "@/components/layout/page-container";

export default async function MyPostsPage() {
  const result = await getMyPosts();

  if (!result.success) {
    redirect("/login");
  }

  return (
    <PageContainer >
      <BlogHeader mainTitle="My Posts" />
      {result.posts.length === 0 ? (
        <BlogHeader subTitle="You haven't created any posts yet." />
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {result.posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}
