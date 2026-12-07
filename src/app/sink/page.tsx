"use client"

import { DialogExample } from "./examples/dialog-example"
import { PreviewExample } from "./examples/preview-example"
import { SheetExample } from "./examples/sheet-example"
import { PopoverExample } from "./examples/popover-example"
import { TooltipExample } from "./examples/tooltip-example"
import { cn } from "cn"
import { FieldsetExample } from "@/app/sink/examples/fieldset-example"
import { ControlExample } from "@/app/sink/examples/control-example"

export default function Page() {
  return (
    <div className="py-2 sm:py-10">
      <div className="px-2 sm:px-10 border-page border-y">
        <div className="border-x border-page bg-muted/50 min-h-svh">
          <div className="relative  mx-auto lg:max-w-(--breakpoint-2xl)">
            <div className="relative grid gap-px bg-page sm:grid-cols-2 xl:grid-cols-15">
              <CardIn className="xl:col-span-3">
                <DialogExample />
              </CardIn>
              <CardIn className="xl:col-span-3">
                <SheetExample />
              </CardIn>
              <CardIn className="xl:col-span-3">
                <PopoverExample />
              </CardIn>
              <CardIn className="xl:col-span-3">
                <TooltipExample />
              </CardIn>
              <CardIn className="xl:col-span-3">
                <PreviewExample />
              </CardIn>
              <CardIn className="xl:col-span-5">
                <FieldsetExample />
              </CardIn>
              <CardIn className="xl:col-span-5">
                <ControlExample />
              </CardIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CardIn({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative h-full w-full bg-background justify-center flex items-center p-6 sm:p-16",
        className
      )}
      {...props}
    />
  )
}
