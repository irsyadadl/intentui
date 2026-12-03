import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Switch, SwitchField } from "@/components/ui/switch"

it("toggles selection and reports changes", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <SwitchField onChange={onChange}>
      <Switch>Notifications</Switch>
    </SwitchField>
  )
  const control = screen.getByRole("switch", { name: "Notifications" })

  await user.click(control)

  expect(control).toBeChecked()
  expect(onChange).toHaveBeenLastCalledWith(true)
  await user.keyboard(" ")
  expect(control).not.toBeChecked()
})

it("does not change when disabled", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <SwitchField isDisabled onChange={onChange}>
      <Switch>Notifications</Switch>
    </SwitchField>
  )

  await user.click(screen.getByRole("switch", { name: "Notifications" }))

  expect(onChange).not.toHaveBeenCalled()
})
