import { readFile, writeFile } from 'fs/promises'
import { join } from 'path'

const filePath = join(process.cwd(), 'server/data/scores.json')

export default defineEventHandler(async (event) => {
  if (event.node.req.method === 'GET') {
    try {
      const content = await readFile(filePath, 'utf-8')
      return JSON.parse(content)
    } catch {
      throw createError({
        statusCode: 500,
        statusMessage: 'Could not read scores.json'
      })
    }
  }

  if (event.node.req.method === 'POST') {
    const body = await readBody(event)

    try {
      // Read existing scores
      const content = await readFile(filePath, 'utf-8')
      const scores = JSON.parse(content)

      if (!Array.isArray(scores)) {
        throw new Error('Invalid scores format')
      }

      scores.push(body)

      await writeFile(filePath, JSON.stringify(scores, null, 2), 'utf-8')

      return { status: 'ok' }
    } catch {
      throw createError({
        statusCode: 500,
        statusMessage: 'Could not write'
      })
    }
  }
})
