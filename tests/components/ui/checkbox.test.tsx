import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Checkbox, CheckboxField } from "@/components/ui/checkbox"

it("toggles selection and reports changes", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <CheckboxField onChange={onChange}>
      <Checkbox>Notifications</Checkbox>
    </CheckboxField>
  )
  const control = screen.getByRole("checkbox", { name: "Notifications" })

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
    <CheckboxField isDisabled onChange={onChange}>
      <Checkbox>Notifications</Checkbox>
    </CheckboxField>
  )

  await user.click(screen.getByRole("checkbox", { name: "Notifications" }))

  expect(onChange).not.toHaveBeenCalled()
})
