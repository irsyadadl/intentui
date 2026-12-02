import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import {
  Pagination,
  PaginationList,
  PaginationItem,
  PaginationNext,
} from "@/components/ui/pagination"

it("preserves content and semantic markup", () => {
  render(
    <Pagination>
      <PaginationList>
        <PaginationItem isCurrent>1</PaginationItem>
        <PaginationItem href="?page=2">2</PaginationItem>
        <PaginationNext href="?page=2" />
      </PaginationList>
    </Pagination>
  )

  expect(screen.getByRole("navigation", { name: "pagination" })).toBeInTheDocument()
  expect(screen.getByText("1")).toHaveAttribute("aria-current", "page")
  expect(screen.getByRole("link", { name: "Next page" })).toHaveAttribute("href", "?page=2")
})
