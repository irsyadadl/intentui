import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import { AreaChart } from "@/components/ui/area-chart"
import { useChartLayout } from "@/test/chart-layout"

useChartLayout()

it("renders the configured series and legend labels", async () => {
  const { container, rerender } = render(
    <AreaChart
      data={[
        { month: "Jan", sales: 10 },
        { month: "Feb", sales: 20 },
      ]}
      dataKey="month"
      config={{ sales: { label: "Sales", color: "var(--chart-1)" } }}
      legend
      areaProps={{ isAnimationActive: false }}
    />
  )

  await waitFor(() => expect(container.querySelector(".recharts-area")).toBeInTheDocument())
  expect(screen.getByText("Sales")).toBeInTheDocument()

  rerender(
    <AreaChart
      data={[{ month: "Jan", sales: 10 }]}
      dataKey="month"
      config={{ sales: { label: "Sales" } }}
      legend={false}
      areaProps={{ isAnimationActive: false }}
    />
  )
  expect(screen.queryByText("Sales")).not.toBeInTheDocument()
})
