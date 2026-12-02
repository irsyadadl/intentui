import { expect, it, vi } from "vitest"
import { waitFor, fireEvent } from "@testing-library/react"
import { render } from "@/test/render"
import { ScrollArea } from "@/components/ui/scroll-area"

it("detects vertical overflow and updates the remaining scroll distance", async () => {
  vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(300)
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(100)
  const { container } = render(
    <ScrollArea orientation="vertical" scrollFade>
      Long content
    </ScrollArea>
  )
  const viewport = container.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]')!
  expect(viewport).toHaveAttribute("data-has-overflow-y")
  expect(viewport.style.getPropertyValue("--scroll-area-overflow-y-end")).toBe("200px")

  fireEvent.scroll(viewport, { target: { scrollTop: 50 } })

  await waitFor(() =>
    expect(viewport.style.getPropertyValue("--scroll-area-overflow-y-start")).toBe("50px")
  )
  expect(viewport.style.getPropertyValue("--scroll-area-overflow-y-end")).toBe("150px")
  expect(viewport).not.toHaveAttribute("data-has-overflow-x")
})
