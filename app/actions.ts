'use server'

import { db } from '@/lib/db'
import { posts } from '@/lib/db/schema'
import { revalidatePath } from 'next/cache'

export async function createPost(data: { content: string }) {
  const content = data.content.trim()
  if (!content) return
  if (content.length > 280) return

  await db.insert(posts).values({ content })
  revalidatePath('/')
}
