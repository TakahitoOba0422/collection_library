import { useState } from "react";
import type { Collection } from "@/types/collection";

export function useCollectionsSearch(collections: Collection[]) {
  const [searchText, setSearchText] = useState("");
  const [selectedCategories, setSelectedCategories] = useState("all");
  const [selectSort, setSelectSort] = useState("default");

  const sortField = [
    { value: "default", label: "登録順" },
    { value: "nameAsc", label: "名前順（昇順）" },
    { value: "nameDesc", label: "名前順（降順）" },
    { value: "yearAsc", label: "発売日順（古い順）" },
    { value: "yearDesc", label: "発売日順（新しい順）" },
  ];

  // MDXに登録されているカテゴリから検索カテゴリ配列を作成
  const categories = [
    "all",
    ...new Set(collections.flatMap((collection) => collection.category)),
  ];

  const clearSearch = () => {
    setSearchText("");
    setSelectedCategories("all");
    setSelectSort("default");
  };

  const filterCollections = collections.filter((collection) => {
    const searchableText = [
      collection.name,
      collection.artist,
      collection.brand,
      collection.release,
      collection.slug,
    ].join(" ");

    return (
      searchableText.toLowerCase().includes(searchText.trim().toLowerCase()) &&
      (selectedCategories === "all" ||
        collection.category.includes(selectedCategories))
    );
  });

  const sortedCollections = [...filterCollections].sort((a, b) => {
    if (selectSort === "nameAsc") {
      return a.name.localeCompare(b.name);
    } else if (selectSort === "nameDesc") {
      return b.name.localeCompare(a.name);
    } else if (selectSort === "yearAsc") {
      if (!a.release && !b.release) return 0;
      if (!a.release) return 1;
      if (!b.release) return -1;
      return a.release.localeCompare(b.release);
    } else if (selectSort === "yearDesc") {
      if (!a.release && !b.release) return 0;
      if (!a.release) return 1;
      if (!b.release) return -1;
      return b.release.localeCompare(a.release);
    } else {
      return 0;
    }
  });

  return {
    searchText,
    setSearchText,
    selectedCategories,
    setSelectedCategories,
    selectSort,
    setSelectSort,
    categories,
    sortField,
    clearSearch,
    sortedCollections,
  };
}
