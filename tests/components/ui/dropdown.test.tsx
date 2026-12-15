import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import {
  DropdownItem,
  DropdownLabel,
  DropdownDescription,
  DropdownSection,
  DropdownSectionHeader,
} from "@/components/ui/dropdown"
import { ListBox } from "@/components/ui/list-box"

it("associates an option with its description and section", () => {
  render(
    <ListBox aria-label="Plans">
      <DropdownSection>
        <DropdownSectionHeader>Available plans</DropdownSectionHeader>
        <DropdownItem id="pro" textValue="Pro">
          <DropdownLabel>Pro</DropdownLabel>
          <DropdownDescription>For teams</DropdownDescription>
        </DropdownItem>
      </DropdownSection>
    </ListBox>
  )

  expect(screen.getByRole("option", { name: "Pro" })).toHaveAccessibleDescription("For teams")
  expect(screen.getByRole("group", { name: "Available plans" })).toBeInTheDocument()
})
