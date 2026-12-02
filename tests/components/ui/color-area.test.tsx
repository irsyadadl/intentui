import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { ColorArea } from "@/components/ui/color-area"

it("changes color with the keyboard", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <ColorArea
      defaultValue="hsl(0, 50%, 50%)"
      xChannel="saturation"
      yChannel="lightness"
      onChange={onChange}
    ></ColorArea>
  )
  const slider = screen.getAllByRole("slider")[0]
  const initialValue = (slider as HTMLInputElement).value

  slider.focus()
  await user.keyboard("{ArrowRight}")

  expect((slider as HTMLInputElement).value).not.toBe(initialValue)
  expect(onChange).toHaveBeenCalled()
})
