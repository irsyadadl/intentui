import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { TextField } from "@/components/ui/text-field"
import { Input } from "@/components/ui/input"

function SidebarState() {
  const { state } = useSidebar()
  return <output aria-label="Sidebar state">{state}</output>
}

it("toggles the sidebar and persists the preference", async () => {
  const user = userEvent.setup()
  render(
    <SidebarProvider>
      <SidebarTrigger />
      <SidebarState />
    </SidebarProvider>
  )

  await user.click(screen.getByRole("button", { name: /Toggle Sidebar/i }))

  expect(screen.getByLabelText("Sidebar state")).toHaveTextContent("collapsed")
  expect(document.cookie).toContain("sidebar_state=false")
  document.cookie = "sidebar_state=; max-age=0; path=/"
})

it("ignores its keyboard shortcut while typing", async () => {
  const user = userEvent.setup()
  render(
    <SidebarProvider>
      <SidebarState />
      <TextField aria-label="Name">
        <Input />
      </TextField>
    </SidebarProvider>
  )
  await user.click(screen.getByRole("textbox", { name: "Name" }))

  await user.keyboard("{Control>}b{/Control}")

  expect(screen.getByLabelText("Sidebar state")).toHaveTextContent("expanded")
})
