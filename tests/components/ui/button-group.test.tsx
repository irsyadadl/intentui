import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"

it("preserves content and semantic markup", () => {
  render(
    <ButtonGroup aria-label="Actions">
      <ButtonGroupText>Project actions</ButtonGroupText>
    </ButtonGroup>
  )

  expect(screen.getByRole("group", { name: "Actions" })).toHaveTextContent("Project actions")
})
