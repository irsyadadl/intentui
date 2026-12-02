import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Note } from "@/components/ui/note"

it("allows hiding the status indicator while keeping the message", () => {
  const { container, rerender } = render(<Note intent="warning">Check your settings</Note>)
  expect(container.querySelector("svg")).toBeInTheDocument()

  rerender(
    <Note intent="warning" indicator={false}>
      Check your settings
    </Note>
  )

  expect(container.querySelector("svg")).not.toBeInTheDocument()
  expect(screen.getByText("Check your settings")).toBeInTheDocument()
})
