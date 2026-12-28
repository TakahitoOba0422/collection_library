import { describe, expect, it } from "vitest";
import type { Root, Paragraph, Image } from "mdast";
import { remarkImageGrid } from "./remark-image-grid";

function createImage(src: string): Image {
  return {
    type: "image",
    url: src,
    alt: "test image",
  };
}

function createParagraph(...children: Paragraph["children"]): Paragraph {
  return {
    type: "paragraph",
    children,
  };
}

function transform(tree: Root) {
  remarkImageGrid()(tree);
  return tree;
}

describe("remarkImageGrid", () => {
  it("画像だけの段落をGridで囲む", () => {
    const tree: Root = {
      type: "root",
      children: [createParagraph(createImage("/image1.webp"))],
    };

    const result = transform(tree);
    const grid = result.children[0];

    expect(grid.type).toBe("mdxJsxFlowElement");

    if (grid.type !== "mdxJsxFlowElement") return;

    expect(grid.name).toBe("div");
    expect(grid.attributes).toContainEqual({
      type: "mdxJsxAttribute",
      name: "className",
      value: "grid grid-cols-1 gap-5 md:grid-cols-2",
    });
    expect(grid.children).toHaveLength(1);
  });

  it("連続した画像を1つのGridにまとめる", () => {
    const tree: Root = {
      type: "root",
      children: [
        createParagraph(createImage("/image1.webp")),
        createParagraph(createImage("/image2.webp")),
        createParagraph(createImage("/image3.webp")),
      ],
    };

    const result = transform(tree);

    expect(result.children).toHaveLength(1);

    const grid = result.children[0];

    expect(grid.type).toBe("mdxJsxFlowElement");

    if (grid.type !== "mdxJsxFlowElement") return;

    expect(grid.children).toHaveLength(3);
  });

  it("画像以外の段落でGridを区切る", () => {
    const textParagraph = createParagraph({
      type: "text",
      value: "説明文",
    });

    const tree: Root = {
      type: "root",
      children: [
        createParagraph(createImage("/image1.webp")),
        textParagraph,
        createParagraph(createImage("/image2.webp")),
      ],
    };

    const result = transform(tree);

    expect(result.children).toHaveLength(3);
    expect(result.children[0].type).toBe("mdxJsxFlowElement");
    expect(result.children[1]).toEqual(textParagraph);
    expect(result.children[2].type).toBe("mdxJsxFlowElement");
  });

  it("空白のテキストノードがあっても画像をGrid化する", () => {
    const tree: Root = {
      type: "root",
      children: [
        createParagraph(
          createImage("/image1.webp"),
          {
            type: "text",
            value: " ",
          },
          createImage("/image2.webp")
        ),
      ],
    };

    const result = transform(tree);
    const grid = result.children[0];

    expect(grid.type).toBe("mdxJsxFlowElement");

    if (grid.type !== "mdxJsxFlowElement") return;

    expect(grid.children).toHaveLength(2);
  });

  it("画像のない段落ではGridを生成しない", () => {
    const paragraph = createParagraph({
      type: "text",
      value: "通常の文章",
    });

    const tree: Root = {
      type: "root",
      children: [paragraph],
    };

    const result = transform(tree);

    expect(result.children).toEqual([paragraph]);
  });
});
