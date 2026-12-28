import { Aside } from "@/components/docs/aside"
import { PageContainer } from "@/components/page-container"
import { Footer } from "@/components/docs/footer"
import { Navigation } from "@/components/navigation"
import { DocsNavigation } from "@/components/docs-navigation"

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="sm:dark:bg-zinc-950 [--docs-nav-height:53px] lg:[--docs-nav-height:61px]">
      <div className="sticky top-0 z-40 bg-background lg:contents">
        <Navigation />
        <DocsNavigation />
      </div>
      <PageContainer>
        <div className="relative flex w-full flex-auto justify-center xl:border-x xl:border-border/80">
          <div className="hidden lg:relative lg:block lg:flex-none">
            <Aside />
          </div>
          <div className="w-full min-w-0">
            {children}
            <Footer />
          </div>
        </div>
      </PageContainer>
    </div>
  )
}
