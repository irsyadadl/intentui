import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import { RadialBarChart } from "@/components/ui/radial-bar-chart"
import { useChartLayout } from "@/test/chart-layout"

useChartLayout()

it("renders the configured series and legend labels", async () => {
  const { container, rerender } = render(
    <RadialBarChart
      data={[
        { month: "Jan", sales: 10 },
        { month: "Feb", sales: 20 },
      ]}
      dataKey="month"
      config={{ sales: { label: "Sales", color: "var(--chart-1)" } }}
      legend
      series={[{ dataKey: "sales", radialBarProps: { isAnimationActive: false } }]}
    />
  )

  await waitFor(() =>
    expect(container.querySelector(".recharts-radial-bar-sector")).toBeInTheDocument()
  )
  expect(screen.getByText("Sales")).toBeInTheDocument()

  rerender(
    <RadialBarChart
      data={[{ month: "Jan", sales: 10 }]}
      dataKey="month"
      config={{ sales: { label: "Sales" } }}
      legend={false}
      series={[{ dataKey: "sales", radialBarProps: { isAnimationActive: false } }]}
    />
  )
  expect(screen.queryByText("Sales")).not.toBeInTheDocument()
})
