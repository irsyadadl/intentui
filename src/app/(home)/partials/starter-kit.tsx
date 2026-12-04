"use client"

import { frameworks } from "@/components/docs/framework-guides"
import { PageContainer } from "@/components/page-container"
import { Link } from "@/components/ui/link"
import { Text } from "@/components/ui/text"
import { SectionDescription, SectionHeader, SectionTitle } from "@/components/section-header"

export function StarterKit() {
  return (
    <>
      <div className="border-page border-y">
        <PageContainer>
          <SectionHeader>
            <SectionTitle>Starter kit</SectionTitle>
            <SectionDescription>
              A preconfigured project setup that includes everything you need to start building and
              shipping faster with Intent UI.
            </SectionDescription>
          </SectionHeader>
        </PageContainer>
      </div>
      <PageContainer>
        <div className="border-page border-x">
          <div className="grid grid-cols-1 divide-x divide-y divide-page *:p-6 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
            {frameworks.map((item) => (
              <Link
                className="flex flex-col gap-y-4 hover:bg-secondary/50"
                href={item.href}
                key={item.name}
              >
                <div className="flex gap-x-3">
                  <item.logo className="size-6 shrink-0" />
                  <span>{item.name}</span>
                </div>
                <Text>{item.description}</Text>
              </Link>
            ))}
          </div>
        </div>
      </PageContainer>
    </>
  )
}
