import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { TagField } from "@/components/ui/tag-field"
import { Input } from "@/components/ui/input"

it("trims and deduplicates tags and removes them", async () => {
  const user = userEvent.setup()
  render(
    <TagField aria-label="Topics">
      <Input />
    </TagField>
  )

  await user.type(
    screen.getByRole("textbox", { name: "Topics" }),
    " React {Enter}react{Enter}Design{Enter}"
  )

  expect(screen.getAllByRole("row")).toHaveLength(2)
  expect(screen.getByRole("row", { name: /React/ })).toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: "Remove React" }))
  expect(screen.queryByRole("row", { name: /React/ })).not.toBeInTheDocument()
  expect(screen.getByRole("textbox", { name: "Topics" })).toHaveValue("")
})

it("shows a required message after leaving an empty field", async () => {
  const user = userEvent.setup()
  render(
    <TagField aria-label="Topics" isRequired>
      <Input />
    </TagField>
  )

  await user.click(screen.getByRole("textbox", { name: "Topics" }))
  await user.tab()

  expect(screen.getByText("At least one item is required")).toBeInTheDocument()
})
