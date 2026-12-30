"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type CreatePostInput = {
  title: string;
  description: string;
  content: string;
  coverImage?: string;
  published?: boolean;
};

export async function checkAdmin() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return false;
    }

    const admin = await prisma.user.findFirst({
      where: {
        id: session.user.id,
        admin: true,
      },
      select: {
        id: true,
      },
    });


    return !!admin;
  } catch (error) {
    console.error("Check admin error:", error);
    return false;
  }
}

export async function createPost(data: CreatePostInput) {
  try {
    // 1. Verify authentication
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return {
        success: false,
        message: "You must be logged in to create a post.",
      };
    }

    //check if user is admin 

    const isUserIsAdmin = await prisma.user.findFirst({
      where: {
        id: session.user.id,
        admin: true
      }
    })
    if (isUserIsAdmin) {
      // 2. Validate input
      const title = data.title?.trim();
      const description = data.description?.trim();
      const content = data.content?.trim();

      if (!title || !description || !content) {
        return {
          success: false,
          message: "Please fill in all required fields.",
        };
      }

      // 3. Generate unique slug
      const baseSlug = title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      const slug = `${baseSlug}-${randomUUID().slice(0, 8)}`;

      // 4. Save post
      const post = await prisma.post.create({
        data: {
          title,
          slug,
          description,
          content,
          coverImage: data.coverImage?.trim() || null,
          authorId: session.user.id,
        },
        select: {
          id: true,
          title: true,
          slug: true,
          createdAt: true,
        },
      });

      // 5. Refresh blog listing
      revalidatePath("/blog");

      return {
        success: true,
        message: "Blog created successfully!",
        post,
      };

    }
    return {
      success: false,
      message: "Your Not Admin unable to create blogs !",
    };
  } catch (error) {
    console.error("Create post error:", error);

    return {
      success: false,
      message: "Something went wrong while creating your blog.",
    };
  }
}

// Get all published posts
export async function getPosts() {
  try {
    // const session = await auth.api.getSession({
    //     headers: await headers(),
    // });

    // if (!session?.user) {
    //     return {
    //         success: false,
    //         message: "Please log in to view blogs.",
    //         posts: [],
    //     };
    // }

    const posts = await prisma.post.findMany({
      where: {
        published: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    return {
      success: true,
      posts,
    };
  } catch (error) {
    console.error("Get posts error:", error);

    return {
      success: false,
      message: "Unable to fetch blogs.",
      posts: [],
    };
  }
}

// Get a single published post
export async function getPostBySlug(slug: string) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return {
        success: false,
        message: "Please log in to read this blog.",
        post: null,
      };
    }

    const post = await prisma.post.findUnique({
      where: {
        slug,
        published: true,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    if (!post) {
      return {
        success: false,
        message: "Blog not found.",
        post: null,
      };
    }

    return {
      success: true,
      post,
    };
  } catch (error) {
    console.error("Get post error:", error);

    return {
      success: false,
      message: "Unable to fetch blog.",
      post: null,
    };
  }
}

type UpdatePostInput = {
  title?: string;
  description?: string;
  content?: string;
  coverImage?: string | null;
  published?: boolean;
};

export async function updatePost(postId: string, data: UpdatePostInput) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return {
        success: false,
        message: "Please log in first.",
      };
    }

    const existingPost = await prisma.post.findFirst({
      where: {
        id: postId,
        authorId: session.user.id,
      },
    });

    if (!existingPost) {
      return {
        success: false,
        message: "Post not found or unauthorized.",
      };
    }

    const title = data.title?.trim();
    const description = data.description?.trim();
    const content = data.content?.trim();

    if (
      (data.title !== undefined && !title) ||
      (data.description !== undefined && !description) ||
      (data.content !== undefined && !content)
    ) {
      return {
        success: false,
        message: "Fields cannot be empty.",
      };
    }

    const post = await prisma.post.update({
      where: {
        id: postId,
        authorId: session.user.id,
      },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(content !== undefined && { content }),
        ...(data.coverImage !== undefined && {
          coverImage: data.coverImage?.trim() || null,
        }),
        ...(data.published !== undefined && {
          published: data.published,
        }),
      },
    });

    revalidatePath("/blog");
    revalidatePath("/blog/my-posts");
    revalidatePath(`/blog/${existingPost.slug}`);

    return {
      success: true,
      message: "Post updated successfully.",
      post,
    };
  } catch (error) {
    console.error("Update post error:", error);

    return {
      success: false,
      message: "Unable to update post.",
    };
  }
}

export async function deletePost(postId: string) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return {
        success: false,
        message: "Please log in first.",
      };
    }

    const result = await prisma.post.deleteMany({
      where: {
        id: postId,
        authorId: session.user.id,
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "Post not found or unauthorized.",
      };
    }

    revalidatePath("/blog");
    revalidatePath("/blog/my-posts");

    return {
      success: true,
      message: "Post deleted successfully.",
    };
  } catch (error) {
    console.error("Delete post error:", error);

    return {
      success: false,
      message: "Unable to delete post.",
    };
  }
}

export async function getMyPosts() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return {
        success: false,
        message: "Please log in first.",
        posts: [],
      };
    }

    const posts = await prisma.post.findMany({
      where: {
        authorId: session.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        coverImage: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      success: true,
      posts,
    };
  } catch (error) {
    console.error("Get my posts error:", error);

    return {
      success: false,
      message: "Unable to fetch your posts.",
      posts: [],
    };
  }
}

export async function getMyPostById(postId: string) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return { success: false, message: "Please log in.", post: null };
    }

    const post = await prisma.post.findFirst({
      where: {
        id: postId,
        authorId: session.user.id,
      },
    });

    if (!post) {
      return { success: false, message: "Post not found.", post: null };
    }

    return { success: true, post };
  } catch (error) {
    console.error("Get post error:", error);
    return { success: false, message: "Unable to fetch post.", post: null };
  }
}
