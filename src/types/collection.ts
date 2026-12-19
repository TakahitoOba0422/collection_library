export type Collection = {
  slug: string;
  name: string;
  img: string;
  artist?: string;
  brand?: string;
  release?: string;
  category: string[];
};

export type CollectionDetail = Collection & {
  description: string;
};
