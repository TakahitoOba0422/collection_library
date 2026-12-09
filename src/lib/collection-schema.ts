
import { z } from "zod";

export const collectionSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  img: z.string().startsWith("/images/"),
  artist: z.string().optional(),
  brand: z.string().optional(),
  release: z.string().optional(),
  category: z.array(z.string()).default([]),
});

export type CollectionFrontmatter = z.infer<
  typeof collectionSchema
>;
