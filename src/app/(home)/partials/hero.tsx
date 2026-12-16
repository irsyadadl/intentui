"use client"

import { PageContainer } from "@/components/page-container"
import { buttonStyles } from "@/components/ui/button"
import { Link } from "@/components/ui/link"
import { app } from "@/config/app"
import { tissueButton } from "@/lib/utils"

export function Hero() {
  return (
    <div className="relative isolate overflow-hidden border-page border-b">
      <PageContainer>
        <div className="border-page sm:border-x pb-16 sm:px-6 sm:pb-24 pt-36 sm:pt-52 bg-background">
          <div className="text-left">
            <h1 className="mt-4 mb-4 max-w-xl pb-1 font-medium text-[2rem]/[1.3] sm:text-[2.2rem]/[1.25] text-foreground tracking-tight lg:mb-6">
              Build better interfaces with accessible, beautifully crafted components.
            </h1>
            <div className="max-w-2xl space-y-4 text-base text-muted-foreground leading-relaxed md:leading-relaxed lg:text-base [&_strong]:font-normal [&_strong]:text-foreground">
              <p>
                <strong>{app.name}</strong> is a collection of accessible React components built
                with <strong>React Aria Components</strong> and styled with{" "}
                <strong>Tailwind CSS</strong>.
              </p>
              <p>
                Copy and paste components directly into your project, customize them to fit your
                design, and make them entirely your own.
              </p>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-x-2">
            <Link className={tissueButton()} href="/docs/getting-started/installation">
              Get started
            </Link>
            <Link
              className={buttonStyles({
                size: "lg",
                isCircle: true,
                intent: "outline",
                className: "shadow-none",
              })}
              href="https://design.intentui.com/?utm_source=intentui.com&utm_medium=referral&utm_campaign=homepage&utm_content=hero"
            >
              Design.
            </Link>
          </div>
        </div>
      </PageContainer>
    </div>
  )
}
