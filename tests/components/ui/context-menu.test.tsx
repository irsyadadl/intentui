import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { MenuTrigger, Menu, MenuItem } from "@/components/ui/menu"
import { Button } from "@/components/ui/button"

it("opens on right click and invokes an action", async () => {
  const user = userEvent.setup()
  const onAction = vi.fn()
  render(
    <MenuTrigger trigger="contextMenu">
      <Button>Project</Button>
      <Menu onAction={onAction}>
        <MenuItem id="rename">Rename</MenuItem>
      </Menu>
    </MenuTrigger>
  )

  await user.pointer({
    target: screen.getByRole("button", { name: "Project" }),
    keys: "[MouseRight]",
  })
  await user.click(await screen.findByRole("menuitem", { name: "Rename" }))

  expect(onAction.mock.calls[0][0]).toBe("rename")
})
