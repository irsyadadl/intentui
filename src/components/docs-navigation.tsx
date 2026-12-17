"use client"

import { Button } from "@/components/ui/button"
import { ChevronDownIcon } from "@heroicons/react/20/solid"
import { Menu, MenuItem, MenuTrigger } from "@/components/ui/menu"
import { app } from "@/config/app"
import { Badge } from "@/components/ui/badge"
import { Aside } from "@/components/docs/aside"
import { useState } from "react"
import { Sheet, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Logo } from "@/components/logo"

export function DocsNavigation() {
  const [open, setOpen] = useState(false)
  return (
    <div className="lg:hidden flex border-y py-1 px-2 items-center justify-between border-page">
      <SheetTrigger isOpen={open} onOpenChange={setOpen}>
        <Button
          aria-label="Toggle menu"
          size="sm"
          intent="plain"
          className="pressed:bg-transparent outline-hidden -ml-1 [--btn-icon:var(--color-foreground)]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M2 7.25C2 6.83579 2.33579 6.5 2.75 6.5H21.25C21.6642 6.5 22 6.83579 22 7.25C22 7.66421 21.6642 8 21.25 8H2.75C2.33579 8 2 7.66421 2 7.25ZM2 16.75C2 16.3358 2.33579 16 2.75 16H14.25C14.6642 16 15 16.3358 15 16.75C15 17.1642 14.6642 17.5 14.25 17.5H2.75C2.33579 17.5 2 17.1642 2 16.75Z"
              fill="currentColor"
            />
          </svg>
        </Button>
        <Sheet
          position="left"
          isFloat
          className="w-[min(22rem,80vw)] dark:data-[float=true]:ring-page bg-background sm:max-w-88 **:data-[slot=dialog]:h-full **:data-[slot=dialog]:max-h-full [--visual-viewport-vertical-padding:0px]"
          overlay={{
            className: "backdrop-blur-xs",
          }}
        >
          <SheetHeader className="flex justify-between gap-x-2">
            <SheetTitle className="flex items-center gap-x-3">
              <Logo />{" "}
              <span>
                Intent <span className="text-muted-foreground">UI</span>
              </span>
            </SheetTitle>
          </SheetHeader>
          <Aside
            withOthers={false}
            onNavigate={() => setOpen(false)}
            className="relative min-h-0 flex-1 h-auto sm:top-auto sm:h-auto sm:w-full [&>[data-docs-sidebar-scroll]]:py-6"
          />
        </Sheet>
      </SheetTrigger>

      <MenuTrigger>
        <Button className="-mr-1" intent="plain" size="sm">
          4.x
          <ChevronDownIcon />
        </Button>
        <Menu placement="bottom end">
          <MenuItem href={`${app.url}/docs/getting-started/introduction`} className="group">
            4.x{" "}
            <Badge intent="primary" isCircle={false} className="ml-auto">
              latest
            </Badge>
          </MenuItem>
          <MenuItem
            href="https://3x.intentui.com/docs/getting-started/introduction"
            className="group"
          >
            3.x
          </MenuItem>
          <MenuItem href="https://2x.intentui.com">2.x</MenuItem>
          <MenuItem href="https://github.com/irsyadadl/intentui/tree/1.x" className="group">
            1.x{" "}
            <Badge intent="warning" className="ml-2" isCircle={false}>
              deprecated
            </Badge>
          </MenuItem>
        </Menu>
      </MenuTrigger>
    </div>
  )
}
