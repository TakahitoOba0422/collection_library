"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Collection } from "@/types/collection";

type Props = {
  collections: Collection[];
};

export function CollectionsList({ collections }: Props) {
  const [searchText, setSearchText] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string>("all");
  const [selectSort, setSelectSort] = useState<string>("default");
  
  const sortField = [
    { value: "default", label: "登録順" },
    { value: "nameAsc", label: "名前順（昇順）" },
    { value: "nameDesc", label: "名前順（降順）" },
    { value: "yearAsc", label: "発売日順（古い順）" },
    { value: "yearDesc", label: "発売日順（新しい順）" },
  ];

  const categories = [
    "all",
    ...new Set(
      collections.flatMap((collection) => collection.category)
    ),
  ]

  const filterCollections = collections.filter((collection) => {
    const searchableText = [
      collection.name,
      collection.artist,
      collection.brand,
      collection.release,
      collection.slug,
    ].join(" ");

    return searchableText.toLowerCase().includes(searchText.trim().toLowerCase()) && (
      selectedCategories === "all" || collection.category.includes(selectedCategories)
    );
  });

  const sortedCollections = [...filterCollections].sort((a, b) => {
    if(selectSort === "nameAsc") {
      return a.name.localeCompare(b.name);
    } else if(selectSort === "nameDesc") {
      return b.name.localeCompare(a.name);
    } else if(selectSort === "yearAsc") {
      if (!a.release && !b.release) return 0;
      if (!a.release) return 1;
      if (!b.release) return -1;
      return a.release.localeCompare(b.release);
    } else if(selectSort === "yearDesc") {
      if (!a.release && !b.release) return 0;
      if (!a.release) return -1;
      if (!b.release) return 1;
      return b.release.localeCompare(a.release);
    } else {
      return 0;
    }
  });

  return (
    <div>
      <search>
        <input 
          type="text" 
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "16px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <select 
          value={selectedCategories}
          onChange={(e)=> setSelectedCategories(e.target.value)}
        >
          {categories.map((category) => (
            <option value={category} key={category}>
              {category}
            </option>
          ))}
        </select>
        <select 
          value={selectSort}
          onChange={(e)=> setSelectSort(e.target.value)}>
            {sortField.map((item) => (
              <option value={item.value} key={item.value}>
                {item.label}
              </option>
            ))}
        </select>
      </search>
      <div>
        <p>件数：{sortedCollections.length}件</p>
      </div>
      {sortedCollections.map((collection) => (
        <Link
          key={collection.slug}
          href={`/collections/${collection.slug}`}
        >
          <div>
            <Image
              src={collection.img}
              alt={collection.name}
              width={400}
              height={400}
            />

            <h2>{collection.name}</h2>

            {collection.artist && (
              <p>Artist: {collection.artist}</p>
            )}

            {collection.brand && (
              <p>Brand: {collection.brand}</p>
            )}

            <div>
              {collection.category.map((category) => (
                <span key={category}>
                  {category}
                </span>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}