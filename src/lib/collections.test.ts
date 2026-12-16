import { describe, it, expect, vi, beforeEach } from "vitest";
import fs from "node:fs";
import { getAllCollections } from "./collections";

beforeEach(() => {
  vi.resetAllMocks();
});

vi.mock("node:fs");

describe("getAllCollections", () => {
  it("コレクション一覧を取得できる", () => {
    vi.mocked(fs.readdirSync).mockReturnValue([
      "0001-sample.mdx",
    ] as never);

    vi.mocked(fs.readFileSync).mockReturnValue(`---
slug: sample
name: サンプル
img: /images/sample.jpg
category:
  - figure
---
サンプルの説明文
`);

    const result = getAllCollections();

    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("sample");
    expect(result[0].name).toBe("サンプル");
  });

  it("コレクション一覧から複数mdxを取得できる", () => {
    vi.mocked(fs.readdirSync).mockReturnValue([
      "0001-sample.mdx",
      "0002-sample.mdx"
    ] as never);

    vi.mocked(fs.readFileSync)
  .mockReturnValueOnce(`---
slug: sample
name: サンプル
img: /images/sample.jpg
category:
  - figure
---
サンプルの説明文
`)
  .mockReturnValueOnce(`---
slug: sample-2
name: サンプル2
img: /images/sample-2.jpg
category:
  - figure
---
サンプル2の説明文
`);

    const result = getAllCollections();

    expect(result).toHaveLength(2);
    expect(result[0].slug).toBe("sample");
    expect(result[0].name).toBe("サンプル");
    expect(result[1].slug).toBe("sample-2");
    expect(result[1].name).toBe("サンプル2");
  });

  it("mdx以外のファイルを除外する", () => {
    vi.mocked(fs.readdirSync).mockReturnValue([
      "0001-sample.md",
      "0001-sample.jpg",
      "0001-sample.txt",
    ] as never);

    const result = getAllCollections();

    expect(result).toHaveLength(0);
  });

  it("mdxが0件の場合空配列を返す", () => {
    vi.mocked(fs.readdirSync).mockReturnValue([
    ] as never);

    const result = getAllCollections();

    expect(result).toEqual([]);
  });

  it("Frontmatterが不正な場合、エラーになる", () => {
    vi.mocked(fs.readdirSync).mockReturnValue([
      "0001-sample.mdx",
    ] as never);

    vi.mocked(fs.readFileSync).mockReturnValue(`---
slug: 123
name: サンプル
img: /images/sample.jpg
category:
  - figure
---
サンプルの説明文
`);

    expect(() => getAllCollections()).toThrow();
  });
});
