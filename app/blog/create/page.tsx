import CreatePostForm from "@/components/blog/create-post-form";
import PageContainer from "@/components/layout/page-container";
import BlogHeader from "@/components/sections/blog/blog-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CreatePostPage() {
  return (
    <PageContainer>
      <BlogHeader
        mainTitle="Create a Post"
        description="Share your thoughts with the world."
      />
      <Card className="mb-8 p-5">
        <CreatePostForm />
      </Card>
    </PageContainer>
  );
}
