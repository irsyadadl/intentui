import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { TagGroup, TagList, Tag } from "@/components/ui/tag-group"

it("reports the removed tag key", async () => {
  const user = userEvent.setup()
  const onRemove = vi.fn()
  render(
    <TagGroup aria-label="Topics" onRemove={onRemove}>
      <TagList>
        <Tag id="react">React</Tag>
        <Tag id="design">Design</Tag>
      </TagList>
    </TagGroup>
  )

  await user.click(screen.getByRole("button", { name: "Remove React" }))

  expect([...onRemove.mock.calls[0][0]]).toEqual(["react"])
})
