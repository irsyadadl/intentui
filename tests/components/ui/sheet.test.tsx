import { expect, it, vi } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import { SheetTrigger, Sheet, SheetHeader, SheetBody, SheetClose } from "@/components/ui/sheet"
import { Button as PrimitiveButton } from "react-aria-components/Button"

import userEvent from "@testing-library/user-event"

const sheetObservers = new Map<Element, IntersectionObserverCallback>()

class SheetIntersectionObserver {
  constructor(private callback: IntersectionObserverCallback) {}
  observe(element: Element) {
    sheetObservers.set(element, this.callback)
  }
  unobserve(element: Element) {
    sheetObservers.delete(element)
  }
  disconnect() {
    sheetObservers.clear()
  }
}

vi.stubGlobal("IntersectionObserver", SheetIntersectionObserver)
HTMLElement.prototype.scrollTo = vi.fn(function (
  this: HTMLElement,
  options?: ScrollToOptions | number,
  y?: number
) {
  const scrollOptions = typeof options === "number" ? { left: options, top: y } : options
  this.scrollTop = scrollOptions?.top ?? this.scrollTop
  this.scrollLeft = scrollOptions?.left ?? this.scrollLeft
  queueMicrotask(() => {
    this.dispatchEvent(new Event("scrollend"))
    for (const [target, callback] of sheetObservers) {
      if (this.contains(target)) {
        const intersectionRatio = this.scrollLeft > 0 || this.scrollTop > 0 ? 1 : 0
        callback(
          [
            {
              target,
              intersectionRatio,
              isIntersecting: intersectionRatio > 0,
            } as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver
        )
      }
    }
  })
})

it("opens a named dialog and closes with the action button", async () => {
  const user = userEvent.setup()
  render(
    <SheetTrigger>
      <PrimitiveButton>Edit profile</PrimitiveButton>
      <Sheet position="right" isFloat>
        <SheetHeader title="Profile" />
        <SheetBody>Update your profile</SheetBody>
        <SheetClose>Done</SheetClose>
      </Sheet>
    </SheetTrigger>
  )

  await user.click(screen.getByRole("button", { name: "Edit profile" }))

  expect(screen.getByRole("dialog", { name: "Profile" })).toHaveTextContent("Update your profile")
  await user.click(screen.getByRole("button", { name: "Done" }))
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
})

it("respects disabled Escape dismissal", async () => {
  const user = userEvent.setup()
  render(
    <SheetTrigger>
      <PrimitiveButton>Open</PrimitiveButton>
      <Sheet position="right" isFloat preventDismissal>
        <SheetHeader title="Confirm" />
      </Sheet>
    </SheetTrigger>
  )
  await user.click(screen.getByRole("button", { name: "Open" }))

  await user.keyboard("{Escape}")

  expect(screen.getByRole("dialog", { name: "Confirm" })).toBeInTheDocument()
})
