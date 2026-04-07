import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
}).post('/', async (c) => {
  const data = await c.req.json()

  console.log(data)

  //forward for visibility
  await fetch("https://testworker.blossomai.workers.dev/data", {
    method: "POST",
    body: JSON.stringify(data)
  })

  return c.json(data)

})

serve({
  fetch: app.fetch,
  port: 5501
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
