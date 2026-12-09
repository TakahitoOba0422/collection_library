# MDX Guide

## 1. Overview

コレクションの追加・編集は MDX ファイルを編集して行う。

1アイテムにつき1つの `.mdx` ファイルを作成する。

## 2. Create a Collection

`content/collections/` に新しい MDX ファイルを作成する。

例：

`content/collections/sample.mdx`

## 3. Frontmatter

ファイルの先頭に基本情報を記述する。

```yaml
---
slug: sample
name: ""
img: /images/sample/main.jpg
artist: ""
brand: ""
release: ""
category: []
---
```

各項目の説明：

- slug：ファイル名と一致させる
- name：コレクション名
- img：一覧・詳細で使用するメイン画像
- artist：アーティスト・デザイナー
- brand：ブランド
- release：発売日・発売時期
- category：カテゴリの配列

## 4. Description

Frontmatter より下に詳細情報を記述する。

### Text

```md
## Description

ここに説明文を記述する。
```

### Heading

```md
## Details

### Specifications

詳細情報を記述する。
```

### List

```md
## Information

- Item: Sample
- Brand: Sample Brand
- Release: 2026
```

### Image

Markdown の画像記法で画像を挿入する。

```md
![画像の説明](/images/sample/image-01.jpg)
```

### Multiple Images

```md
## Gallery

![Front View](/images/sample/front.jpg)

![Side View](/images/sample/side.jpg)

![Back View](/images/sample/back.jpg)
```

## 5. Image Rules

- 画像は `public/images/` に保存する
- コレクションごとにディレクトリを作成する
- メイン画像は `main.jpg` を基本とする
- description 内の画像は用途に応じて名前を付ける
- MDX 内の画像パスは `/images/` から記述する

## 6. Editing Rules

- 既存の項目名を変更しない
- slug は重複させない
- category は配列形式にする
- 画像パスと実際のファイル配置を一致させる
- Frontmatter の YAML 構文に注意する

## 7. Example

```mdx
---
slug: sample
name: Sample Collection
img: /images/sample/main.jpg
artist: Sample Artist
brand: Sample Brand
release: "2026"
category:
  - Figure
  - Art Toy
---

## Description

コレクションの説明。

## Gallery

![Front View](/images/sample/front.jpg)

## Details

- Type: Figure
- Brand: Sample Brand
```

## 8. Adding New Items

1. MDX ファイルを作成する
2. Frontmatter を記述する
3. description を記述する
4. 画像を `public/images/` に配置する
5. ローカルで表示を確認する
6. Git に commit・push する