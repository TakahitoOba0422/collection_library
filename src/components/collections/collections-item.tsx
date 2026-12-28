import Link from "next/link";
import Image from "next/image";
import type { Collection } from "@/types/collection";

type Props = {
  collection: Collection;
};

export default function CollectionItem({ collection }: Props) {
  return (
    <li>
      <Link href={`/collections/${collection.slug}`}>
        <div>
          <Image
            src={collection.img}
            alt={collection.name}
            width={300}
            height={300}
            className="aspect-square w-full object-cover transition group-hover:opacity-90"
          />

          <h2 className="mt-2 text-base font-medium text-foreground">
            {collection.name}
          </h2>
        </div>
      </Link>
    </li>
  );
}
