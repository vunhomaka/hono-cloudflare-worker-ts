import { PostModel } from '../models/posts.model'

export const postService = {
    getAll(hono_app_db: D1Database) {
        return PostModel.findAll(hono_app_db)
    },

    create(hono_app_db: D1Database, data: { title: string; content: string }) {
        return PostModel.create(hono_app_db, data)
    }
}
