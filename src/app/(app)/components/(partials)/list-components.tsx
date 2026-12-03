"use client"

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Autocomplete, useFilter } from "react-aria-components/Autocomplete"
import { GridList, GridListItem } from "react-aria-components/GridList"
import { Header, HeaderDescription, HeaderInner, HeaderTitle } from "@/components/header"
import { PageContainer } from "@/components/page-container"
import { useTheme } from "@/components/theme-provider"
import { Input, InputGroup } from "@/components/ui/input"
import { Keyboard } from "@/components/ui/keyboard"
import { SearchField } from "@/components/ui/search-field"
import { Text } from "@/components/ui/text"
import menus from "@/components-search.json"

const components = menus[3]
const allChildren = (components?.children ?? []).flatMap((s: any) => s?.children ?? [])

function ComponentThumbnail({
  name,
  title,
  suffix,
}: {
  name: string
  title: string
  suffix: string
}) {
  const src = `/images/thumbnails/${name}${suffix}.png`
  const [hasError, setHasError] = useState(false)

  useEffect(() => setHasError(false), [src])

  if (hasError) {
    return (
      <div
        aria-hidden="true"
        data-slot="component-thumbnail-placeholder"
        className="grid aspect-[59/40] w-full place-items-center rounded-lg border border-page bg-white dark:bg-[#1b1a1d] px-6 text-center shadow-xs relative"
      >
        <span aria-hidden className="left-6 absolute bg-page/50 h-full w-px" />
        <span aria-hidden className="right-6 absolute bg-page/50 h-full w-px" />
        <span aria-hidden className="bottom-6 absolute bg-page/50 h-px w-full" />
        <span aria-hidden className="top-6 absolute bg-page/50 h-px w-full" />
        <span className="text-sm text-foreground">{title}</span>
      </div>
    )
  }

  return (
    <Image
      width={708}
      className="rounded-lg border border-page shadow-xs"
      height={480}
      src={src}
      alt={title}
      onError={() => setHasError(true)}
    />
  )
}

export function ListComponents() {
  const { contains } = useFilter({ sensitivity: "base" })
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const isEditable = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false
      const tag = el.tagName
      const editable = el.getAttribute("contenteditable")
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        editable === "true" ||
        el.closest("[role='textbox']") !== null
      )
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const cmdF = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f"
      const plainF =
        e.key.toLowerCase() === "f" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey
      if ((cmdF || plainF) && !isEditable(e.target)) {
        if (cmdF) e.preventDefault()
        inputRef.current?.focus()
        inputRef.current?.select?.()
      }
    }
    window.addEventListener("keydown", onKeyDown, { capture: true })
    return () => window.removeEventListener("keydown", onKeyDown, { capture: true } as any)
  }, [])

  return (
    <Autocomplete filter={contains}>
      <Header>
        <HeaderInner>
          <HeaderTitle>Components</HeaderTitle>
          <HeaderDescription>
            Explore 80+ accessible UI components powered by react aria components, easy to customize
            and ready for production.
          </HeaderDescription>
          <SearchField className="mt-6 font-normal sm:max-w-2xs" aria-label="Search components">
            <InputGroup>
              <MagnifyingGlassIcon />
              <Input ref={inputRef} className="bg-overlay" placeholder="Search components" />
              <Keyboard>f</Keyboard>
            </InputGroup>
          </SearchField>
        </HeaderInner>
      </Header>

      <div className="border-page border-t">
        <PageContainer>
          <div className="border-page sm:border-x">
            <GridList
              aria-label="Components"
              layout="grid"
              className="grid grid-cols-1 gap-8 py-6 sm:grid-cols-2 sm:gap-px sm:bg-page sm:py-0 lg:grid-cols-4"
              renderEmptyState={() => (
                <div className="p-6 bg-muted col-span-full">
                  <Text className="text-foreground">
                    No results found. Try searching for something else!
                  </Text>
                </div>
              )}
            >
              {allChildren.map((item: any) => {
                const name = item.slug.match(/([^/]+)\/?$/)?.[1] ?? ""
                const suffix = mounted && resolvedTheme === "dark" ? "-dark" : ""
                return (
                  <GridListItem
                    textValue={`${item.slug} ${item.title}`}
                    key={item.slug}
                    className="group flex cursor-pointer flex-col outline-hidden hover:opacity-80 sm:bg-background"
                    href={item.slug}
                  >
                    <div className="mb-3 lg:mb-0 lg:p-6">
                      <ComponentThumbnail name={name} title={item.title} suffix={suffix} />
                    </div>
                    <span className="border-page font-medium sm:py-3 sm:px-6 sm:text-sm lg:border-t lg:bg-background">
                      {item.title}
                    </span>
                  </GridListItem>
                )
              })}

              <GridListItem textValue="Space" className="hidden xl:block sm:bg-background" />
              <GridListItem textValue="Space" className="hidden xl:block sm:bg-background" />
              <GridListItem textValue="Space" className="hidden xl:block sm:bg-background" />
            </GridList>
          </div>
        </PageContainer>
      </div>
    </Autocomplete>
  )
}
