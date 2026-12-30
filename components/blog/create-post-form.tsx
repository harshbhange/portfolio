"use client";

import { useCallback, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Value } from "platejs";

import { createPost } from "@/app/blog/actions";
import { PlateEditor } from "@/components/editor/plate-editor";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CreatePostForm() {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");

  const [content, setContent] = useState<Value>([
    {
      type: "p",
      children: [{ text: "" }],
    },
  ]);

  const [error, setError] = useState("");

  // Receive updated content from Plate.
  const handleEditorChange = useCallback((value: Value) => {
    setContent(value);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    // Extract plain text from Plate's document.
    const plainText = content
      .map(
        (node) => node.children?.map((child) => child.text ?? "").join("") ?? ""
      )
      .join("")
      .trim();

    if (!plainText) {
      setError("Please write some blog content.");
      return;
    }

    startTransition(async () => {
      const result = await createPost({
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
    <form onSubmit={handleSubmit} className="w-full min-w-0 space-y-6">
      {/* Post Title */}
      <Card className="space-y-2">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Post Title</CardTitle>
        </CardHeader>

        <CardContent>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your blog title"
            required
            className="bg-background focus:ring-ring w-full rounded-lg border px-4 py-3 outline-none focus:ring-2"
          />
        </CardContent>
      </Card>

      {/* Description */}
      <Card className="space-y-2">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Description</CardTitle>
        </CardHeader>

        <CardContent>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write a short description"
            required
            rows={3}
            className="bg-background focus:ring-ring w-full resize-y rounded-lg border px-4 py-3 outline-none focus:ring-2"
          />
        </CardContent>
      </Card>

      {/* Cover Image */}
      <Card className="space-y-2">
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Cover Image URL (optional)
          </CardTitle>
        </CardHeader>

        <CardContent>
          <input
            type="url"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="bg-background focus:ring-ring w-full rounded-lg border px-4 py-3 outline-none focus:ring-2"
          />
        </CardContent>
      </Card>

      {/* Blog Content */}
      <Card className="space-y-2">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Blog Content</CardTitle>
        </CardHeader>
        <CardContent className="relative min-w-0">
          <PlateEditor onChange={handleEditorChange} />
        </CardContent>
      </Card>

      {/* Error */}
      {error && <p className="text-destructive text-sm">{error}</p>}

      {/* Submit */}
      <CardFooter>
        <button
          type="submit"
          disabled={isPending}
          className="bg-primary text-primary-foreground mx-auto rounded-lg px-6 py-3 transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {isPending ? "Creating..." : "Create Draft"}
        </button>
      </CardFooter>
    </form>
  );
}
