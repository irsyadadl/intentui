"use client"

import { BrandIntentuiIcon } from "@/components/icons/brand-intentui-icon"
import { Link } from "@/components/ui/link"
import { Text } from "@/components/ui/text"
import { app } from "@/config/app"
import { footerNavigation } from "@/components/footer"
import { frameworks } from "@/components/docs/framework-guides"

export function Footer() {
  return (
    <footer className="border-t border-border/80 sm:dark:bg-zinc-950 text-foreground">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div>
        <div className="py-16 xl:border-l border-b border-border/80 xl:px-18">
          <div className="grid gap-6 grid-cols-2 xl:grid-cols-4">
            <div>
              <div className="font-medium text-base text-foreground">Resources</div>
              <ul className="mt-3 space-y-3 text-sm/6">
                {footerNavigation.resources.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="font-normal text-foreground/60 hover:text-foreground"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-medium text-base text-foreground">Templates</div>
              <ul className="mt-3 space-y-3 text-sm/6">
                {footerNavigation.templates.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="font-normal text-foreground/60 hover:text-foreground"
                      target="_blank"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-medium text-base text-foreground">Labs</div>
              <ul className="mt-3 space-y-3 text-sm/6">
                {footerNavigation.labs.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="font-normal text-foreground/60 hover:text-foreground"
                      target="_blank"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-medium text-base text-foreground">Starter Kits</div>
              <ul className="mt-3 space-y-3 text-sm/6">
                {frameworks.map((kit) => (
                  <li key={kit.name}>
                    <Link
                      href={kit.href}
                      className="font-normal text-foreground/60 hover:text-foreground"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {kit.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="xl:border-l border-border/80 w-full flex justify-between xl:px-20 py-6">
          <Link href="/" className="flex items-center font-semibold text-foreground text-lg">
            <BrandIntentuiIcon className="size-5 shrink-0" />
            <span className="ml-2">
              Intent <span className="text-muted-foreground">UI</span>
            </span>
          </Link>
          <Text>&copy; {`${new Date().getFullYear()} · ${app.name} ™`}</Text>
        </div>
      </div>
    </footer>
  )
}
