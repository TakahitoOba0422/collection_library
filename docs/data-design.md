# Data Design

## 1. Overview

コレクションデータは MDX ファイルで管理する。

1アイテムにつき1つの MDX ファイルを作成する。

## 2. Data Fields

| Field       | Type     | Required | Description              |
| ----------- | -------- | -------- | ------------------------ |
| slug        | string   | Yes      | URL用の識別子            |
| name        | string   | Yes      | コレクション名           |
| img         | string   | Yes      | メイン画像のパス         |
| artist      | string   | No       | アーティスト・デザイナー |
| brand       | string   | No       | ブランド・メーカー       |
| release     | string   | No       | 発売日・発売時期         |
| category    | string[] | Yes      | 複数カテゴリ             |
| description | MDX      | No       | 詳細説明・画像・自由記述 |

## 3. MDX File Management

保存先：

`content/collections/`

ファイル名は slug と一致させる。

例：

```text
content/collections/
├── sample.mdx
├── item-001.mdx
└── item-002.mdx
```

## 4. Frontmatter

各 MDX ファイルの先頭に YAML 形式で基本情報を記述する。

```yaml
---
slug: sample
name: Sample Collection
img: /images/sample/main.jpg
artist: ""
brand: ""
release: ""
category:
  - Figure
  - Art Toy
---
```

## 5. Description

Frontmatter より後ろは自由記述領域とする。

Markdown の見出し・文章・リスト・画像を使用できる。

## 6. Category Policy

category は配列で管理する。

複数カテゴリを設定できる。

```yaml
category:
  - Figure
  - Anime
  - Limited
```

カテゴリ名は表記揺れを防ぐため、既存のカテゴリ名を優先して使用する。

## 7. Image Management

画像は `public/images/` 以下で管理する。

コレクションごとにディレクトリを分ける。

```text
public/images/
├── sample/
│   ├── main.jpg
│   ├── image-01.jpg
│   └── image-02.jpg
└── item-001/
    └── main.jpg
```

画像パスは `/images/` から始まる絶対パス形式で記述する。

## 8. Slug Policy

- 半角英数字とハイフンを使用する
- 重複を禁止する
- MDX ファイル名と slug を一致させる
- 詳細ページの URL に使用する

例：

`/collections/sample`

## 9. Data Validation

Zod を使用して Frontmatter の形式を検証する。

必須項目が不足している場合や、データ形式が不正な場合はビルド時にエラーとして検出する。
