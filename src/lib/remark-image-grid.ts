import type { Root, Paragraph } from "mdast";

export function remarkImageGrid() {
  return (tree: Root) => {
    const newChildren: Root["children"] = [];

    let imageGroup: Paragraph[] = [];

    const flushImageGroup = () => {
      if (imageGroup.length === 0) return;

      newChildren.push({
        type: "mdxJsxFlowElement",
        name: "div",
        attributes: [
          {
            type: "mdxJsxAttribute",
            name: "className",
            value: "grid grid-cols-1 gap-5 md:grid-cols-2",
          },
        ],
        children: imageGroup,
      });

      imageGroup = [];
    };

    for (const node of tree.children) {
      if (node.type === "paragraph") {
        const images = node.children.filter((child) => child.type === "image");

        const isImageOnly =
          images.length > 0 &&
          node.children.every(
            (child) =>
              child.type === "image" ||
              (child.type === "text" && child.value.trim() === "")
          );

        if (isImageOnly) {
          for (const image of images) {
            imageGroup.push({
              ...node,
              children: [image],
            });
          }
          continue;
        }
      }

      flushImageGroup();
      newChildren.push(node);
    }

    flushImageGroup();
    tree.children = newChildren;
  };
}
