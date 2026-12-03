import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { NativeSelect, NativeSelectContent } from "@/components/ui/native-select"

it("selects an option and exposes invalid state", async () => {
  const user = userEvent.setup()
  render(
    <NativeSelect>
      <NativeSelectContent aria-label="Plan" isInvalid>
        <option value="basic">Basic</option>
        <option value="pro">Pro</option>
      </NativeSelectContent>
    </NativeSelect>
  )

  await user.selectOptions(screen.getByRole("combobox"), "pro")

  expect(screen.getByRole("combobox")).toHaveValue("pro")
  expect(screen.getByRole("combobox")).toHaveAttribute("aria-invalid", "true")
})
