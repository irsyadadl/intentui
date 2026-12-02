import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { NumberField, NumberInput } from "@/components/ui/number-field"
import { Label } from "@/components/ui/field"

it("steps within the configured range", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <NumberField defaultValue={1} minValue={0} maxValue={2} onChange={onChange}>
      <Label>Quantity</Label>
      <NumberInput />
    </NumberField>
  )

  await user.click(screen.getByRole("button", { name: /Increase/ }))

  expect(onChange).toHaveBeenLastCalledWith(2)
  expect(screen.getByRole("button", { name: /Increase/ })).toBeDisabled()
  await user.click(screen.getByRole("button", { name: /Decrease/ }))
  expect(onChange).toHaveBeenLastCalledWith(1)
})
