import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import { collectionSchema } from "./collection-schema";

import type { Collection, CollectionDetail } from "@/types/collection";

// MDXファイルの保存場所
const CONTENT_DIR = path.join(process.cwd(), "content/collections");

// コレクション一覧を取得
export function getAllCollections(): Collection[] {
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"));

  return files.map((file) => {
    const filePath = path.join(CONTENT_DIR, file);
    const source = fs.readFileSync(filePath, "utf8");
    const { data } = matter(source);

    return collectionSchema.parse(data);
  });
}

// slugを指定して詳細を取得
export function getCollectionBySlug(slug: string): CollectionDetail | null {
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"));
  const file = files.find((file) => {
    const filePath = path.join(CONTENT_DIR, file);
    const source = fs.readFileSync(filePath, "utf8");
    const { data } = matter(source);

    return data.slug === slug;
  });

  // ファイルが存在しない場合
  if (!file) {
    return null;
  }

  const filePath = path.join(CONTENT_DIR, file);

  // MDXファイルを読み込む
  const source = fs.readFileSync(filePath, "utf8");

  // Frontmatterと本文を分離
  const { data, content } = matter(source);

  // Frontmatterを検証
  const collection = collectionSchema.parse(data);

  return {
    ...collection,
    description: content,
  };
}
