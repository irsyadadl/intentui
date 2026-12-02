import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { TimeField, TimeInput } from "@/components/ui/time-field"
import { Time } from "@internationalized/date"

it("edits a segment using the keyboard", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <TimeField aria-label="Schedule" defaultValue={new Time(10, 30)} onChange={onChange}>
      <TimeInput />
    </TimeField>
  )
  const segment = screen.getByRole("spinbutton", { name: /^hour,/i })

  segment.focus()
  await user.keyboard("{ArrowUp}")

  expect(onChange.mock.lastCall?.[0].hour).toBe(11)
})
