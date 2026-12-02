import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import {
  DescriptionList,
  DescriptionTerm,
  DescriptionDetails,
} from "@/components/ui/description-list"

it("preserves content and semantic markup", () => {
  render(
    <DescriptionList>
      <DescriptionTerm>Owner</DescriptionTerm>
      <DescriptionDetails>Ada</DescriptionDetails>
    </DescriptionList>
  )

  expect(screen.getByRole("term")).toHaveTextContent("Owner")
  expect(screen.getByRole("definition")).toHaveTextContent("Ada")
})
