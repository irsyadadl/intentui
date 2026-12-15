import { transformerMetaHighlight } from "@shikijs/transformers"
import { rehypeCodeDefaultOptions, remarkHeading, remarkImage } from "fumadocs-core/mdx-plugins"
import { defineConfig } from "fumadocs-mdx/config"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypeSlug from "rehype-slug"
import { app } from "@/config/app"

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      inline: "tailing-curly-colon",
      themes: app.editorThemes,
      defaultLanguage: "tsx",
      transformers: [...(rehypeCodeDefaultOptions.transformers ?? []), transformerMetaHighlight()],
    },
    remarkPlugins: [[remarkHeading, { generateToc: true }], remarkImage],
    rehypePlugins: (plugins) => [
      ...plugins.slice(0, -1),
      rehypeSlug,
      ...plugins.slice(-1),
      // Keep Fumadocs' TOC export before autolinking so TOC titles stay plain.
      [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["heading-anchor"] } }],
    ],
  },
})
