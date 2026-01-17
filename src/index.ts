import { Hono } from 'hono'
import type { Env } from './types/env'
import postsRoute from './routes/posts.route'

const app = new Hono<{ Bindings: Env }>()

app.get('/', (c) => {
  return c.text('Hono is work 🚀')
})

app.route('/posts', postsRoute)

export default app
