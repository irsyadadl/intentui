import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import { DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { Button as PrimitiveButton } from "react-aria-components/Button"
import { Popover } from "@/components/ui/popover"
import { Dialog as PrimitiveDialog } from "react-aria-components/Dialog"

import userEvent from "@testing-library/user-event"

it("opens on press and dismisses with Escape", async () => {
  const user = userEvent.setup()
  render(
    <DialogTrigger>
      <PrimitiveButton>Details</PrimitiveButton>
      <Popover>
        <PrimitiveDialog>
          <DialogTitle>Account details</DialogTitle>
        </PrimitiveDialog>
      </Popover>
    </DialogTrigger>
  )

  await user.click(screen.getByRole("button", { name: "Details" }))

  expect(screen.getByRole("dialog", { name: "Account details" })).toBeInTheDocument()
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
})
