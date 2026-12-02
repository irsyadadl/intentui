import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Link } from "@/components/ui/link"

it("preserves navigation attributes", () => {
  render(
    <Link href="https://example.com" target="_blank" rel="noreferrer">
      Documentation
    </Link>
  )

  expect(screen.getByRole("link", { name: "Documentation" })).toHaveAttribute(
    "href",
    "https://example.com"
  )
  expect(screen.getByRole("link")).toHaveAttribute("target", "_blank")
})

it("blocks activation while disabled", async () => {
  const user = userEvent.setup()
  const onPress = vi.fn()
  render(
    <Link isDisabled onPress={onPress}>
      Documentation
    </Link>
  )

  await user.click(screen.getByRole("link"))

  expect(onPress).not.toHaveBeenCalled()
})
