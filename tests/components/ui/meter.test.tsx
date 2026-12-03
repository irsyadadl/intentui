import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Meter, MeterValue, MeterTrack } from "@/components/ui/meter"

it("exposes the value and updates when progress changes", () => {
  const { rerender } = render(
    <Meter aria-label="Usage" value={25}>
      <MeterValue />
      <MeterTrack />
    </Meter>
  )
  expect(screen.getByRole("meter", { name: "Usage" })).toHaveAttribute("aria-valuenow", "25")

  rerender(
    <Meter aria-label="Usage" value={75}>
      <MeterValue />
      <MeterTrack />
    </Meter>
  )

  expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "75")
})
