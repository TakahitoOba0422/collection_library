
import { notFound } from "next/navigation";
import Image from "next/image";
import { getAllCollections, getCollectionBySlug } from "@/lib/collections";
import { MDXContent } from "@/components/mdx-content";
export const instant = false;

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  const collections = getAllCollections();

  return collections.map((collection) => ({
    slug: collection.slug,
  }));
}

export default async function CollectionDetailPage({
  params,
}: Props) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  return (
    <main>
      <div>
        <div>
          <Image
            src={collection.img}
            alt={collection.name}
            width={800}
            height={800}
          />
        </div>

        <div>
          <h1>
            {collection.name}
          </h1>

          {collection.artist && (
            <p>
              Artist: {collection.artist}
            </p>
          )}

          {collection.brand && (
            <p>
              Brand: {collection.brand}
            </p>
          )}

          {collection.release && (
            <p>
              Release: {collection.release}
            </p>
          )}

          <div>
            {collection.category.map((category) => (
              <span key={category}>
                {category}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section>
        <MDXContent source={collection.description} />
      </section>
    </main>
  );
}
