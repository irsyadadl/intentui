import { loader } from "fumadocs-core/source"
import { pageSchema } from "fumadocs-core/source/schema"
import { defineCollections, defineDocs } from "fumadocs-mdx/macro"
import { z } from "zod"

export const docs = defineDocs({
  dir: "src/content/docs",
  docs: {
    async: false,
    schema: pageSchema.extend({
      title: z.string(),
      description: z.string(),
      references: z.array(z.string()).optional(),
      status: z.string().optional(),
    }),
  },
})

export const blog = defineCollections({
  type: "doc",
  dir: "src/content/blog",
  async: false,
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date(),
    author: z.string().optional(),
  }),
})

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
})
