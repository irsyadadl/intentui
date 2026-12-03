import { expect, it, vi } from "vitest"
import { screen, fireEvent } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import {
  CommandMenu,
  CommandMenuSearch,
  CommandMenuList,
  CommandMenuItem,
} from "@/components/ui/command-menu"

it("filters commands by the search query", async () => {
  const user = userEvent.setup()
  render(
    <CommandMenu isOpen aria-label="Commands">
      <CommandMenuSearch />
      <CommandMenuList aria-label="Actions">
        <CommandMenuItem id="create">Create project</CommandMenuItem>
        <CommandMenuItem id="settings">Settings</CommandMenuItem>
      </CommandMenuList>
    </CommandMenu>
  )

  await user.type(screen.getByRole("searchbox", { name: "Quick search" }), "settings")

  expect(screen.getByRole("menuitem", { name: "Settings" })).toBeInTheDocument()
  expect(screen.queryByRole("menuitem", { name: "Create project" })).not.toBeInTheDocument()
})

it("requests opening from its configured keyboard shortcut", () => {
  const onOpenChange = vi.fn()
  render(
    <CommandMenu isOpen={false} shortcut="k" onOpenChange={onOpenChange}>
      <CommandMenuSearch />
      <CommandMenuList aria-label="Actions">
        <CommandMenuItem id="settings">Settings</CommandMenuItem>
      </CommandMenuList>
    </CommandMenu>
  )

  fireEvent.keyDown(document, { key: "k", ctrlKey: true })

  expect(onOpenChange).toHaveBeenCalledWith(true)
})
