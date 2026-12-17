"use client"

import { Bars2Icon } from "@heroicons/react/20/solid"
import { LayoutGroup, motion } from "motion/react"
import { createContext, use, useCallback, useId, useMemo, useState } from "react"
import { twJoin, cn } from "cn"
import { Link, type LinkProps } from "@/components/ui/link"
import { useIsMobile } from "@/hooks/use-mobile"
import { cx } from "@/lib/primitive"
import { Button, type ButtonProps } from "./button"
import { Separator } from "./separator"
import { SheetTrigger, SheetBody, Sheet } from "./sheet"

export interface NavbarContextProps {
  open: boolean
  setOpen: (open: boolean) => void
  isMobile: boolean
  toggleNavbar: () => void
}

const NavbarContext = createContext<NavbarContextProps | null>(null)

export function useNavbar() {
  const context = use(NavbarContext)
  if (!context) {
    throw new Error("useNavbar must be used within a NavbarProvider.")
  }

  return context
}

export interface NavbarProviderProps extends React.ComponentProps<"div"> {
  defaultOpen?: boolean
  isOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function NavbarProvider({
  isOpen: openProp,
  onOpenChange: setOpenProp,
  defaultOpen = false,
  className,
  ...props
}: NavbarProviderProps) {
  const [openInternal, setOpenInternal] = useState(defaultOpen)
  const open = openProp ?? openInternal

  const setOpen = useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      if (setOpenProp) {
        return setOpenProp?.(typeof value === "function" ? value(open) : value)
      }

      setOpenInternal(value)
    },
    [setOpenProp, open]
  )

  const toggleNavbar = useCallback(() => {
    setOpen((open) => !open)
  }, [setOpen])

  const isMobile = useIsMobile()

  const contextValue = useMemo<NavbarContextProps>(
    () => ({
      open,
      setOpen,
      isMobile: isMobile ?? false,
      toggleNavbar,
    }),
    [open, setOpen, isMobile, toggleNavbar]
  )

  if (isMobile === undefined) {
    return null
  }

  return (
    <NavbarContext value={contextValue}>
      <div
        className={cn(
          "peer/navbar group/navbar relative isolate z-10 flex w-full flex-col",
          "has-data-navbar-inset:min-h-svh has-data-navbar-inset:bg-navbar dark:has-data-navbar-inset:bg-background",
          className
        )}
        {...props}
      />
    </NavbarContext>
  )
}

export type Intent = "default" | "float" | "inset"
export type Placement = "top" | "bottom"
export type Side = "left" | "right"

export interface StickyWithPlacement extends React.ComponentProps<"div"> {
  isSticky: true
  placement?: Placement
  side?: Side
  intent?: Intent
}

export interface NonStickyWithoutPlacement extends React.ComponentProps<"div"> {
  isSticky?: boolean
  placement?: never
  side?: Side
  intent?: Intent
}

export type NavbarProps = StickyWithPlacement | NonStickyWithoutPlacement

