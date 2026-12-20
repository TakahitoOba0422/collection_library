# Architecture

## 1. Project Overview

コレクション情報を一覧・詳細形式で閲覧できる静的サイトを構築する。

## 2. Technology Stack

| 項目                 | 技術                                        |
| -------------------- | ------------------------------------------- |
| Framework            | Next.js                                     |
| Language             | TypeScript                                  |
| Styling              | Tailwind CSS                                |
| Content              | MDX                                         |
| Frontmatter Parser   | gray-matter                                 |
| Validation           | Zod                                         |
| MDX Renderer         | next-mdx-remote                             |
| Hosting / Deployment | GitHub Actions 対応の静的ホスティングを予定 |

## 3. Architecture Policy

- データベースは使用しない
- ログイン認証は実装しない
- コレクションデータは MDX ファイルで管理する
- 画像は `public/images/` で管理する
- データ取得はビルド時にサーバー側で実行する
- 各コレクションの詳細ページは SSG で生成する

## 4. Directory Structure

```text
collection-site/
├── docs/
├── content/
│   └── collections/
├── public/
│   └── images/
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── types/
├── package.json
└── next.config.ts
```

## 5. Rendering Strategy

- 一覧ページ：ビルド時に MDX を読み込む
- 詳細ページ：generateStaticParams() でページを事前生成する
- MDX 本文：サーバーコンポーネントでレンダリングする

## 6. Deployment

GitHub への push を起点に GitHub Actions でビルド・デプロイする。

デプロイ先は別途決定する。
