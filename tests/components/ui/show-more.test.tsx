import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { ShowMore } from "@/components/ui/show-more"

it("reports expanded selection when pressed", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(<ShowMore onChange={onChange}>Show more</ShowMore>)

  await user.click(screen.getByRole("button", { name: "Show more" }))

  expect(onChange).toHaveBeenCalledWith(true)
})

it("renders noninteractive text when requested", () => {
  render(<ShowMore as="text" text="End of results" />)

  expect(screen.getByText("End of results")).toBeInTheDocument()
  expect(screen.queryByRole("button")).not.toBeInTheDocument()
})
