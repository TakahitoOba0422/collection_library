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
            width={400}
            height={400}
          />

          <h2>{collection.name}</h2>

          {collection.artist && (
            <p>Artist: {collection.artist}</p>
          )}

          {collection.brand && (
            <p>Brand: {collection.brand}</p>
          )}

          <div>
            {collection.category.map((category) => (
              <span key={category}>
                {category}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </li>
  )
}