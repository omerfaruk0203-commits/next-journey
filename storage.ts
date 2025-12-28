import { db } from "./db";
import {
  posts,
  type CreatePostRequest,
  type UpdatePostRequest,
  type PostResponse
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getPosts(): Promise<PostResponse[]>;
  getPost(id: number): Promise<PostResponse | undefined>;
  getPostBySlug(slug: string): Promise<PostResponse | undefined>;
  createPost(post: CreatePostRequest): Promise<PostResponse>;
  updatePost(id: number, updates: UpdatePostRequest): Promise<PostResponse>;
  deletePost(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getPosts(): Promise<PostResponse[]> {
    return await db.select().from(posts);
  }

  async getPost(id: number): Promise<PostResponse | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  async getPostBySlug(slug: string): Promise<PostResponse | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.slug, slug));
    return post;
  }

  async createPost(post: CreatePostRequest): Promise<PostResponse> {
    const [created] = await db.insert(posts).values(post).returning();
    return created;
  }

  async updatePost(id: number, updates: UpdatePostRequest): Promise<PostResponse> {
    const [updated] = await db.update(posts)
      .set(updates)
      .where(eq(posts.id, id))
      .returning();
    return updated;
  }

  async deletePost(id: number): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }
}

export const storage = new DatabaseStorage();
