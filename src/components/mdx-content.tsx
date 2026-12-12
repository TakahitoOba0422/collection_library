
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";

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
      className="h-auto max-w-full rounded-lg"
    />
  );
}

export function MDXContent({ source }: Props) {
  return (
    <article className="max-w-none">
      <MDXRemote
        source={source}
        components={{
          img: MdxImage,
        }}
      />
    </article>
  );
}
