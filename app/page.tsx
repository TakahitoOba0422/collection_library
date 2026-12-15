import { getAllCollections } from "@/lib/collections";
import { CollectionsList  } from "@/components/collections/collections-list";

export default function Home() {
  const collections = getAllCollections();

  return (
    <main>
      <CollectionsList collections={collections} />
    </main>
  );
}
