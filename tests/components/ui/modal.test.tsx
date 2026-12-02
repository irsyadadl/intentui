import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import {
  DialogTrigger,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogClose,
} from "@/components/ui/dialog"
import { Button as PrimitiveButton } from "react-aria-components/Button"

import userEvent from "@testing-library/user-event"

it("opens a named dialog and closes with the action button", async () => {
  const user = userEvent.setup()
  render(
    <DialogTrigger>
      <PrimitiveButton>Edit profile</PrimitiveButton>
      <Dialog>
        <DialogHeader title="Profile" />
        <DialogBody>Update your profile</DialogBody>
        <DialogClose>Done</DialogClose>
      </Dialog>
    </DialogTrigger>
  )

  await user.click(screen.getByRole("button", { name: "Edit profile" }))

  expect(screen.getByRole("dialog", { name: "Profile" })).toHaveTextContent("Update your profile")
  await user.click(screen.getByRole("button", { name: "Done" }))
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
})

it("respects disabled Escape dismissal", async () => {
  const user = userEvent.setup()
  render(
    <DialogTrigger>
      <PrimitiveButton>Open</PrimitiveButton>
      <Dialog isKeyboardDismissDisabled>
        <DialogHeader title="Confirm" />
      </Dialog>
    </DialogTrigger>
  )
  await user.click(screen.getByRole("button", { name: "Open" }))

  await user.keyboard("{Escape}")

  expect(screen.getByRole("dialog", { name: "Confirm" })).toBeInTheDocument()
})
