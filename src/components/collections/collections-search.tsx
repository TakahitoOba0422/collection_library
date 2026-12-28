type Props = {
  searchText: string;
  setSearchText: (value: string) => void;
  selectedCategories: string;
  setSelectedCategories: (value: string) => void;
  selectSort: string;
  setSelectSort: (value: string) => void;
  categories: string[];
  sortField: { value: string; label: string }[];
  clearSearch: () => void;
};

export default function CollectionSearch({
  searchText,
  setSearchText,
  selectedCategories,
  setSelectedCategories,
  selectSort,
  setSelectSort,
  categories,
  sortField,
  clearSearch,
}: Props) {
  return (
    <search className="flex flex-col gap-3 md:flex-row md:items-stretch">
      <input
        type="text"
        placeholder="検索"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-background px-4 py-2.5 text-foreground outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 md:flex-1"
      />

      <select
        value={selectedCategories}
        onChange={(e) => setSelectedCategories(e.target.value)}
        className="min-h-[46px] w-full rounded-lg border border-gray-300 bg-background px-4 py-2.5 text-foreground md:w-40 md:min-h-auto"
      >
        {categories.map((category) => (
          <option value={category} key={category}>
            {category === "all" ? "全て" : category}
          </option>
        ))}
      </select>

      <select
        value={selectSort}
        onChange={(e) => setSelectSort(e.target.value)}
        className="min-h-[46px] w-full rounded-lg border border-gray-300 bg-background px-4 py-2.5 text-foreground md:w-48 md:min-h-auto"
      >
        {sortField.map((item) => (
          <option value={item.value} key={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={clearSearch}
        className="min-h-[46px] w-full rounded-lg bg-gray-200 px-5 py-2.5 font-medium text-gray-800 transition hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600 md:w-auto md:min-h-auto"
      >
        クリア
      </button>
    </search>
  );
}
