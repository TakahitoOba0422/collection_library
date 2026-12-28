import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { remarkImageGrid } from "@/lib/remark-image-grid";

type Props = {
  source: string;
};

type MdxImageProps = {
  src?: string;
  alt?: string;
};

function MdxImage({ src, alt }: MdxImageProps) {
  if (!src) {
    return null;
  }

  return (
    <Image
      src={src}
      alt={alt ?? ""}
      width={1200}
      height={800}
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
