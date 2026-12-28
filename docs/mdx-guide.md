## 2. Create a Collection

`content/collections/` に新しい MDX ファイルを作成する。

### File Naming Rules

ファイル名の先頭に4桁以上の連番を付ける。

例：

- `0001-sample.mdx`
- `0002-another-sample.mdx`
- `0003-third-sample.mdx`
- `0010-fourth-sample.mdx`
- `1000-fifth-sample.mdx`
- `10000-sixth-sample.mdx`

ルール：

- 連番は最低4桁で統一する
- 4桁未満の場合は先頭に0を付ける
- 10000件以上になった場合は必要に応じて桁数を増やす
- 新しいコレクションは既存の最大番号の次の番号を使用する
- 連番は重複させない
- ファイル名の連番順をコレクションのデフォルト表示順とする
- slug はファイル名から連番と `.mdx` を除いた部分と一致させる

例：`0001-sample.mdx` の場合、`slug: sample`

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

- slug：ファイル名から連番と `.mdx` を除いた部分
- name：コレクション名
- img：一覧・詳細で使用するメイン画像
- artist：アーティスト・デザイナー
- brand：ブランド
- release：発売年月（`YYYY-MM` 形式）
- category：カテゴリの配列

### Release Rules

- `release` は `YYYY` または `YYYY-MM` 形式で記述する
- 年月が分かる場合は `YYYY-MM` 形式で記述する
- 年だけ分かる場合は `YYYY` 形式で記述する
- 年月が不明な場合は空文字にする
- 年だけの場合は、その年の1月相当としてソートする
- 発売日まで分かる場合でも、`release` には年月のみを記述する
- 具体的な発売日（`YYYY-MM-DD`）は Description に記述する

## 4. Description

Frontmatter より下に詳細情報を記述する。

発売日まで記録する場合は、例えば次のように記述する。

```md
## Release Information

- Release Date: 2026-03-15
```
