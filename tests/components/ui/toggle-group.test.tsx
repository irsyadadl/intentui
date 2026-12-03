import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

it("replaces single selection when another item is pressed", async () => {
  const user = userEvent.setup()
  render(
    <ToggleGroup aria-label="Alignment" defaultSelectedKeys={["left"]}>
      <ToggleGroupItem id="left">Left</ToggleGroupItem>
      <ToggleGroupItem id="right">Right</ToggleGroupItem>
    </ToggleGroup>
  )

  await user.click(screen.getByRole("radio", { name: "Right" }))

  expect(screen.getByRole("radio", { name: "Right" })).toBeChecked()
  expect(screen.getByRole("radio", { name: "Left" })).not.toBeChecked()
})
