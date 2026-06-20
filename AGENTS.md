<!-- BEGIN:nextjs-agent-rules -->
# Next.js 16 — 破壊的変更

このプロジェクトは **Next.js 16.2.4** を使用しています。v13〜v15 と異なる API が多数あります。コードを書く前に `node_modules/next/dist/docs/` を確認してください。主な破壊的変更を以下にまとめます。詳細はドキュメントを参照。

## 非同期 API（v15 以降、v16 でも必須）

`params`、`searchParams`、`cookies()`、`headers()`、`draftMode()` はすべて **async** です。必ず await してください。

```tsx
// page.tsx
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ q?: string }>
}) {
  const { slug } = await params
  const { q } = await searchParams
}

// Server Component
import { cookies, headers } from 'next/headers'
const cookieStore = await cookies()
const headersList = await headers()
```

Client Component では `React.use()` で Promise を unwrap してください。

## `middleware.ts` → `proxy.ts`

`middleware` ファイル規約とエクスポート名は**非推奨**です。ファイルとエクスポートをリネームしてください。

```ts
// proxy.ts  （旧: middleware.ts）
export function proxy(request: NextRequest) { … }  // 旧: export function middleware(...)

export const config = { matcher: […] }
```

設定フラグも改名: `skipMiddlewareUrlNormalize` → `skipProxyUrlNormalize`

## 削除された API

| 削除 | 代替 |
|---|---|
| `next lint` CLI コマンド | `eslint` を直接使用 |
| `serverRuntimeConfig` / `publicRuntimeConfig` | `process.env` / `NEXT_PUBLIC_` 環境変数 |
| `experimental.dynamicIO` | `next.config.ts` で `cacheComponents: true` |
| `experimental.turbopack` | `next.config.ts` のトップレベル `turbopack` |
| `useAmp` / AMP 設定 | 利用不可 — 標準の Next.js 最適化を使用 |
| `devIndicators.appIsrStatus` 等 | 削除済み（インジケーター自体は引き続き利用可） |
| `unstable_rootParams` | 代替 API は未提供 |

## キャッシュ（`use cache`）

`use cache` は `unstable_cache` の後継です。オプトインが必要です。

```ts
// next.config.ts
const nextConfig: NextConfig = { cacheComponents: true }
```

ファイル・コンポーネント・関数レベルで使用できます。

```tsx
'use cache'
export default async function Page() { … }

// またはインライン
async function MyComponent() {
  'use cache'
  …
}
```

無効化には `cacheTag()` / `cacheLife()` を使用。詳細: `node_modules/next/dist/docs/01-app/03-api-reference/01-directives/use-cache.md`

## インスタントナビゲーション

ルートでクライアントサイドの即時ナビゲーションを有効にするには `unstable_instant` をエクスポートし、キャッシュされないデータを `<Suspense>` でラップしてください。詳細: `node_modules/next/dist/docs/01-app/02-guides/instant-navigation.md`

## Turbopack（v16 からデフォルト）

`next dev` と `next build` の両方でTurbopack がデフォルトになりました。フラグ不要。カスタム `webpack` 設定があると `next build` が失敗します。Turbopack に移行するか `next build --webpack` を使用してください。

## Tailwind CSS v4

`tailwind.config.js` は不要です。設定は CSS ファイルに記述します。

```css
/* app/globals.css */
@import "tailwindcss";
@theme inline {
  --color-primary: …;
}
@custom-variant dark (&:is(.dark *));
```

`tailwind.config.js` や `tailwind.config.ts` を新たに作成しないでください。

## ドキュメントの参照先

API リファレンスは必ず `node_modules/next/dist/docs/` を確認してください。

- `01-app/03-api-reference/04-functions/` — cookies、headers、redirect など
- `01-app/03-api-reference/03-file-conventions/` — page、layout、route、proxy など
- `01-app/03-api-reference/01-directives/` — use cache、use client、use server
- `01-app/02-guides/upgrading/version-16.md` — v16 移行ガイド（全文）
<!-- END:nextjs-agent-rules -->
