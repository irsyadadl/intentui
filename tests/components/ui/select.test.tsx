import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select"
import { Label } from "@/components/ui/field"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("selects an option and reports its key", async () => {
  const onChange = vi.fn()
  render(
    <Select onChange={onChange}>
      <Label>Framework</Label>
      <SelectTrigger />
      <SelectContent>
        <SelectItem id="react">React</SelectItem>
        <SelectItem id="vue">Vue</SelectItem>
      </SelectContent>
    </Select>
  )
  const tester = ariaUser.createTester("Select", { root: screen.getByRole("button") })

  await tester.toggleOptionSelection({ option: "Vue" })

  expect(onChange).toHaveBeenLastCalledWith("vue")
  expect(screen.getByRole("button")).toHaveTextContent("Vue")
})
