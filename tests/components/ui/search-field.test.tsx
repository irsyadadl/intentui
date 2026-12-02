import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { SearchField, SearchInput } from "@/components/ui/search-field"

it("clears a search and reports the empty value", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <SearchField defaultValue="React" onChange={onChange}>
      <SearchInput />
    </SearchField>
  )

  await user.click(screen.getByRole("button", { name: "Clear search" }))

  expect(screen.getByRole("searchbox", { name: "Search" })).toHaveValue("")
  expect(onChange).toHaveBeenLastCalledWith("")
})
