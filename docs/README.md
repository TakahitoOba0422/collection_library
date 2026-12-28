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
- GitHub Actions でCIを実行する
- main ブランチへのマージを契機に Cloudflare Pages へ自動デプロイする

## Development Commands

### 開発サーバー

```bash
npm run dev
```

### 本番ビルド

```bash
npm run build
```

### Lint

```bash
npm run lint
```

### テスト

```bash
npm test -- --run
```

### フォーマット

```bash
npm run format
```

### フォーマットチェック

```bash
npm run format:check
```

## Image Conversion

HEIC・JPEG・PNGなどの画像をWebP形式に変換できます。

### 事前準備

Pythonと必要なライブラリをインストールします。

```powershell
py -m pip install pillow pillow-heif
```

### 画像の配置

変換前の画像は `original-images/` に配置します。

```text
original-images/
└── sample/
    ├── main.heic
    └── image-01.heic
```

### 変換

```bash
npm run images:convert
```

変換後の画像は `public/images/` に出力されます。

```text
public/images/
└── sample/
    ├── main.webp
    └── image-01.webp
```

※ `original-images/` はGit管理対象外です。元画像は別途保管してください。
