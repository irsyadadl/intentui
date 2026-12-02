import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { ChoiceBox, ChoiceBoxItem } from "@/components/ui/choice-box"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("selects a row and reports its key", async () => {
  const onSelectionChange = vi.fn()
  render(
    <ChoiceBox aria-label="Plans" selectionMode="single" onSelectionChange={onSelectionChange}>
      <ChoiceBoxItem id="basic">Basic</ChoiceBoxItem>
      <ChoiceBoxItem id="pro">Pro</ChoiceBoxItem>
    </ChoiceBox>
  )
  const tester = ariaUser.createTester("GridList", { root: screen.getByRole("grid") })

  await tester.toggleRowSelection({ row: "Pro" })

  expect(tester.getSelectedRows()[0]).toHaveTextContent("Pro")
  expect([...onSelectionChange.mock.calls[0][0]]).toEqual(["pro"])
})
