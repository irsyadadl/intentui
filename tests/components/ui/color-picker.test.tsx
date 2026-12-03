import { expect, it, vi } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { ColorPicker, EyeDropper } from "@/components/ui/color-picker"

it("explains when the browser does not support the eye dropper", () => {
  render(
    <ColorPicker>
      <EyeDropper />
    </ColorPicker>
  )

  expect(screen.getByText("EyeDropper is not supported in your browser.")).toBeInTheDocument()
})

it("commits the color returned by the browser eye dropper", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  const open = vi.fn().mockResolvedValue({ sRGBHex: "#00ff00" })
  const original = window.EyeDropper
  window.EyeDropper = class {
    open = open
  }
  try {
    render(
      <ColorPicker onChange={onChange}>
        <EyeDropper />
      </ColorPicker>
    )

    await user.click(screen.getByRole("button", { name: "Eye dropper" }))

    await waitFor(() => expect(onChange.mock.lastCall?.[0].toString("hex")).toBe("#00FF00"))
  } finally {
    if (original) window.EyeDropper = original
    else delete window.EyeDropper
  }
})
