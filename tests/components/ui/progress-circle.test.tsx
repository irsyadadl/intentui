import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { ProgressCircle } from "@/components/ui/progress-circle"

it("exposes the value and updates when progress changes", () => {
  const { rerender } = render(<ProgressCircle aria-label="Usage" value={25}></ProgressCircle>)
  expect(screen.getByRole("progressbar", { name: "Usage" })).toHaveAttribute("aria-valuenow", "25")

  rerender(<ProgressCircle aria-label="Usage" value={75}></ProgressCircle>)

  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "75")
})
