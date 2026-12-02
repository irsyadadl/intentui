import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { PieChart } from "@/components/ui/pie-chart"
import { useChartLayout } from "@/test/chart-layout"

useChartLayout()

it("shows the formatted sum in the donut and supports a custom label", async () => {
  const data = [
    { name: "Direct", value: 10 },
    { name: "Search", value: 20 },
  ]
  const { rerender } = render(
    <PieChart
      data={data}
      dataKey="value"
      config={{}}
      variant="donut"
      showLabel
      valueFormatter={(value) => `${value} visits`}
      pieProps={{ isAnimationActive: false }}
    />
  )

  expect(await screen.findByText("30 visits")).toBeInTheDocument()

  rerender(
    <PieChart
      data={data}
      dataKey="value"
      config={{}}
      variant="donut"
      showLabel
      label="Traffic"
      pieProps={{ isAnimationActive: false }}
    />
  )
  expect(screen.getByText("Traffic")).toBeInTheDocument()
  expect(screen.queryByText("30 visits")).not.toBeInTheDocument()
})
