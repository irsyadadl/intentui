import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Button } from "@/components/ui/button"

it("activates by keyboard and prevents disabled presses", async () => {
  const onPress = vi.fn()
  const user = userEvent.setup()
  const { rerender } = render(<Button onPress={onPress}>Save changes</Button>)

  await user.tab()
  await user.keyboard("{Enter}")

  expect(onPress).toHaveBeenCalledTimes(1)
  rerender(
    <Button isDisabled onPress={onPress}>
      Save changes
    </Button>
  )
  await user.click(screen.getByRole("button", { name: "Save changes" }))
  expect(onPress).toHaveBeenCalledTimes(1)
})
