import { MDXRemote } from "next-mdx-remote/rsc";
import { remarkImageGrid } from "@/lib/remark-image-grid";
import { CommonImage } from "@/components/shared/common-image";

type Props = {
  source: string;
};

type MdxImageProps = {
  src?: string;
  alt?: string;
};

function MdxImage({ src, alt }: MdxImageProps) {
  if (!src) return null;

  return (
    <CommonImage
      src={src}
      alt={alt ?? ""}
      width={1200}
      height={1200}
      className="h-auto w-full max-w-full"
    />
  );
}

export function MDXContent({ source }: Props) {
  return (
    <article className="max-w-none [&>*]:mt-3">
      <MDXRemote
        source={source}
        components={{
          MdxImage,
          img: MdxImage,
        }}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkImageGrid],
          },
        }}
      />
    </article>
  );
}
