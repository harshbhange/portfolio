import BlogHeader from "@/components/sections/blog/blog-header";
import FeaturedBlogCard from "@/components/sections/blog/featured-blog";
import LatestBlogs from "@/components/sections/blog/latest-blogs";


const posts = [
    {
        title: "Understanding React Hooks",
        description:
            "A beginner-friendly guide to understanding useState, useEffect and how React Hooks work.",
        category: "React",
        date: "Dec 20, 2026",
        readTime: "5 min read",
        slug: "understanding-react-hooks",
    },
    {
        title: "My Journey Into Full-Stack Development",
        description:
            "How I started learning web development, the technologies I explored and the projects I built.",
        category: "Journey",
        date: "Dec 15, 2026",
        readTime: "4 min read",
        slug: "my-fullstack-journey",
    },
    {
        title: "Why TypeScript Makes Development Better",
        description:
            "Exploring how TypeScript helps write safer, cleaner and more maintainable code.",
        category: "TypeScript",
        date: "Dec 10, 2026",
        readTime: "6 min read",
        slug: "why-typescript",
    },
];

export default function BlogPage() {
    const [featuredPost, ...latestPosts] = posts;



    return (
        <main className="mx-auto max-w-5xl px-6 py-24">
            <BlogHeader />

            <section className="mb-20">
                <FeaturedBlogCard {...featuredPost} />
            </section>

            <LatestBlogs posts={latestPosts} />
        </main>
    );
}