export function Navbar({
  children,
  isSticky,
  placement = "top",
  intent = "default",
  side = "left",
  className,
  ref,
  ...props
}: NavbarProps) {
  const { isMobile, open, setOpen } = useNavbar()
  if (isMobile) {
    return (
      <>
        <span
          className="sr-only"
          aria-hidden
          data-navbar={intent}
          data-navbar-sticky={isSticky}
          data-placement={placement ?? undefined}
        />
        <SheetTrigger isOpen={open} onOpenChange={setOpen} {...props}>
          <Sheet
            isFloat
            position={side}
            aria-label="Mobile Navbar"
            className="bg-navbar text-navbar-foreground entering:blur-in exiting:blur-out [&>button]:hidden"
          >
            <SheetBody className="p-[calc(var(--gutter)-(--spacing(2)))] sm:p-[calc(var(--gutter)-(--spacing(4)))]">
              {children}
            </SheetBody>
          </Sheet>
        </SheetTrigger>
      </>
    )
  }

  return (
    <div
      data-navbar={intent}
      ref={ref}
      data-placement={placement ?? undefined}
      data-navbar-sticky={isSticky}
      className={twJoin(
        "group/navbar-intent relative isolate",
        isSticky && "sticky top-0 z-40",
        placement === "top" && intent === "float" && "md:pt-8",
        placement === "bottom" && intent === "float" && "bottom-0 md:pb-8",
        intent === "float" && "mx-auto w-full max-w-7xl px-4 xl:max-w-(--breakpoint-xl)"
      )}
      {...props}
    >
      <div
        className={cn(
          "relative isolate hidden text-navbar-foreground py-(--navbar-gutter) [--navbar-gutter:--spacing(2.5)] md:block",
          intent === "float" &&
            "rounded-xl bg-background py-0 *:data-[navbar=content]:max-w-7xl *:data-[navbar=content]:rounded-xl *:data-[navbar=content]:border *:data-[navbar=content]:border-navbar-border *:data-[navbar=content]:bg-navbar *:data-[navbar=content]:px-4 *:data-[navbar=content]:py-(--navbar-gutter) *:data-[navbar=content]:shadow-xs",
          ["default", "inset"].includes(intent) && "px-4",
          intent === "default" && "border-b border-navbar-border bg-navbar",
          className
        )}
      >
        <div
          data-navbar="content"
          className="mx-auto w-full max-w-(--breakpoint-2xl) items-center md:flex"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export function NavbarSection({ className, ...props }: React.ComponentProps<"div">) {
  const id = useId()
  return (
    <LayoutGroup id={id}>
      <div
        data-slot="navbar-section"
        className={cn(
          "col-span-full grid grid-cols-[auto_1fr] flex-col gap-3 gap-y-0.5 md:flex md:flex-none md:grid-cols-none md:flex-row md:items-center md:gap-2.5",
          className
        )}
        {...props}
      >
        {props.children}
      </div>
    </LayoutGroup>
  )
}

export interface NavbarItemProps extends LinkProps {
  isCurrent?: boolean
}

export function NavbarItem({ className, isCurrent, ...props }: NavbarItemProps) {
  return (
    <Link
      data-slot="navbar-item"
      aria-current={isCurrent ? "page" : undefined}
      className={cx(
        [
          "href" in props ? "cursor-pointer" : "cursor-default",
          "group/navbar-item text-navbar-foreground pressed:bg-navbar-accent hover:bg-navbar-accent",
          "not-aria-[current=page]:pressed:text-navbar-accent-foreground not-aria-[current=page]:hover:text-navbar-accent-foreground",
          "aria-[current=page]:text-navbar-primary-foreground",
          "col-span-full grid grid-cols-[auto_1fr_1.5rem_0.5rem_auto] supports-[grid-template-columns:subgrid]:grid-cols-subgrid md:supports-[grid-template-columns:subgrid]:grid-cols-none",
          "relative min-w-0 items-center gap-x-3 rounded-lg p-2 text-start text-base/6 font-medium md:gap-x-(--navbar-gutter) md:px-(--navbar-gutter) md:py-[calc(var(--navbar-gutter)-(--spacing(0.5)))] md:text-sm/5",
          "*:[svg]:size-5 *:[svg]:shrink-0 md:*:[svg]:size-4",
          "*:data-[slot=loader]:size-5 *:data-[slot=loader]:shrink-0 md:*:data-[slot=loader]:size-4",
          "*:not-nth-2:last:[svg]:row-start-1 *:not-nth-2:last:[svg]:ms-auto *:not-nth-2:last:[svg]:size-5 md:*:not-nth-2:last:[svg]:size-4",
          "*:data-[slot=avatar]:-m-0.5 *:data-[slot=avatar]:size-6 md:*:data-[slot=avatar]:size-5",
          "focus-visible:inset-ring-ring focus-visible:ring-ring/20 outline-hidden focus-visible:ring-2 focus-visible:inset-ring",
          "text-start font-normal disabled:cursor-default disabled:opacity-50",
        ],
        className
      )}
      {...props}
    >
      {(values) => (
        <>
          {typeof props.children === "function" ? props.children(values) : props.children}

          {(isCurrent || values.isCurrent) && (
            <motion.span
              data-slot="current-indicator"
              layoutId="current-indicator"
              transition={{ type: "spring", stiffness: 500, damping: 40 }}
              className="bg-navbar-primary -inset-s-4 absolute inset-y-[calc(var(--navbar-gutter)-(--spacing(0.5)))] w-(--gutter) rounded-full [--gutter:--spacing(0.5)] md:inset-x-2 md:inset-y-auto md:-bottom-[calc(var(--navbar-gutter)+1px)] md:h-(--gutter) md:w-auto"
            />
          )}
        </>
      )}
    </Link>
  )
}

export function NavbarSpacer({ className, ref, ...props }: React.ComponentProps<"div">) {
  return <div ref={ref} className={cn("-ms-4 flex-1", className)} {...props} />
}

export function NavbarStart({ className, ref, ...props }: React.ComponentProps<"div">) {
  return <div ref={ref} className={cn("relative p-2 py-4 md:p-0.5", className)} {...props} />
}

export function NavbarGap({ className, ref, ...props }: React.ComponentProps<"div">) {
  return <div ref={ref} className={cn("mx-2", className)} {...props} />
}

export function NavbarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      orientation="vertical"
      className={cn("h-5 bg-navbar-border", className)}
      {...props}
    />
  )
}

