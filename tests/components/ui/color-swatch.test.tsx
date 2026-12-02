import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { ColorSwatch } from "@/components/ui/color-swatch"

it("provides a text alternative for the displayed color", () => {
  render(<ColorSwatch color="#ff0000" colorName="Brand red" />)

  expect(screen.getByRole("img")).toHaveAccessibleName(/Brand red/)
})
