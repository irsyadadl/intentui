import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Snippet, SnippetTabsList, SnippetTab, SnippetTabPanel } from "@/components/ui/snippet"

it("copies the active snippet and announces completion", async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, "writeText")
  render(
    <Snippet>
      <SnippetTabsList aria-label="Package manager">
        <SnippetTab id="bun">Bun</SnippetTab>
      </SnippetTabsList>
      <SnippetTabPanel id="bun">bun add react</SnippetTabPanel>
    </Snippet>
  )

  await user.click(screen.getByRole("button", { name: "Copy to clipboard" }))

  expect(writeText).toHaveBeenCalledWith("bun add react")
  expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument()
})
