import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { FileTrigger } from "@/components/ui/file-trigger"

it("returns the selected file", async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  const file = new File(["report"], "report.txt", { type: "text/plain" })
  const { container } = render(<FileTrigger onSelect={onSelect}>Upload report</FileTrigger>)

  await user.upload(container.querySelector<HTMLInputElement>('input[type="file"]')!, file)

  expect(onSelect.mock.calls[0][0][0]).toBe(file)
})

it("disables browsing while disabled", () => {
  render(<FileTrigger isDisabled>Upload report</FileTrigger>)

  expect(screen.getByRole("button", { name: "Upload report" })).toBeDisabled()
})
