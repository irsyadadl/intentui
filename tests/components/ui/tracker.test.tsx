import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Tracker } from "@/components/ui/tracker"

it("shows the status of the clicked block", async () => {
  const user = userEvent.setup()
  const { container } = render(
    <Tracker data={[{ tooltip: "Operational" }, { tooltip: "Maintenance" }]} />
  )

  await user.click(container.firstElementChild!.firstElementChild!)

  expect(await screen.findByRole("tooltip")).toHaveTextContent("Operational")
})
