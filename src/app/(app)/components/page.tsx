import type { Metadata } from "next"
import { DesignIntentui } from "@/app/(home)/partials/design-intentui"
import { JsonLd } from "@/components/json-ld"
import { app } from "@/config/app"
import { createMetadata } from "@/lib/metadata"
import { Header, HeaderInner, HeaderTitle } from "@/components/header"
import { PageContainer } from "@/components/page-container"
import Link from "next/link"
import menus from "@/components-search.json"

const listComponents = menus[3]?.children.flatMap((section) =>
  "children" in section ? section.children : []
)

export const metadata: Metadata = createMetadata({
  title: "Components",
  description:
    "Explore 80+ accessible UI components built on React Aria, fully customizable and production ready, with consistent patterns for fast, polished interfaces.",
  path: "/components",
  keywords: [
    "react components",
    "ui components",
    "react aria components",
    "tailwind css components",
    "accessible components",
    "next.js components",
    "intent ui",
    "intentui",
  ],
})

const components = menus[3]
const allChildren = (components?.children ?? []).flatMap((s: any) => s?.children ?? [])

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Intent UI Components",
        description:
          "Explore 80+ accessible UI components built on React Aria, fully customizable and production ready.",
        url: `${app.url}/components`,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: allChildren.length,
          itemListElement: allChildren.map((item: any, index: number) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.title,
            url: `${app.url}${item.slug}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: app.url },
          { "@type": "ListItem", position: 2, name: "Components", item: `${app.url}/components` },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header>
        <HeaderInner>
          <HeaderTitle>
            Explore the entire collection <br /> of 90+ components.
          </HeaderTitle>
        </HeaderInner>
      </Header>

      <div className="border-t">
        <PageContainer>
          <ul
            aria-label="Components"
            className="grid grid-cols-2 gap-px border-x border-border/20 bg-border lg:grid-cols-6"
          >
            {listComponents?.map(({ slug, title }) => (
              <li key={slug} className="bg-background hover:bg-muted">
                <Link href={slug} className="block font-medium sm:text-sm py-4 px-6">
                  {title}
                </Link>
              </li>
            ))}
            <li aria-hidden="true" className="hidden bg-background xl:col-span-3 xl:block" />
          </ul>
        </PageContainer>
      </div>
      <DesignIntentui />
    </>
  )
}
