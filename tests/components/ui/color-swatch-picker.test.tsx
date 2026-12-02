import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { ColorSwatchPicker, ColorSwatchPickerItem } from "@/components/ui/color-swatch-picker"
import { ColorSwatch } from "@/components/ui/color-swatch"

it("selects a swatch and reports the color", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <ColorSwatchPicker aria-label="Palette" onChange={onChange}>
      <ColorSwatchPickerItem color="#ff0000">
        <ColorSwatch colorName="Red" />
      </ColorSwatchPickerItem>
      <ColorSwatchPickerItem color="#0000ff">
        <ColorSwatch colorName="Blue" />
      </ColorSwatchPickerItem>
    </ColorSwatchPicker>
  )

  await user.click(screen.getByRole("option", { name: /Blue/ }))

  expect(onChange.mock.lastCall?.[0].toString("hex")).toBe("#0000FF")
})
