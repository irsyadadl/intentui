import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { DateField, DateInput } from "@/components/ui/date-field"
import { CalendarDate } from "@internationalized/date"

it("edits a segment using the keyboard", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <DateField
      aria-label="Schedule"
      defaultValue={new CalendarDate(2026, 9, 18)}
      onChange={onChange}
    >
      <DateInput />
    </DateField>
  )
  const segment = screen.getByRole("spinbutton", { name: /^day,/i })

  segment.focus()
  await user.keyboard("{ArrowUp}")

  expect(onChange.mock.lastCall?.[0].day).toBe(19)
})
