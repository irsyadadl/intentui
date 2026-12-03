import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Avatar } from "@/components/ui/avatar"

it("renders an image with its alternative text", () => {
  render(<Avatar src="/avatar.png" alt="Ada Lovelace" />)

  expect(screen.getByRole("img", { name: "Ada Lovelace" })).toHaveAttribute("src", "/avatar.png")
})

it("renders initials when no image is supplied", () => {
  render(<Avatar initials="AL" alt="Ada Lovelace" />)

  expect(screen.getByText("AL")).toBeInTheDocument()
  expect(screen.queryByRole("img")).not.toBeInTheDocument()
})
