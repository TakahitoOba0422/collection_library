"use client";

import type { Collection } from "@/types/collection";
import CollectionItem from "./collections-item";
import CollectionSearch from "./collections-search";
import { useCollectionsSearch } from "@/hooks/use-collections-search";

type Props = {
  collections: Collection[];
};

export function CollectionsList({ collections }: Props) {
  const {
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
  } = useCollectionsSearch(collections);

  return (
    <div>
      <CollectionSearch
        searchText={searchText}
        setSearchText={setSearchText}
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        selectSort={selectSort}
        setSelectSort={setSelectSort}
        categories={categories}
        sortField={sortField}
        clearSearch={clearSearch}
      />
      <div className="mt-5 text-right">
        <p>件数：{sortedCollections.length}件</p>
      </div>
      {collections.length === 0 ? (
        <p className="mt-5 mb-7">コレクションが存在しません。</p>
      ) : sortedCollections.length === 0 ? (
        <p className="mt-5 mb-7">
          コレクションが見つかりませんでした。
          <br />
          検索条件を変えて、もう一度お試しください。
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-5 md:gap-10 md:grid-cols-3 mt-5 mb-7">
          {sortedCollections.map((collection) => (
            <CollectionItem key={collection.slug} collection={collection} />
          ))}
        </ul>
      )}
    </div>
  );
}
