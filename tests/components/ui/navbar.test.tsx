import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { NavbarProvider, NavbarTrigger, useNavbar } from "@/components/ui/navbar"

function NavigationState() {
  const { open } = useNavbar()
  return <output aria-label="Navigation state">{open ? "Open" : "Closed"}</output>
}

it("toggles the provider state through its trigger", async () => {
  const user = userEvent.setup()
  render(
    <NavbarProvider>
      <NavbarTrigger />
      <NavigationState />
    </NavbarProvider>
  )

  await user.click(screen.getByRole("button", { name: "Toggle Navbar" }))

  expect(screen.getByLabelText("Navigation state")).toHaveTextContent("Open")
  await user.click(screen.getByRole("button", { name: "Toggle Navbar" }))
  expect(screen.getByLabelText("Navigation state")).toHaveTextContent("Closed")
})
