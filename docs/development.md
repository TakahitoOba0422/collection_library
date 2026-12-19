# Development Guide

## 1. Branch Strategy

| Branch    | Purpose          |
| --------- | ---------------- |
| main      | 本番環境         |
| develop   | 開発統合         |
| feature/* | 機能開発・作業用 |

## 2. Development Flow

```text
feature/*
    ↓ Pull Request
develop
    ↓ Pull Request
main
    ↓
GitHub Actions
    ↓
Deploy
```

## 3. Branch Naming

機能追加：

`feature/feature-name`

バグ修正：

`fix/bug-name`

ドキュメント修正：

`docs/document-name`

## 4. Commit Message

以下の prefix を使用する。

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

## 6. Development Policy

- 作業は feature ブランチで行う
- develop への反映は Pull Request 経由とする
- main への反映は Pull Request 経由とする
- 変更内容に応じて docs も更新する
- 本番ビルドが成功することを確認する
