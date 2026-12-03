import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Toggle } from "@/components/ui/toggle"

it("toggles selection and reports changes", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(<Toggle onChange={onChange}>Notifications</Toggle>)
  const control = screen.getByRole("button", { name: "Notifications" })

  await user.click(control)

  expect(control).toHaveAttribute("aria-pressed", "true")
  expect(onChange).toHaveBeenLastCalledWith(true)
  await user.keyboard(" ")
  expect(control).toHaveAttribute("aria-pressed", "false")
})

it("does not change when disabled", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <Toggle isDisabled onChange={onChange}>
      Notifications
    </Toggle>
  )

  await user.click(screen.getByRole("button", { name: "Notifications" }))

  expect(onChange).not.toHaveBeenCalled()
})
