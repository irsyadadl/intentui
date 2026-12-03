import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { ProgressBar, ProgressBarValue, ProgressBarTrack } from "@/components/ui/progress-bar"

it("exposes the value and updates when progress changes", () => {
  const { rerender } = render(
    <ProgressBar aria-label="Usage" value={25}>
      <ProgressBarValue />
      <ProgressBarTrack />
    </ProgressBar>
  )
  expect(screen.getByRole("progressbar", { name: "Usage" })).toHaveAttribute("aria-valuenow", "25")

  rerender(
    <ProgressBar aria-label="Usage" value={75}>
      <ProgressBarValue />
      <ProgressBarTrack />
    </ProgressBar>
  )

  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "75")
})
