
import {
  getAllCollections,
  getCollectionBySlug,
} from "./src/lib/collections";

async function main() {
  console.log("===== Collection Read Test =====");

  // ① 全コレクション取得
  const collections = getAllCollections();

  console.log("\n[1] All Collections");
  console.log(JSON.stringify(collections, null, 2));

  // ② 特定コレクション取得
  const collection = getCollectionBySlug("sample");

  console.log("\n[2] Collection Detail");
  console.log(JSON.stringify(collection, null, 2));

  // ③ category確認
  console.log("\n[3] Categories");
  console.log(collection?.category);

  // ④ description確認
  console.log("\n[4] Description");
  console.log(collection?.description);

  // ⑤ 簡易テスト
  if (!collection) {
    throw new Error("Collection not found");
  }

  if (collection.category.length !== 2) {
    throw new Error("Category test failed");
  }

  if (!collection.description.includes("Sample Image")) {
    throw new Error("Description test failed");
  }

  console.log("\nAll tests passed!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
