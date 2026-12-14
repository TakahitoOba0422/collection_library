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
      <div>
        <p>件数：{sortedCollections.length}件</p>
      </div>
      <ul>
        {sortedCollections.map((collection) => (
          <CollectionItem key={collection.slug} collection={collection} />
        ))}
      </ul>
    </div>
  )
}