import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Tree, TreeItem, TreeContent } from "@/components/ui/tree"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("expands and collapses nested items", async () => {
  render(
    <Tree aria-label="Files">
      <TreeItem id="folder" textValue="Documents">
        <TreeContent>Documents</TreeContent>
        <TreeItem id="file" textValue="Report">
          <TreeContent>Report</TreeContent>
        </TreeItem>
      </TreeItem>
    </Tree>
  )
  const tester = ariaUser.createTester("Tree", { root: screen.getByRole("treegrid") })
  expect(screen.queryByText("Report")).not.toBeInTheDocument()

  await tester.toggleRowExpansion({ row: "Documents" })

  expect(screen.getByText("Report")).toBeInTheDocument()
  await tester.toggleRowExpansion({ row: "Documents" })
  expect(screen.queryByText("Report")).not.toBeInTheDocument()
})
