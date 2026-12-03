import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Separator } from "@/components/ui/separator"

it("exposes vertical orientation", () => {
  render(<Separator orientation="vertical" />)

  expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical")
})
