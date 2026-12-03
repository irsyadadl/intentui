import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { ThemeProvider } from "@/components/theme-provider"
import { Toast } from "@/components/ui/toast"

it("renders the toast provider", () => {
  render(
    <ThemeProvider>
      <Toast />
    </ThemeProvider>
  )

  expect(screen.getByRole("region")).toBeInTheDocument()
})
