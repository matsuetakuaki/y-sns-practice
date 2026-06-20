'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { createPost } from '@/app/actions'

const MAX_LENGTH = 280

const postSchema = z.object({
  content: z.string().min(1).max(MAX_LENGTH),
})

type PostFormValues = z.infer<typeof postSchema>

export function PostForm() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting, isValid },
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: { content: '' },
    mode: 'onChange',
  })

  const content = watch('content') ?? ''
  const remaining = MAX_LENGTH - content.length

  async function onSubmit(data: PostFormValues) {
    await createPost(data)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 border-b border-border">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 text-muted-foreground font-bold text-sm select-none">
          ゲ
        </div>
        <div className="flex-1 flex flex-col gap-3">
          <Textarea
            {...register('content')}
            placeholder="いまどうしてる？"
            rows={3}
            className="resize-none border-none shadow-none focus-visible:ring-0 text-base p-0 bg-transparent"
          />
          <div className="flex items-center justify-between">
            <span
              className={`text-sm tabular-nums ${
                remaining < 0
                  ? 'text-destructive font-semibold'
                  : remaining <= 20
                  ? 'text-yellow-500'
                  : 'text-muted-foreground'
              }`}
            >
              {remaining}
            </span>
            <Button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="rounded-full px-5 font-bold"
            >
              投稿する
            </Button>
          </div>
        </div>
      </div>
    </form>
  )
}
