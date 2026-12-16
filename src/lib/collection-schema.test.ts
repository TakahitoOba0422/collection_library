import { describe, it, expect } from "vitest";
import { collectionSchema } from "./collection-schema";

describe("collectionSchema", () => {
  it("正常なデータならバリデーションを通過する", () => {
    const data = {
      slug: "sample",
      name: "サンプル",
      img: "/images/sample.jpg",
      category: ["figure"],
    }

    const result = collectionSchema.safeParse(data);

    expect(result.success).toBe(true);
  });
  
  it("slugにstring以外を渡した場合バリデーションエラーになる", () => {
    const data = {
      slug: 1,
    }

    const result = collectionSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("nameにstring以外を渡した場合バリデーションエラーになる", () => {
    const data = {
      name: 1,
    }

    const result = collectionSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("imgに/images/から始まらないパスを渡した場合バリデーションエラーになる", () => {
    const data = {
      img: "/image/sample.jpg",
    }

    const result = collectionSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("categoryを省略した場合、空配列が補完される", () => {
    const data = {
        slug: "sample",
        name: "サンプル",
        img: "/images/sample.jpg",
    }

    const result = collectionSchema.safeParse(data);
    expect(result.success).toBe(true);
    if(result.success) {
      expect(result.data.category).toEqual([]);
    }
  });
});