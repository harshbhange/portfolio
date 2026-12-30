"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Value } from "platejs";

import { updatePost } from "@/app/blog/actions";
import { PlateEditor } from "@/components/editor/plate-editor";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "../ui/textarea";

type Post = {
  id: string;
  title: string;
  description: string;
  coverImage: string | null;
  content: string;
  published: boolean;
};

type Props = {
  post: Post;
};

export default function EditPostForm({ post }: Props) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const [title, setTitle] = useState(post.title);
  const [description, setDescription] = useState(post.description);
  const [coverImage, setCoverImage] = useState(post.coverImage ?? "");

  const [error, setError] = useState("");

  // Convert saved JSON content back into Plate Value.
  const [content, setContent] = useState<Value>(() => {
    try {
      return JSON.parse(post.content) as Value;
    } catch {
      return [
        {
          type: "p",
          children: [{ text: "" }],
        },
      ] as Value;
    }
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter a description.");
      return;
    }

    startTransition(async () => {
      const result = await updatePost(post.id, {
        title,
        description,
        coverImage,
        content: JSON.stringify(content),
      });

      if (!result.success) {
        setError(result.message || "Something went wrong.");
        return;
      }

      router.push("/blog/my-posts");
      router.refresh();
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Update your blog post</CardTitle>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Title</label>

            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title"
              disabled={isPending}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>

            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter blog description"
              rows={3}
              disabled={isPending}
            />
          </div>

          {/* Cover Image */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Cover Image URL</label>

            <Input
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://example.com/image.jpg"
              disabled={isPending}
            />
          </div>

          {/* Blog Content */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Blog Content</label>

            <PlateEditor initialValue={content} onChange={setContent} />
          </div>

          {/* Error */}
          {error && <p className="text-destructive text-sm">{error}</p>}
        </CardContent>

        <CardFooter className="flex justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => router.back()}
          >
            Cancel
          </Button>

          <Button type="submit" disabled={isPending}>
            {isPending ? "Updating..." : "Update Post"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
