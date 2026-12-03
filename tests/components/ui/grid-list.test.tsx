import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { GridList, GridListItem } from "@/components/ui/grid-list"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("selects a row and reports its key", async () => {
  const onSelectionChange = vi.fn()
  render(
    <GridList aria-label="Plans" selectionMode="single" onSelectionChange={onSelectionChange}>
      <GridListItem id="basic">Basic</GridListItem>
      <GridListItem id="pro">Pro</GridListItem>
    </GridList>
  )
  const tester = ariaUser.createTester("GridList", { root: screen.getByRole("grid") })

  await tester.toggleRowSelection({ row: "Pro" })

  expect(tester.getSelectedRows()[0]).toHaveTextContent("Pro")
  expect([...onSelectionChange.mock.calls[0][0]]).toEqual(["pro"])
})
