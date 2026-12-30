"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { updatePost, deletePost } from "@/app/blog/actions";
import { MdPublish } from "react-icons/md";

import { CalendarDays, Pencil, Trash2 } from "lucide-react";

type PostCardProps = {
  post: {
    id: string;
    title: string;
    description: string;
    coverImage: string | null;
    published: boolean;
    createdAt: Date;
  };
};

export default function PostCard({ post }: PostCardProps) {
  const router = useRouter();

  return (
    <Card className="my-auto flex w-full flex-col justify-center overflow-hidden">
      <CardHeader>
        {post.coverImage && (
          <div className="relative aspect-video w-full">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              unoptimized
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <Badge variant={post.published ? "default" : "secondary"}>
            {post.published ? "Published" : "Draft"}
          </Badge>

          <span className="text-muted-foreground flex items-center gap-1 text-xs">
            <CalendarDays size={14} />

            {new Date(post.createdAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              timeZone: "Asia/Kolkata",
            })}
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col justify-end gap-2">
        <CardTitle className="line-clamp-1">{post.title}</CardTitle>

        <CardDescription className="line-clamp-2">
          {post.description}
        </CardDescription>
      </CardContent>

      <CardFooter className="flex flex-row justify-around">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.push(`/blog/edit/${post.id}`)}
        >
          <Pencil />
          Edit
        </Button>

        {!post.published && (
          <Button
            onClick={async () => {
              await updatePost(post.id, {
                published: !post.published,
              });
            }}
            variant={!post.published ? "secondary" : "default"}
            size="sm"
          >
            {!post.published && (
              <>
                <MdPublish />
                Published
              </>
            )}
          </Button>
        )}
        <Button
          onClick={async () => await deletePost(post.id)}
          variant="destructive"
          size="sm"
        >
          <Trash2 />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
