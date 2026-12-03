import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Text, Strong, Code, TextLink } from "@/components/ui/text"

it("preserves content and semantic markup", () => {
  render(
    <Text>
      <Strong>Install</Strong> <Code>bun install</Code>{" "}
      <TextLink href="https://example.com/docs">Documentation</TextLink>
    </Text>
  )

  expect(screen.getByRole("link", { name: "Documentation" })).toHaveAttribute(
    "href",
    "https://example.com/docs"
  )
  expect(screen.getByText("Install").tagName).toBe("STRONG")
  expect(screen.getByText("bun install").tagName).toBe("CODE")
})
