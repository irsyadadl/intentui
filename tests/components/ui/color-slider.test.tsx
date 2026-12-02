import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { ColorSlider } from "@/components/ui/color-slider"
import { ColorSliderTrack } from "@/components/ui/color-slider"
import { ColorThumb } from "@/components/ui/color-thumb"

it("changes color with the keyboard", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <ColorSlider channel="hue" defaultValue="hsl(0, 100%, 50%)" onChange={onChange}>
      <ColorSliderTrack>
        <ColorThumb />
      </ColorSliderTrack>
    </ColorSlider>
  )
  const slider = screen.getAllByRole("slider")[0]
  const initialValue = (slider as HTMLInputElement).value

  slider.focus()
  await user.keyboard("{ArrowRight}")

  expect((slider as HTMLInputElement).value).not.toBe(initialValue)
  expect(onChange).toHaveBeenCalled()
})
