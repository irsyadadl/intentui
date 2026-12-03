import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import { BarChart } from "@/components/ui/bar-chart"
import { useChartLayout } from "@/test/chart-layout"

useChartLayout()

it("renders the configured series and legend labels", async () => {
  const { container, rerender } = render(
    <BarChart
      data={[
        { month: "Jan", sales: 10 },
        { month: "Feb", sales: 20 },
      ]}
      dataKey="month"
      config={{ sales: { label: "Sales", color: "var(--chart-1)" } }}
      legend
      barProps={{ isAnimationActive: false }}
    />
  )

  await waitFor(() => expect(container.querySelector(".recharts-bar")).toBeInTheDocument())
  expect(screen.getByText("Sales")).toBeInTheDocument()

  rerender(
    <BarChart
      data={[{ month: "Jan", sales: 10 }]}
      dataKey="month"
      config={{ sales: { label: "Sales" } }}
      legend={false}
      barProps={{ isAnimationActive: false }}
    />
  )
  expect(screen.queryByText("Sales")).not.toBeInTheDocument()
})
