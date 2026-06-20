@AGENTS.md

# プロジェクト

Next.js 16 の App Router アプリ。React 19、Tailwind CSS v4、shadcn/ui（base-nova スタイル）、Docker デプロイ構成。

## コマンド

```bash
pnpm dev        # 開発サーバー（Turbopack がデフォルト）
pnpm build      # 本番ビルド（Turbopack がデフォルト）
pnpm start      # 本番サーバー
eslint          # リント（v16 で next lint は削除済み — ESLint CLI を直接使う）
```

## ディレクトリ構成

```
app/            # App Router（pages、layouts、route handlers）
components/ui/  # shadcn/ui コンポーネント
hooks/          # カスタム React フック
lib/            # 共通ユーティリティ（cn ヘルパーなど）
public/         # 静的ファイル
```

## 規約

- **パッケージマネージャー**: pnpm のみ。npm・yarn は使用しない。
- **コンポーネント追加**: `pnpm dlx shadcn add <component>` で shadcn コンポーネントを追加する。
- **アイコン**: lucide-react を使用。
- **スタイリング**: Tailwind v4 — `tailwind.config.js` は存在しない。カスタマイズは `app/globals.css` の CSS 変数で行う。
- **パスエイリアス**: `@/` はプロジェクトルートを指す（`tsconfig.json`）。
- **出力形式**: `standalone`（Docker 用）。Docker 構成に影響するため `next.config.ts` の `output` は変更しない。
- **言語**: ユーザーに見える UI テキストは日本語で記述する。
