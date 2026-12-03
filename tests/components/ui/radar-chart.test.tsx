import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import { RadarChart } from "@/components/ui/radar-chart"
import { useChartLayout } from "@/test/chart-layout"

useChartLayout()

it("renders the configured series and legend labels", async () => {
  const { container, rerender } = render(
    <RadarChart
      data={[
        { month: "Jan", sales: 10 },
        { month: "Feb", sales: 20 },
      ]}
      dataKey="month"
      config={{ sales: { label: "Sales", color: "var(--chart-1)" } }}
      legend
      series={[{ dataKey: "sales", radarProps: { isAnimationActive: false } }]}
    />
  )

  await waitFor(() => expect(container.querySelector(".recharts-radar")).toBeInTheDocument())
  expect(screen.getByText("Sales")).toBeInTheDocument()

  rerender(
    <RadarChart
      data={[{ month: "Jan", sales: 10 }]}
      dataKey="month"
      config={{ sales: { label: "Sales" } }}
      legend={false}
      series={[{ dataKey: "sales", radarProps: { isAnimationActive: false } }]}
    />
  )
  expect(screen.queryByText("Sales")).not.toBeInTheDocument()
})
