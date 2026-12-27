// @vitest-environment jsdom

import { describe, it, expect } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useCollectionsSearch } from "./use-collections-search";

describe("useCollectionsSearch", () => {
  describe("初期状態", () => {
    it("初期状態が正しく設定されている", () => {
      const { result } = renderHook(() => useCollectionsSearch([]));

      expect(result.current.searchText).toBe("");
      expect(result.current.selectedCategories).toBe("all");
      expect(result.current.selectSort).toBe("default");
      expect(result.current.sortedCollections).toEqual([]);
    });
  });

  describe("カテゴリー取得", () => {
    it("登録されているカテゴリーを重複なく取得できる", () => {
      const collections = [
        {
          slug: "sample",
          name: "サンプル",
          img: "/images/sample.jpg",
          category: ["figure", "Art Toy"],
        },
        {
          slug: "sample-2",
          name: "サンプル2",
          img: "/images/sample-2.jpg",
          category: ["figure"],
        },
      ];

      const { result } = renderHook(() => useCollectionsSearch(collections));

      expect(result.current.categories).toEqual(["all", "figure", "Art Toy"]);
    });

    it("カテゴリーがない場合はallだけになる", () => {
      const { result } = renderHook(() => useCollectionsSearch([]));

      expect(result.current.categories).toEqual(["all"]);
    });
  });

  describe("キーワード検索", () => {
    it("名前で検索できる", () => {
      const collections = [
        {
          slug: "sample",
          name: "サンプル",
          img: "/images/sample.jpg",
          category: ["figure", "Art Toy"],
        },
        {
          slug: "test-2",
          name: "test",
          img: "/images/test-2.jpg",
          category: ["figure"],
        },
      ];

      const searchText = "サンプル";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSearchText(searchText);
      });

      expect(result.current.sortedCollections).toHaveLength(1);
      expect(result.current.sortedCollections[0].name).toBe("サンプル");
    });

    it("アーティスト名で検索できる", () => {
      const collections = [
        {
          slug: "sample",
          name: "サンプル",
          img: "/images/sample.jpg",
          artist: "artist",
          category: ["figure", "Art Toy"],
        },
        {
          slug: "test-2",
          name: "test",
          img: "/images/test-2.jpg",
          artist: "test",
          category: ["figure"],
        },
      ];

      const searchText = "artist";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSearchText(searchText);
      });

      expect(result.current.sortedCollections).toHaveLength(1);
      expect(result.current.sortedCollections[0].artist).toBe("artist");
    });

    it("ブランド名で検索できる", () => {
      const collections = [
        {
          slug: "sample",
          name: "サンプル",
          img: "/images/sample.jpg",
          brand: "brand",
          category: ["figure", "Art Toy"],
        },
        {
          slug: "test-2",
          name: "test",
          img: "/images/test-2.jpg",
          brand: "test",
          category: ["figure"],
        },
      ];

      const searchText = "brand";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSearchText(searchText);
      });

      expect(result.current.sortedCollections).toHaveLength(1);
      expect(result.current.sortedCollections[0].brand).toBe("brand");
    });

    it("発売日で検索できる", () => {
      const collections = [
        {
          slug: "sample",
          name: "サンプル",
          img: "/images/sample.jpg",
          release: "2026-03",
          category: ["figure", "Art Toy"],
        },
        {
          slug: "test-2",
          name: "test",
          img: "/images/test-2.jpg",
          release: "2000-01",
          category: ["figure"],
        },
      ];

      const searchText = "2026-03";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSearchText(searchText);
      });

      expect(result.current.sortedCollections).toHaveLength(1);
      expect(result.current.sortedCollections[0].release).toBe("2026-03");
    });

    it("slugで検索できる", () => {
      const collections = [
        {
          slug: "sample",
          name: "サンプル",
          img: "/images/sample.jpg",
          category: ["figure", "Art Toy"],
        },
        {
          slug: "test-2",
          name: "test",
          img: "/images/test-2.jpg",
          category: ["figure"],
        },
      ];

      const searchText = "test-2";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSearchText(searchText);
      });

      expect(result.current.sortedCollections).toHaveLength(1);
      expect(result.current.sortedCollections[0].slug).toBe("test-2");
    });

    it("大文字・小文字を区別しない", () => {
      const collections = [
        {
          slug: "sample",
          name: "AbCd",
          img: "/images/sample.jpg",
          category: ["figure", "Art Toy"],
        },
        {
          slug: "test-2",
          name: "aBcD",
          img: "/images/test-2.jpg",
          category: ["figure"],
        },
      ];

      const searchText = "abcd";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSearchText(searchText);
      });

      expect(result.current.sortedCollections).toHaveLength(2);
      expect(result.current.sortedCollections[0].name).toBe("AbCd");
      expect(result.current.sortedCollections[1].name).toBe("aBcD");
    });

    it("前後の空白を無視して検索できる", () => {
      const collections = [
        {
          slug: "sample",
          name: "sample",
          img: "/images/sample.jpg",
          category: ["figure"],
        },
        {
          slug: "test-2",
          name: "test",
          img: "/images/test-2.jpg",
          category: ["figure"],
        },
      ];

      const searchText = "  sample  ";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSearchText(searchText);
      });

      expect(result.current.sortedCollections).toHaveLength(1);
      expect(result.current.sortedCollections[0].name).toBe("sample");
    });
  });

  describe("カテゴリー絞り込み", () => {
    it("選択したカテゴリーだけ表示される", () => {
      const collections = [
        {
          slug: "sample",
          name: "sample",
          img: "/images/sample.jpg",
          category: ["figure"],
        },
        {
          slug: "test-2",
          name: "test",
          img: "/images/test-2.jpg",
          category: ["art toy"],
        },
      ];

      const selectedCategories = "art toy";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSelectedCategories(selectedCategories);
      });

      expect(result.current.sortedCollections).toHaveLength(1);
      expect(result.current.sortedCollections[0].name).toBe("test");
    });

    it("allならすべて表示される", () => {
      const collections = [
        {
          slug: "sample",
          name: "sample",
          img: "/images/sample.jpg",
          category: ["figure"],
        },
        {
          slug: "test-2",
          name: "test",
          img: "/images/test-2.jpg",
          category: ["art toy"],
        },
      ];

      const selectedCategories = "all";

      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSelectedCategories(selectedCategories);
      });

      expect(result.current.sortedCollections).toHaveLength(2);
      expect(result.current.sortedCollections[0].name).toBe("sample");
      expect(result.current.sortedCollections[1].name).toBe("test");
    });
  });

  describe("ソート", () => {
    const collections = [
      {
        slug: "sample",
        name: "C",
        img: "/images/sample.jpg",
        release: "2026-03",
        category: ["figure"],
      },
      {
        slug: "sample-2",
        name: "A",
        img: "/images/sample-2.jpg",
        release: "2024-01",
        category: ["figure"],
      },
      {
        slug: "sample-3",
        name: "B",
        img: "/images/sample-3.jpg",
        release: "2025-06",
        category: ["figure"],
      },
    ];

    it("登録順を維持する", () => {
      const { result } = renderHook(() => useCollectionsSearch(collections));

      expect(result.current.sortedCollections.map((item) => item.name)).toEqual(
        ["C", "A", "B"]
      );
    });

    it("名前の昇順でソートできる", () => {
      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSelectSort("nameAsc");
      });

      expect(result.current.sortedCollections.map((item) => item.name)).toEqual(
        ["A", "B", "C"]
      );
    });

    it("名前の降順でソートできる", () => {
      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSelectSort("nameDesc");
      });

      expect(result.current.sortedCollections.map((item) => item.name)).toEqual(
        ["C", "B", "A"]
      );
    });

    it("発売日の古い順でソートできる", () => {
      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSelectSort("yearAsc");
      });

      expect(
        result.current.sortedCollections.map((item) => item.release)
      ).toEqual(["2024-01", "2025-06", "2026-03"]);
    });

    it("発売日の新しい順でソートできる", () => {
      const { result } = renderHook(() => useCollectionsSearch(collections));

      act(() => {
        result.current.setSelectSort("yearDesc");
      });

      expect(
        result.current.sortedCollections.map((item) => item.release)
      ).toEqual(["2026-03", "2025-06", "2024-01"]);
    });

    it("releaseが未設定の場合は発売日があるデータを優先する", () => {
      const data = [
        {
          slug: "sample",
          name: "A",
          img: "/images/sample.jpg",
          release: "",
          category: ["figure"],
        },
        {
          slug: "sample-2",
          name: "B",
          img: "/images/sample-2.jpg",
          release: "2024-01",
          category: ["figure"],
        },
        {
          slug: "sample-3",
          name: "C",
          img: "/images/sample-3.jpg",
          release: "2025-06",
          category: ["figure"],
        },
      ];

      const { result } = renderHook(() => useCollectionsSearch(data));

      act(() => {
        result.current.setSelectSort("yearAsc");
      });

      expect(result.current.sortedCollections.map((item) => item.name)).toEqual(
        ["B", "C", "A"]
      );

      act(() => {
        result.current.setSelectSort("yearDesc");
      });

      expect(result.current.sortedCollections.map((item) => item.name)).toEqual(
        ["C", "B", "A"]
      );
    });

    it("年のみのデータを含めて発売日の古い順にソートできる", () => {
      const data = [
        {
          slug: "sample",
          name: "A",
          img: "/images/sample.jpg",
          release: "2025-03",
          category: ["figure"],
        },
        {
          slug: "sample-2",
          name: "B",
          img: "/images/sample-2.jpg",
          release: "2025",
          category: ["figure"],
        },
        {
          slug: "sample-3",
          name: "C",
          img: "/images/sample-3.jpg",
          release: "2024",
          category: ["figure"],
        },
      ];

      const { result } = renderHook(() => useCollectionsSearch(data));

      act(() => {
        result.current.setSelectSort("yearAsc");
      });

      expect(
        result.current.sortedCollections.map((item) => item.release)
      ).toEqual(["2024", "2025", "2025-03"]);
    });

    it("年のみのデータを含めて発売日の新しい順にソートできる", () => {
      const data = [
        {
          slug: "sample",
          name: "A",
          img: "/images/sample.jpg",
          release: "2025-03",
          category: ["figure"],
        },
        {
          slug: "sample-2",
          name: "B",
          img: "/images/sample-2.jpg",
          release: "2025",
          category: ["figure"],
        },
        {
          slug: "sample-3",
          name: "C",
          img: "/images/sample-3.jpg",
          release: "2024",
          category: ["figure"],
        },
      ];

      const { result } = renderHook(() => useCollectionsSearch(data));

      act(() => {
        result.current.setSelectSort("yearDesc");
      });

      expect(
        result.current.sortedCollections.map((item) => item.release)
      ).toEqual(["2025-03", "2025", "2024"]);
    });
  });

  describe("検索条件のクリア", () => {
    it("すべての検索条件と表示結果が初期状態に戻る", () => {
      const collections = [
        {
          slug: "sample",
          name: "Sample",
          img: "/images/sample.jpg",
          category: ["figure"],
        },
        {
          slug: "test",
          name: "Test",
          img: "/images/test.jpg",
          category: ["art toy"],
        },
      ];

      const { result } = renderHook(() => useCollectionsSearch(collections));

      // 検索条件を変更
      act(() => {
        result.current.setSearchText("Sample");
        result.current.setSelectedCategories("figure");
        result.current.setSelectSort("nameDesc");
      });

      // 変更後の状態を確認
      expect(result.current.searchText).toBe("Sample");
      expect(result.current.selectedCategories).toBe("figure");
      expect(result.current.selectSort).toBe("nameDesc");
      expect(result.current.sortedCollections).toHaveLength(1);

      // 検索条件をクリア
      act(() => {
        result.current.clearSearch();
      });

      // 初期状態に戻ったことを確認
      expect(result.current.searchText).toBe("");
      expect(result.current.selectedCategories).toBe("all");
      expect(result.current.selectSort).toBe("default");
      expect(result.current.sortedCollections).toHaveLength(2);
      expect(result.current.sortedCollections.map((item) => item.name)).toEqual(
        ["Sample", "Test"]
      );
    });
  });
});
