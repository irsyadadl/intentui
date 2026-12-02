import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Breadcrumbs, BreadcrumbsItem } from "@/components/ui/breadcrumbs"

it("preserves content and semantic markup", () => {
  render(
    <Breadcrumbs>
      <BreadcrumbsItem href="https://example.com">Home</BreadcrumbsItem>
      <BreadcrumbsItem>Projects</BreadcrumbsItem>
    </Breadcrumbs>
  )

  expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "https://example.com")
  expect(screen.getByText("Projects")).toHaveAttribute("aria-current", "page")
})
