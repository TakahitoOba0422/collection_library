import { getAllCollections } from "@/lib/collections";
import { CollectionsList  } from "@/components/collections-list/collections-list";

export default function Home() {
  const collections = getAllCollections();

  return (
    <main>
      <h1>Collection Library</h1>
      <CollectionsList collections={collections} />
    </main>
  );
}
