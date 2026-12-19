# Documentation

このディレクトリでは、Collection Site の設計・仕様・開発ルールを管理します。

## ドキュメント一覧

| ファイル                             | 内容                     |
| ------------------------------------ | ------------------------ |
| [architecture.md](./architecture.md) | システム構成・技術選定   |
| [data-design.md](./data-design.md)   | コレクションのデータ設計 |
| [mdx-guide.md](./mdx-guide.md)       | MDX の記述ルール         |
| [development.md](./development.md)   | 開発・Git 運用ルール     |

## 基本方針

- Next.js + TypeScript で構築する
- MDX ファイルでコレクションを管理する
- データベース・ログイン認証は使用しない
- 静的サイト生成（SSG）を採用する
- GitHub Actions による自動デプロイを予定する
