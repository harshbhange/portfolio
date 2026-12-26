
import BlogCard from "@/components/blog/blog-card";

type BlogPost = {
    title: string;
    description: string;
    category: string;
    date: string;
    readTime: string;
    slug: string;
};

type LatestBlogsProps = {
    posts: BlogPost[];
};

export default function LatestBlogs({ posts }: LatestBlogsProps) {
    return (
        <section>
            <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Latest Articles</h2>

                <span className="text-sm text-muted-foreground">
                    {posts.length} articles
                </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {posts.map((post) => (
                    <BlogCard key={post.slug} {...post} />
                ))}
            </div>
        </section>
    );
}
