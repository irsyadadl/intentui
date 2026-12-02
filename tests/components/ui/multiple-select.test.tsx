import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import {
  MultipleSelect,
  MultipleSelectContent,
  MultipleSelectItem,
} from "@/components/ui/multiple-select"
import { Label } from "@/components/ui/field"

it("adds options and removes selected tags", async () => {
  const user = userEvent.setup()
  const items = [
    { id: "react", name: "React" },
    { id: "vue", name: "Vue" },
  ]
  render(
    <MultipleSelect>
      <Label>Frameworks</Label>
      <MultipleSelectContent items={items}>
        {(item) => <MultipleSelectItem id={item.id}>{item.name}</MultipleSelectItem>}
      </MultipleSelectContent>
    </MultipleSelect>
  )
  expect(screen.getByText("No selected items")).toBeInTheDocument()

  await user.click(screen.getByRole("button"))
  await user.click(screen.getByRole("option", { name: "React" }))
  await user.keyboard("{Escape}")

  expect(screen.getByRole("row", { name: /React/ })).toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: /Remove React/ }))
  expect(screen.getByText("No selected items")).toBeInTheDocument()
})
