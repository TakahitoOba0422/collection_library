# Development Guide

## 1. Branch Strategy

| Branch      | Purpose                    |
| ----------- | -------------------------- |
| `main`      | 本番環境・公開用           |
| `develop`   | 開発統合・本番データの更新 |
| `feature/*` | 機能追加・作業用           |
| `fix/*`     | バグ修正用                 |
| `docs/*`    | ドキュメント修正用         |

## 2. Development Flow

```text
feature/* / fix/* / docs/*
          ↓ Pull Request
        develop
          ↓ Pull Request
          main
          ↓
     GitHub Actions
       (CI実行)
          ↓
   Cloudflare Pages
      (本番デプロイ)
```

- `feature/*` などの作業ブランチから `develop` へPRを作成する。
- `develop` から `main` へPRを作成する。
- `main` へのマージ後、Cloudflare Pagesが本番環境へ自動デプロイする。

## 3. Branch Naming

機能追加：

`feature/feature-name`

バグ修正：

`fix/bug-name`

ドキュメント修正：

`docs/document-name`

## 4. Commit Message

以下のprefixを使用する。

| Prefix   | Purpose          |
| -------- | ---------------- |
| feat     | 機能追加         |
| fix      | バグ修正         |
| docs     | ドキュメント変更 |
| style    | スタイル変更     |
| refactor | リファクタリング |
| chore    | 環境・設定変更   |

例：

```bash
git commit -m "feat: add collection list"
git commit -m "docs: add MDX guide"
git commit -m "fix: fix collection loading"
```

## 5. Development Commands

開発サーバー：

```bash
npm run dev
```

本番ビルド：

```bash
npm run build
```

Lint：

```bash
npm run lint
```

テスト：

```bash
npm test -- --run
```

フォーマットチェック：

```bash
npm run format:check
```

## 6. Content Management

コレクションのデータはMDXファイルと画像で管理する。

- MDXファイルは `content/collections/` に保存する。
- 画像は `public/images/` に保存する。
- 本番用データの追加・更新も `develop` で行う。
- データ更新後はローカルで表示と内容を確認する。
- 本番環境への反映は `develop` から `main` へのPRを経由する。

## 7. Development Policy

- 作業は原則として専用ブランチで行う。
- `develop` への反映はPull Request経由とする。
- `main` への反映はPull Request経由とする。
- `main` へのマージ前にGitHub ActionsのCI成功を確認する。
- 変更内容に応じてドキュメントも更新する。
- 本番ビルドが成功することを確認する。
- 本番デプロイ後に実機での表示・動作確認を行う。
