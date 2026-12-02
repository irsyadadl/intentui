import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import {
  Chart,
  ChartLegendContent,
  constructCategoryColors,
  getColorValue,
  valueToPercent,
} from "@/components/ui/chart"
import { useChartLayout } from "@/test/chart-layout"

useChartLayout()

it("cycles category colors and resolves semantic color keys", () => {
  expect([...constructCategoryColors(["a", "b", "c"], ["chart-1", "chart-2"])]).toEqual([
    ["a", "chart-1"],
    ["b", "chart-2"],
    ["c", "chart-1"],
  ])
  expect(getColorValue("chart-2")).toBe("var(--chart-2)")
  expect(getColorValue()).toBe("var(--chart-1)")
  expect(valueToPercent(0.125)).toBe("13%")
})

it("updates the selected series from legend interaction", async () => {
  const user = userEvent.setup()
  render(
    <Chart config={{ sales: { label: "Sales" } }}>
      {({ selectedLegend }) => (
        <div>
          <output aria-label="Selected series">{selectedLegend ?? "All"}</output>
          <ChartLegendContent
            payload={[{ dataKey: "sales", value: "Sales", color: "var(--chart-1)" }]}
          />
        </div>
      )}
    </Chart>
  )

  await user.click(await screen.findByRole("radio", { name: "Legend Item" }))

  expect(screen.getByLabelText("Selected series")).toHaveTextContent("sales")
})
