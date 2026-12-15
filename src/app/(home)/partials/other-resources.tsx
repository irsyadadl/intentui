"use client"

import { Link } from "@/components/ui/link"
import { buttonStyles } from "@/components/ui/button"
import { PageContainer } from "@/components/page-container"
import { SectionDescription, SectionHeader, SectionTitle } from "@/components/section-header"
import { tissueButton } from "@/lib/utils"

export function OtherResources() {
  return (
    <>
      <div className="border-page border-y">
        <PageContainer>
          <SectionHeader className="bg-background">
            <SectionTitle className="mt-12">
              Go beyond individual components with tools and resources to build complete
              applications.
            </SectionTitle>
          </SectionHeader>
        </PageContainer>
      </div>
      <PageContainer className="px-0">
        <div className="grid *:py-6 *:px-6 gap-px bg-page *:bg-background grid-cols-1 lg:grid-cols-2 border-page/50 lg:border-x">
          <div className="flex flex-col">
            <div className="flex-1">
              <SectionTitle className="max-w-sm" level={3}>
                Build faster with ready-made resources
              </SectionTitle>
              <SectionDescription className="mt-4">
                Explore over 1,000 ready-to-use resources, including components, blocks, patterns,
                templates, and starter kits. Find the right starting point for your project and make
                it your own.
              </SectionDescription>
            </div>
            <div className="flex gap-x-2 mt-16">
              <Link
                className={tissueButton()}
                href="https://design.intentui.com/blocks?utm_source=intentui.com&utm_medium=referral&utm_campaign=cta"
              >
                Browse blocks
              </Link>
              <Link
                className={buttonStyles({
                  size: "lg",
                  isCircle: true,
                  intent: "outline",
                })}
                href="https://design.intentui.com/templates?utm_source=intentui.com&utm_medium=referral&utm_campaign=cta"
              >
                Get templates
              </Link>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex-1">
              <SectionTitle className="max-w-sm" level={3}>
                Build better rich text experiences
              </SectionTitle>
              <SectionDescription className="mt-4">
                A fully open-source rich text editor built on Lexical. Install it with a single
                command, customize every detail, and bring a seamless editing experience to your
                application.
              </SectionDescription>
            </div>
            <div className="flex gap-x-2 mt-16">
              <Link href="/editor" target="_blank" className={tissueButton()}>
                Get started
              </Link>
              <Link
                href="https://github.com/intentui/editor"
                target="_blank"
                className={buttonStyles({ size: "lg", isCircle: true, intent: "outline" })}
              >
                View source
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  )
}
