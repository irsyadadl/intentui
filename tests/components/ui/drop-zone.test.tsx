import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { DropZone } from "@/components/ui/drop-zone"
import { FileTrigger } from "@/components/ui/file-trigger"

it("keeps an accessible file picker available as an alternative to dragging", async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  const file = new File(["report"], "report.txt", { type: "text/plain" })
  const { container } = render(
    <DropZone aria-label="Upload">
      <FileTrigger onSelect={onSelect}>Choose a file</FileTrigger>
    </DropZone>
  )

  await user.upload(container.querySelector<HTMLInputElement>('input[type="file"]')!, file)

  expect(onSelect.mock.calls[0][0][0]).toBe(file)
  expect(screen.getByRole("button", { name: "Choose a file" })).toBeInTheDocument()
})
