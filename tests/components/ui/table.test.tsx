import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@/components/ui/table"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("selects all rows through the header checkbox", async () => {
  render(
    <Table aria-label="People" selectionMode="multiple">
      <TableHeader>
        <TableColumn isRowHeader>Name</TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="ada">
          <TableCell>Ada</TableCell>
        </TableRow>
        <TableRow id="grace">
          <TableCell>Grace</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
  const tester = ariaUser.createTester("Table", { root: screen.getByRole("grid") })

  await tester.toggleSelectAll()

  expect(tester.getSelectedRows()).toHaveLength(2)
  await tester.toggleSelectAll()
  expect(tester.getSelectedRows()).toHaveLength(0)
})

it("renders the provided empty state", () => {
  render(
    <Table aria-label="People">
      <TableHeader>
        <TableColumn isRowHeader>Name</TableColumn>
      </TableHeader>
      <TableBody renderEmptyState={() => "No people found"}>{[]}</TableBody>
    </Table>
  )

  expect(screen.getByText("No people found")).toBeInTheDocument()
})
