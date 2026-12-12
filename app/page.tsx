
import Link from "next/link";
import Image from "next/image";
import { getAllCollections } from "@/lib/collections";

export default function Home() {
  const collections = getAllCollections();

  return (
    <main>
      <h1>Collection Library</h1>

      <div>
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={`/collections/${collection.slug}`}
          >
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
        ))}
      </div>
    </main>
  );
}
