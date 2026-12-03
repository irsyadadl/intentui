import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Carousel, CarouselContent, CarouselItem, CarouselButton } from "@/components/ui/carousel"

it("labels its region and disables navigation for a single slide", () => {
  render(
    <Carousel aria-label="Gallery">
      <CarouselContent>
        <CarouselItem>First slide</CarouselItem>
      </CarouselContent>
      <CarouselButton segment="previous" />
      <CarouselButton segment="next" />
    </Carousel>
  )

  expect(screen.getByRole("region", { name: "Gallery" })).toHaveAttribute(
    "aria-roledescription",
    "carousel"
  )
  expect(screen.getByText("First slide")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Previous slide" })).toBeDisabled()
  expect(screen.getByRole("button", { name: "Next slide" })).toBeDisabled()
})