export function NavbarMobile({ className, ref, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      ref={ref}
      data-slot="navbar-mobile"
      className={cn(
        "group/navbar-mobile border-navbar-border text-navbar-foreground flex items-center gap-x-3 px-4 py-2.5 md:hidden",
        "group-has-data-navbar-sticky/navbar:sticky group-has-data-navbar-sticky/navbar:bg-navbar",
        // top
        "group-has-data-navbar-sticky/navbar:group-has-placement-top/navbar:top-0 group-has-data-navbar-sticky/navbar:group-has-placement-top/navbar:border-b",
        // bottom
        "group-has-data-navbar-sticky/navbar:group-has-placement-bottom/navbar:bottom-0 group-has-data-navbar-sticky/navbar:group-has-placement-bottom/navbar:border-t",
        className
      )}
      {...props}
    />
  )
}

export function NavbarInset({ className, ref, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      ref={ref}
      data-navbar-inset={true}
      className={cn("flex flex-1 flex-col bg-navbar pb-2 md:px-2 dark:bg-background", className)}
      {...props}
    >
      <div className="bg-background md:ring-foreground/15 md:dark:bg-navbar md:dark:ring-border md:dark:group-has-data-navbar-inset/navbar:bg-muted grow p-6 md:rounded-lg md:p-16 md:shadow-xs md:ring-1">
        <div className="mx-auto max-w-7xl">{children}</div>
      </div>
    </div>
  )
}

export interface NavbarTriggerProps extends ButtonProps {
  ref?: React.RefObject<HTMLButtonElement>
}

export function NavbarTrigger({ className, onPress, ref, ...props }: NavbarTriggerProps) {
  const { toggleNavbar } = useNavbar()
  return (
    <Button
      ref={ref}
      data-slot="navbar-trigger"
      intent="plain"
      aria-label={props["aria-label"] || "Toggle Navbar"}
      size="sq-sm"
      className={cx(
        "-ms-2 lg:hidden [--btn-icon:var(--navbar-foreground)] [--btn-foreground:var(--navbar-foreground)] [--btn-overlay:var(--navbar-accent)] hover:[--btn-foreground:var(--navbar-accent-foreground)] pressed:[--btn-foreground:var(--navbar-accent-foreground)]",
        className
      )}
      onPress={(event) => {
        onPress?.(event)
        toggleNavbar()
      }}
      {...props}
    >
      <Bars2Icon />
      <span className="sr-only">Toggle Navbar</span>
    </Button>
  )
}

export function NavbarLabel({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="navbar-label"
      className={twJoin("col-start-2 row-start-1 truncate", className)}
      {...props}
    />
  )
}
