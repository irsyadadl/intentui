import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Toolbar, ToolbarGroup, ToolbarItem, ToolbarSeparator } from "@/components/ui/toolbar"

it("inherits disabled state from its group and reverses separator orientation", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <Toolbar aria-label="Formatting" orientation="vertical">
      <ToolbarGroup isDisabled>
        <ToolbarItem onChange={onChange}>Bold</ToolbarItem>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarItem>Italic</ToolbarItem>
    </Toolbar>
  )

  await user.click(screen.getByRole("button", { name: "Bold" }))

  expect(screen.getByRole("button", { name: "Bold" })).toBeDisabled()
  expect(onChange).not.toHaveBeenCalled()
  expect(screen.getByRole("separator")).not.toHaveAttribute("aria-orientation", "vertical")
})
