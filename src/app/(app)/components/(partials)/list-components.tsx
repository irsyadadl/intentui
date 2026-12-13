import Link from "next/link"
import { Header, HeaderInner, HeaderTitle } from "@/components/header"
import { PageContainer } from "@/components/page-container"
import menus from "@/components-search.json"

const components = menus[3]?.children.flatMap((section) =>
  "children" in section ? section.children : []
)

export function ListComponents() {
  return (
    <>
      <Header>
        <HeaderInner>
          <HeaderTitle>Explore the entire collection of 90+ components.</HeaderTitle>
        </HeaderInner>
      </Header>

      <div className="border-page border-t">
        <PageContainer>
          <ul
            aria-label="Components"
            className="grid border-page/50 grid-cols-2 gap-px border-x bg-page lg:grid-cols-6"
          >
            {components?.map(({ slug, title }) => (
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
    </>
  )
}
