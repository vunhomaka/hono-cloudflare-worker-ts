import type { Context } from 'hono'
import { postService } from '../services/posts.service'
import type { Env } from '../types/env'

export const getAllPosts = async (c: Context<{ Bindings: Env }>) => {
    const posts = await postService.getAll(c.env.hono_app_db)
    return c.json(posts)
}

export const createPost = async (c: Context<{ Bindings: Env }>) => {
    const body = await c.req.json()
    const post = await postService.create(c.env.hono_app_db, body)
    return c.json(post, 201)
}
