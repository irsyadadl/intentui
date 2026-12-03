import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Dialog as PrimitiveDialog } from "react-aria-components/Dialog"
import { DialogHeader, DialogBody, DialogFooter } from "@/components/ui/dialog"

it("uses the header as its accessible name and renders the body and footer", () => {
  render(
    <PrimitiveDialog>
      <DialogHeader title="Delete project" description="This cannot be undone" />
      <DialogBody>Project Alpha</DialogBody>
      <DialogFooter>Contact support for help</DialogFooter>
    </PrimitiveDialog>
  )

  expect(screen.getByRole("dialog", { name: "Delete project" })).toHaveTextContent("Project Alpha")
  expect(screen.getByText("This cannot be undone")).toBeInTheDocument()
  expect(screen.getByText("Contact support for help")).toBeInTheDocument()
})
