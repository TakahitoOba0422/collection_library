import { notFound } from "next/navigation";
import { getAllCollections, getCollectionBySlug } from "@/lib/collections";
import { MDXContent } from "@/components/shared/mdx-content";
import { CommonImage } from "@/components/shared/common-image";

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

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <CommonImage
            src={collection.img}
            alt={collection.name}
            width={800}
            height={800}
            className="h-auto w-full object-cover"
          />
        </div>

        <div>
          <h1 className="mb-4 text-2xl font-bold">{collection.name}</h1>

          {collection.artist && (
            <p className="mb-2">Artist: {collection.artist}</p>
          )}

          {collection.brand && (
            <p className="mb-2">Brand: {collection.brand}</p>
          )}

          {collection.release && (
            <p className="mb-2">Release: {collection.release}</p>
          )}

          {collection.category.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {collection.category.map((category) => (
                <span
                  key={category}
                  className="rounded bg-gray-100 dark:bg-gray-800 px-3 py-1 text-sm"
                >
                  {category}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <section className="mt-10">
        <MDXContent source={collection.description} />
      </section>
    </main>
  );
}
