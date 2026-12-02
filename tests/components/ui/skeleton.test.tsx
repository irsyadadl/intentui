import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Skeleton } from "@/components/ui/skeleton"

it("removes loading state while keeping its content mounted", () => {
  const { rerender } = render(
    <Skeleton isLoading data-testid="loading">
      Project
    </Skeleton>
  )
  expect(screen.getByTestId("loading")).toHaveAttribute("data-loading")

  rerender(<Skeleton data-testid="loading">Project</Skeleton>)

  expect(screen.getByTestId("loading")).not.toHaveAttribute("data-loading")
  expect(screen.getByText("Project")).toBeInTheDocument()
})
