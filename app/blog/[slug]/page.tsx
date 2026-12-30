import BlogContent from "@/components/blog/blog-content";
import { getPostBySlug } from "../actions";
import { notFound, redirect } from "next/navigation";
import type { Value } from "platejs";
import PageContainer from "@/components/layout/page-container";
import Image from "next/image";
type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  const result = await getPostBySlug(slug);

  if (!result.success || !result.post) {
    if (result.message?.includes("log in")) {
      redirect("/login");
    }

    notFound();
  }

  const post = result.post;

  let content: Value = [];

  try {
    content = JSON.parse(post.content) as Value;
  } catch {
    notFound();
  }

  return (
    <PageContainer className="bg-white">
      <article>
        <header className="mb-10 space-y-5">
          {post.coverImage && (
            <Image
              src={post.coverImage}
              alt={post.title}
              className="h-72 w-full rounded-2xl object-cover"
            />
          )}

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {post.title}
          </h1>

          <p className="text-muted-foreground text-lg">{post.description}</p>

          <div className="text-muted-foreground text-sm">
            By {post.author.name} ·{" "}
            {new Date(post.createdAt).toLocaleDateString()}
          </div>
        </header>

        <div className="prose dark:prose-invert max-w-none">
          <BlogContent content={content} />
        </div>
      </article>
    </PageContainer>
  );
}
