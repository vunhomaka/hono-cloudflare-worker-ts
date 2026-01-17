export const PostModel = {
    async findAll(db: D1Database) {
        const { results } = await db
            .prepare('SELECT * FROM posts ORDER BY id DESC')
            .all()

        return results
    },

    async create(db: D1Database, data: { title: string; content: string }) {
        const result = await db
            .prepare('INSERT INTO posts (title, content) VALUES (?, ?)')
            .bind(data.title, data.content)
            .run()

        return {
            id: result.meta.last_row_id,
            title: data.title,
            content: data.content
        }
    }
}
