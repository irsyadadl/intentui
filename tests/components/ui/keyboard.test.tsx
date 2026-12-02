import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Keyboard } from "@/components/ui/keyboard"

it("preserves content and semantic markup", () => {
  render(<Keyboard>⌘K</Keyboard>)

  expect(screen.getByText("⌘K").tagName).toBe("KBD")
})
