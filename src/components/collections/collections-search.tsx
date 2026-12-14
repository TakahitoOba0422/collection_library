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
    <>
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
              {category === "all" ? "全て" : category}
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
        <button 
          type="button"
          onClick={clearSearch}
        >
          クリア
        </button>
      </search>
    </>
  )
}