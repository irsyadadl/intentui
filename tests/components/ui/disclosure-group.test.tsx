import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import {
  DisclosureGroup,
  Disclosure,
  DisclosureTrigger,
  DisclosurePanel,
} from "@/components/ui/disclosure-group"

it("expands the requested section and collapses the previous section", async () => {
  const user = userEvent.setup()
  render(
    <DisclosureGroup>
      <Disclosure id="shipping">
        <DisclosureTrigger>Shipping</DisclosureTrigger>
        <DisclosurePanel>Ships tomorrow</DisclosurePanel>
      </Disclosure>
      <Disclosure id="returns">
        <DisclosureTrigger>Returns</DisclosureTrigger>
        <DisclosurePanel>Return within 30 days</DisclosurePanel>
      </Disclosure>
    </DisclosureGroup>
  )

  await user.click(screen.getByRole("button", { name: "Shipping" }))

  expect(screen.getByRole("button", { name: "Shipping" })).toHaveAttribute("aria-expanded", "true")
  expect(screen.getByText("Ships tomorrow")).toBeVisible()
  await user.click(screen.getByRole("button", { name: "Returns" }))
  expect(screen.getByRole("button", { name: "Shipping" })).toHaveAttribute("aria-expanded", "false")
  expect(screen.getByText("Return within 30 days")).toBeVisible()
})
