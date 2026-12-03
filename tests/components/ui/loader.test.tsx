import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Loader } from "@/components/ui/loader"

it("preserves content and semantic markup", () => {
  render(<Loader aria-label="Uploading" />)

  expect(screen.getByRole("progressbar", { name: "Uploading" })).not.toHaveAttribute(
    "aria-valuenow"
  )
})
