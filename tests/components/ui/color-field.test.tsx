import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { ColorField } from "@/components/ui/color-field"
import { Input } from "@/components/ui/input"

it("accepts a hex color and commits it on blur", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <ColorField aria-label="Color" defaultValue="#ff0000" onChange={onChange}>
      <Input />
    </ColorField>
  )

  await user.clear(screen.getByRole("textbox"))
  await user.type(screen.getByRole("textbox"), "00ff00")
  await user.tab()

  expect(onChange.mock.lastCall?.[0].toString("hex")).toBe("#00FF00")
})
