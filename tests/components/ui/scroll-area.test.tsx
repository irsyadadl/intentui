import { createRef } from "react"
import { expect, it, vi } from "vitest"
import { fireEvent } from "@testing-library/react"
import { render } from "@/test/render"
import { ScrollArea } from "@/components/ui/scroll-area"

it("applies native props and custom classes directly to the scroll container", () => {
  const ref = createRef<HTMLDivElement>()
  const onScroll = vi.fn()
  const { getByLabelText } = render(
    <ScrollArea ref={ref} aria-label="Logs" className="scroll-fade-y max-h-60" onScroll={onScroll}>
      Long content
    </ScrollArea>
  )
  const area = getByLabelText("Logs")
  expect(ref.current).toBe(area)
  expect(area).toHaveAttribute("data-slot", "scroll-area")
  expect(area).toHaveClass("overflow-auto", "scrollbar-thin", "scroll-fade-y", "max-h-60")
  fireEvent.scroll(area)
  expect(onScroll).toHaveBeenCalledOnce()
})
