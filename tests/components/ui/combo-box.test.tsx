import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { ComboBox, ComboBoxInput, ComboBoxContent, ComboBoxItem } from "@/components/ui/combo-box"
import { Label } from "@/components/ui/field"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("selects an option and reports its key", async () => {
  const onChange = vi.fn()
  render(
    <ComboBox data-testid="framework" onChange={onChange}>
      <Label>Framework</Label>
      <ComboBoxInput />
      <ComboBoxContent>
        <ComboBoxItem id="react">React</ComboBoxItem>
        <ComboBoxItem id="vue">Vue</ComboBoxItem>
      </ComboBoxContent>
    </ComboBox>
  )
  const tester = ariaUser.createTester("ComboBox", { root: screen.getByTestId("framework") })

  await tester.open()
  await tester.toggleOptionSelection({ option: "Vue" })

  expect(onChange).toHaveBeenLastCalledWith("vue")
  expect(screen.getByRole("combobox")).toHaveValue("Vue")
})
