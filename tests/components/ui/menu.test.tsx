import { expect, it, vi } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import { MenuTrigger, Menu, MenuItem } from "@/components/ui/menu"
import { Button as PrimitiveButton } from "react-aria-components/Button"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("runs the selected action and closes the menu", async () => {
  const onAction = vi.fn()
  render(
    <MenuTrigger>
      <PrimitiveButton>Actions</PrimitiveButton>
      <Menu onAction={onAction}>
        <MenuItem id="edit">Edit</MenuItem>
        <MenuItem id="delete" isDisabled>
          Delete
        </MenuItem>
      </Menu>
    </MenuTrigger>
  )
  const tester = ariaUser.createTester("Menu", {
    root: screen.getByRole("button", { name: "Actions" }),
  })
  await tester.open()
  expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveAttribute("aria-disabled", "true")

  await tester.toggleOptionSelection({ option: "Edit" })

  expect(onAction.mock.calls[0][0]).toBe("edit")
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument())
})
