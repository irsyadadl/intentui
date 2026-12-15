"use client"

import { ArrowUpRightIcon, MagnifyingGlassIcon } from "@heroicons/react/20/solid"
import { usePathname } from "next/navigation"
import {
  Menu as PrimitiveMenu,
  MenuItem as PrimitiveMenuItem,
  MenuTrigger as PrimitiveMenuTrigger,
} from "react-aria-components/Menu"
import { Popover } from "react-aria-components/Popover"
import { twJoin } from "cn"
import { Button } from "@/components/ui/button"
import { Link } from "react-aria-components/Link"
import { tissueButton } from "@/lib/utils"
import { IconBrandDiscord, IconBrandGithub, IconBrandX } from "@intentui/icons"
import { BrandIntentuiIcon } from "@/components/icons/brand-intentui-icon"

const menus = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Docs",
    section: "/docs",
    href: "/docs/getting-started/introduction",
  },
  {
    label: "Components",
    href: "/components",
  },
  {
    label: "Blocks",
    href: "/blocks",
  },
  {
    label: "Sponsor",
    href: "/sponsor",
  },
  {
    label: "Showcase",
    href: "/showcase",
  },
  {
    label: "Colors",
    href: "/colors",
  },
  {
    label: "Themes",
    href: "https://design.intentui.com/themes",
    target: "_blank",
  },
  {
    label: "Design.",
    href: "https://design.intentui.com/?utm_source=intentui&utm_medium=navigation&utm_campaign=mobile_nav",
    target: "_blank",
  },
]

export function ResponsiveNavigation({ setOpen }: { setOpen: (open: boolean) => void }) {
  const pathname = usePathname()
  const [, section, subsection] = pathname.split("/")
  const activeSection =
    section === "docs" && subsection === "components" ? "/components" : `/${section}`

  return (
    <div className="sticky top-0 z-40 flex items-center justify-between bg-background px-3 py-2 lg:hidden">
      <Link href="/" className="flex items-center gap-x-2 font-medium tracking-tight">
        <BrandIntentuiIcon className="size-6 shrink-0" />
        Intent <span className="text-muted-foreground">UI</span>
      </Link>
      <div className="flex items-center gap-x-1">
        <Button aria-label="Search" onPress={() => setOpen(true)} intent="plain" size="sq-sm">
          <MagnifyingGlassIcon />
        </Button>
        <PrimitiveMenuTrigger>
          <Button
            size="sq-sm"
            intent="plain"
            className="-mr-1 group outline-hidden focus-visible:ring-offset-zinc-900"
          >
            <div className="relative flex h-8 w-(--width) items-center justify-center [--width:--spacing(4.5)]">
              <div className="relative size-(--width) [--bar:var(--color-foreground)]">
                <span
                  className={twJoin(
                    "absolute start-0 block h-0.5 w-(--width) bg-(--bar) transition-all duration-150 ease-out motion-reduce:transition-none",
                    "group-pressed:top-[0.4rem] group-pressed:-rotate-45 top-1"
                  )}
                />
                <span
                  className={twJoin(
                    "absolute start-0 block h-0.5 w-(--width) bg-(--bar) transition-all duration-150 ease-out motion-reduce:transition-none",
                    "group-pressed:top-[0.4rem] group-pressed:rotate-45 top-[--spacing(2.6)]"
                  )}
                />
              </div>
              <span className="sr-only">Toggle Menu</span>
            </div>
          </Button>
          <Popover
            placement="bottom"
            offset={4}
            className={twJoin([
              "flex h-dvh flex-col overflow-hidden bg-background outline-hidden",
              "entering:fade-in entering:animate-in entering:duration-200 entering:ease-out",
              "exiting:fade-out exiting:animate-out exiting:ease-out",
              "placement-bottom:entering:slide-in-from-top-1",
              "placement-bottom:exiting:slide-out-to-top-1",
              "isolate z-50 w-full px-1 pt-2.5 pb-[max(0.25rem,env(safe-area-inset-bottom))]",
            ])}
            containerPadding={0}
          >
            <PrimitiveMenu
              className="flex min-h-0 flex-col overflow-y-auto outline-hidden"
              aria-label="Menu"
            >
              {menus.map((menu) => {
                const active = activeSection === (menu.section ?? menu.href)
                return (
                  <PrimitiveMenuItem
                    key={menu.label}
                    textValue={menu.label}
                    href={menu.href}
                    target={menu.target}
                    aria-current={
                      active ? (pathname === menu.href ? "page" : "location") : undefined
                    }
                    className={twJoin(
                      "hover:bg-secondary focus-visible:bg-secondary outline-hidden flex items-center gap-2 w-full rounded-lg px-4 py-2 text-xl font-medium",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {menu.label}
                    {menu.target === "_blank" && (
                      <ArrowUpRightIcon aria-hidden className="size-4 ml-auto" />
                    )}
                  </PrimitiveMenuItem>
                )
              })}
            </PrimitiveMenu>
            <div className="mt-auto grid shrink-0 grid-cols-3 gap-x-2 py-4 pl-4 pr-3">
              <Link
                target="_blank"
                className={tissueButton({ isCircle: false })}
                href="https://discord.com/invite/DYmVJ66JUD"
              >
                <IconBrandDiscord />
                Discord
              </Link>
              <Link
                target="_blank"
                className={tissueButton({ isCircle: false })}
                href="https://x.com/intentui?_intent=follow"
              >
                <IconBrandX />X
              </Link>
              <Link
                target="_blank"
                className={tissueButton({ isCircle: false })}
                href="https://github.com/irsyadadl/intentui"
              >
                <IconBrandGithub />
                Github
              </Link>
            </div>
          </Popover>
        </PrimitiveMenuTrigger>
      </div>
    </div>
  )
}
