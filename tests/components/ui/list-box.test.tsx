import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { ListBox, ListBoxItem } from "@/components/ui/list-box"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("selects enabled options and excludes disabled options", async () => {
  const onSelectionChange = vi.fn()
  render(
    <ListBox
      aria-label="Framework"
      selectionMode="single"
      onSelectionChange={onSelectionChange}
      disabledKeys={["vue"]}
    >
      <ListBoxItem id="react">React</ListBoxItem>
      <ListBoxItem id="vue">Vue</ListBoxItem>
    </ListBox>
  )
  const tester = ariaUser.createTester("ListBox", { root: screen.getByRole("listbox") })

  await tester.toggleOptionSelection({ option: "React" })

  expect(tester.getSelectedOptions()).toHaveLength(1)
  expect(tester.getSelectedOptions()[0]).toHaveTextContent("React")
  expect(screen.getByRole("option", { name: "Vue" })).toHaveAttribute("aria-disabled", "true")
  expect([...onSelectionChange.mock.calls[0][0]]).toEqual(["react"])
})
