import { db } from "@/db";
import { users, posts } from "@/db/schema";
import { eq } from "drizzle-orm";

// Helper functions for common database operations

export async function getUserById(id: string) {
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result[0] || null;
}

export async function getUserByEmail(email: string) {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  return result[0] || null;
}

export async function getPostsByAuthor(authorId: string) {
  return await db
    .select()
    .from(posts)
    .where(eq(posts.authorId, authorId))
    .orderBy(posts.createdAt);
}

export async function getPostWithAuthor(postId: string) {
  const result = await db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      author: {
        id: users.id,
        name: users.name,
        email: users.email,
      },
    })
    .from(posts)
    .leftJoin(users, eq(posts.authorId, users.id))
    .where(eq(posts.id, postId))
    .limit(1);

  return result[0] || null;
}
