import { Blocks } from "@/app/(home)/partials/blocks"
import { Components } from "@/app/(home)/partials/components"
import { Cta } from "@/app/(home)/partials/cta"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { PageContainer } from "@/components/page-container"
import { createMetadata } from "@/lib/metadata"
import { Hero } from "./partials/hero"
import { Playground } from "./partials/playground"
import { OpenSource } from "./partials/open-source"
import { OtherResources } from "@/app/(home)/partials/other-resources"
import { FrameworkGuides } from "@/components/docs/framework-guides"
import { SectionHeader, SectionTitle } from "@/components/section-header"

export const metadata = createMetadata({
  title: "Intent UI",
  description:
    "Copy and paste accessible React components built on React Aria and Tailwind CSS. 87+ production-ready components for Next.js and Laravel.",
  path: "/",
  image: null,
  keywords: [
    "react components",
    "ui library",
    "react aria",
    "tailwind css",
    "accessible components",
    "next.js ui",
    "laravel ui",
    "intent ui",
    "intentui",
  ],
})
export default function Page() {
  return (
    <div className="relative flex min-h-svh flex-col overflow-clip">
      <Navigation />
      <Hero />
      <Playground />
      <div className="border-page border-b">
        <Blocks />
      </div>
      <>
        <div>
          <Components />
          <OtherResources />

          <div className="border-page border-t">
            <PageContainer>
              <SectionHeader className="bg-background">
                <SectionTitle className="mt-12">
                  Start your next project with the framework you love.
                </SectionTitle>
              </SectionHeader>
              <div className="border-page sm:border-x pb-6 sm:pb-2 sm:p-2">
                <FrameworkGuides className="lg:mx-0 mt-0 *:pb-0 **:data-[slot=list-framework-item]:sm:w-60 **:data-[slot=list-framework-logo]:sm:h-54" />
              </div>
            </PageContainer>
          </div>
          <Cta />

          <div className="border-page border-t">
            <PageContainer>
              <div className="border-page border-x">
                <OpenSource />
              </div>
            </PageContainer>
          </div>
        </div>
      </>
      <Footer />
    </div>
  )
}
