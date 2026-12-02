import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Radio, RadioField, RadioGroup } from "@/components/ui/radio"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("selects one option and reports its value", async () => {
  const onChange = vi.fn()
  render(
    <RadioGroup aria-label="Plan" onChange={onChange}>
      <RadioField value="basic">
        <Radio>Basic</Radio>
      </RadioField>
      <RadioField value="pro">
        <Radio>Pro</Radio>
      </RadioField>
    </RadioGroup>
  )
  const tester = ariaUser.createTester("RadioGroup", { root: screen.getByRole("radiogroup") })

  await tester.triggerRadio({ radio: "Pro" })

  expect(tester.getSelectedRadio()).toHaveAccessibleName("Pro")
  expect(onChange).toHaveBeenLastCalledWith("pro")
  expect(screen.getByRole("radio", { name: "Basic" })).not.toBeChecked()
})
