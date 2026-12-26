## 3. MDX File Management

保存先：

`content/collections/`

ファイル名は以下の命名規則に従う。

```text
連番-slug.mdx
```

- 先頭に4桁以上の連番を付ける
- 連番の後ろにハイフンを付ける
- slug は Frontmatter の slug と一致させる
- 新規追加時は既存の最大番号の次の番号を使用する

例：

```text
content/collections/
├── 0001-sample.mdx
├── 0002-another-sample.mdx
├── 0003-item-001.mdx
└── 0004-item-002.mdx
```

## 8. Slug Policy

- 半角英小文字・数字・ハイフンを使用する
- 重複を禁止する
- MDX ファイル名の連番部分を除いた文字列と Frontmatter の slug を一致させる
- 詳細ページの URL に使用する

例：

ファイル名：

`0001-sample.mdx`

Frontmatter：

```yaml
---
slug: sample
---
```

詳細ページ：

`/collections/sample`
