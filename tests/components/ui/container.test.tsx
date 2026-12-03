import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Container } from "@/components/ui/container"

it("preserves content and semantic markup", () => {
  render(
    <Container role="region" aria-label="Content">
      Dashboard
    </Container>
  )

  expect(screen.getByRole("region", { name: "Content" })).toHaveTextContent("Dashboard")
})
