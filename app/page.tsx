import { db } from '@/lib/db'
import { posts } from '@/lib/db/schema'
import { desc } from 'drizzle-orm'
import { PostForm } from '@/components/post-form'
import { Separator } from '@/components/ui/separator'

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export default async function Page() {
  const allPosts = await db.select().from(posts).orderBy(desc(posts.createdAt))

  return (
    <div className="max-w-xl mx-auto w-full">
      <header className="sticky top-0 z-10 backdrop-blur-sm bg-background/80 px-4 py-3 border-b border-border">
        <h1 className="font-bold text-xl">ホーム</h1>
      </header>

      <PostForm />

      <div>
        {allPosts.length === 0 ? (
          <div className="text-center text-muted-foreground py-16">
            まだ投稿がありません。最初の投稿をしてみましょう！
          </div>
        ) : (
          allPosts.map((post, i) => (
            <article key={post.id}>
              <div className="p-4 flex gap-3 hover:bg-muted/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 text-muted-foreground font-bold text-sm select-none">
                  ゲ
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="font-bold text-sm">ゲスト</span>
                    <span className="text-muted-foreground text-sm">·</span>
                    <span className="text-muted-foreground text-sm">{formatDate(post.createdAt)}</span>
                  </div>
                  <p className="text-sm whitespace-pre-wrap break-words">{post.content}</p>
                </div>
              </div>
              {i < allPosts.length - 1 && <Separator />}
            </article>
          ))
        )}
      </div>
    </div>
  )
}
