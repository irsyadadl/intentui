import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"
import { screen, within } from "@testing-library/react"
import { render } from "@/test/render"
import { ProgressList, ProgressListItem } from "@/components/ui/progress-list"
import ProgressListControlledExample from "@/components/examples/statuses/progress-list/progress-list-controlled-example"

it("marks steps before selectedKey as completed and the selected step as current", () => {
  render(
    <ProgressList aria-label="Checkout" selectedKey="payment">
      <ProgressListItem id="cart">Cart</ProgressListItem>
      <ProgressListItem id="payment">Payment</ProgressListItem>
      <ProgressListItem id="review">Review</ProgressListItem>
    </ProgressList>
  )

  const list = screen.getByRole("list", { name: "Checkout" })
  const steps = within(list).getAllByRole("listitem")

  expect(steps).toHaveLength(3)
  expect(steps[0]).toHaveAttribute("data-completed")
  expect(steps[1]).toHaveAttribute("data-current")
  expect(steps[2]).not.toHaveAttribute("data-current")
  expect(steps[2]).not.toHaveAttribute("data-completed")
})

it("supports item collections", () => {
  const steps = [
    { id: "details", label: "Details" },
    { id: "shipping", label: "Shipping" },
  ]

  render(
    <ProgressList aria-label="Order" items={steps} selectedKey="shipping">
      {(step) => <ProgressListItem>{step.label}</ProgressListItem>}
    </ProgressList>
  )

  const list = screen.getByRole("list", { name: "Order" })
  expect(within(list).getByText("Details")).toBeInTheDocument()
  expect(within(list).getByText("Shipping").closest("li")).toHaveAttribute("data-current")
})

it("updates the current step through controlled navigation", async () => {
  const user = userEvent.setup()
  render(<ProgressListControlledExample />)

  const list = screen.getByRole("list", { name: "Project Workflow" })
  const steps = () => within(list).getAllByRole("listitem")

  expect(steps()[1]).toHaveAttribute("data-current")
  await user.click(screen.getByRole("button", { name: "Next" }))
  expect(steps()[2]).toHaveAttribute("data-current")
  await user.click(screen.getByRole("button", { name: "Back" }))
  expect(steps()[1]).toHaveAttribute("data-current")
})
