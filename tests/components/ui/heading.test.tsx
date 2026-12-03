import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Heading } from "@/components/ui/heading"

it.each([1, 2, 3, 4] as const)("renders heading level %i", (level) => {
  render(<Heading level={level}>Projects</Heading>)

  expect(screen.getByRole("heading", { level, name: "Projects" })).toBeInTheDocument()
})
