import { SponsorPlan } from "@/app/(app)/sponsor/sponsor-plan"
import { DesignIntentui } from "@/app/(home)/partials/design-intentui"
import { Header, HeaderInner, HeaderTitle } from "@/components/header"
import { JsonLd } from "@/components/json-ld"
import { app } from "@/config/app"
import { createMetadata } from "@/lib/metadata"
import { Stats } from "@/app/(app)/sponsor/stats"
import { PageContainer } from "@/components/page-container"

export const metadata = createMetadata({
  title: "Sponsor",
  description:
    "Your support helps keep Intent UI growing with new components, ongoing improvements, and maintenance.",
  path: "/sponsor",
  keywords: [
    "sponsor",
    "support",
    "donate",
    "contribute",
    "open source",
    "intent ui sponsor",
    "intent ui",
    "intentui",
  ],
})
export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: app.url },
      { "@type": "ListItem", position: 2, name: "Sponsor", item: `${app.url}/sponsor` },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header>
        <HeaderInner>
          <HeaderTitle>Building the future of Intent UI, together.</HeaderTitle>
        </HeaderInner>
      </Header>
      <div className="border-t border-page">
        <PageContainer>
          <div className="border-x p-6 border-page">
            <Stats />
          </div>
        </PageContainer>
      </div>
      <SponsorPlan />
      <DesignIntentui />
    </>
  )
}
