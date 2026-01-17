import { Hono } from 'hono'
import * as controller from '../controllers/posts.controller'
import type { Env } from '../types/env'

const app = new Hono<{ Bindings: Env }>()

app.get('/', controller.getAllPosts)
app.post('/', controller.createPost)

export default app
