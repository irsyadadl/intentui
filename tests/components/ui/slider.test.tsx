import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Slider, SliderTrack, SliderOutput } from "@/components/ui/slider"

it("adjusts by keyboard and clamps to the maximum", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <Slider aria-label="Volume" defaultValue={9} maxValue={10} onChange={onChange}>
      <SliderOutput />
      <SliderTrack />
    </Slider>
  )

  await user.tab()
  await user.keyboard("{ArrowRight}{ArrowRight}")

  expect(screen.getByRole("slider", { name: "Volume" })).toHaveValue("10")
  expect(onChange).toHaveBeenLastCalledWith(10)
})
