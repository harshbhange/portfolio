import Link from "next/link";
import { redirect } from "next/navigation";

import { getPosts } from "./actions";
import BlogHeader from "@/components/sections/blog/blog-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageContainer from "@/components/layout/page-container";

export default async function BlogPage() {
  const result = await getPosts();

  return (
    <PageContainer>
      <BlogHeader
        description="Thoughts, tutorials, experiences and things I'm learning throughout my
        journey as a developer."
        mainTitle="Blog & Articles."
        subTitle="My Thoughts"
      />

      <section className="grid gap-6 sm:grid-cols-2">
        {result.posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="group">
            <Card className="group-hover:border-primary/50 h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="h-48 w-full rounded-t-xl object-cover"
                />
              )}

              <CardHeader>
                <div className="mb-2">
                  <Badge variant="secondary">Article</Badge>
                </div>

                <CardTitle className="group-hover:text-primary transition-colors">
                  {post.title}
                </CardTitle>

                <CardDescription>{post.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground text-xs">
                  By {post.author.name} ·{" "}
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>

      {result.posts.length === 0 && (
        <p className="text-muted-foreground py-16 text-center">
          No published articles yet.
        </p>
      )}
    </PageContainer>
  );
}
