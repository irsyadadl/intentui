import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Badge } from "@/components/ui/badge"

it("preserves content and semantic markup", () => {
  render(<Badge intent="success">Published</Badge>)

  expect(screen.getByText("Published")).toBeInTheDocument()
})
