import { getMyPostById } from "../../actions";
import { redirect } from "next/navigation";
import EditPostForm from "@/components/blog/edit-post-form";
import PageContainer from "@/components/layout/page-container";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;

  const result = await getMyPostById(id);

  if (!result.success || !result.post) {
    redirect("/blog/my-posts");
  }

  return (
    <PageContainer>
      <h1 className="mb-6 text-center text-3xl font-bold">Edit Post</h1>

      <EditPostForm post={result.post} />
    </PageContainer>
  );
}
