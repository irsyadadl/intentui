import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { ColorWheel } from "@/components/ui/color-wheel"

it("changes color with the keyboard", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(<ColorWheel defaultValue="hsl(0, 100%, 50%)" onChange={onChange}></ColorWheel>)
  const slider = screen.getAllByRole("slider")[0]
  const initialValue = (slider as HTMLInputElement).value

  slider.focus()
  await user.keyboard("{ArrowRight}")

  expect((slider as HTMLInputElement).value).not.toBe(initialValue)
  expect(onChange).toHaveBeenCalled()
})
