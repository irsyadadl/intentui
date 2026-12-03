import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { render } from "@/test/render"
import { LineChart } from "@/components/ui/line-chart"
import { useChartLayout } from "@/test/chart-layout"

useChartLayout()

it("renders the configured series and legend labels", async () => {
  const { container, rerender } = render(
    <LineChart
      data={[
        { month: "Jan", sales: 10 },
        { month: "Feb", sales: 20 },
      ]}
      dataKey="month"
      config={{ sales: { label: "Sales", color: "var(--chart-1)" } }}
      legend
      lineProps={{ isAnimationActive: false }}
    />
  )

  await waitFor(() => expect(container.querySelector(".recharts-line")).toBeInTheDocument())
  expect(screen.getByText("Sales")).toBeInTheDocument()

  rerender(
    <LineChart
      data={[{ month: "Jan", sales: 10 }]}
      dataKey="month"
      config={{ sales: { label: "Sales" } }}
      legend={false}
      lineProps={{ isAnimationActive: false }}
    />
  )
  expect(screen.queryByText("Sales")).not.toBeInTheDocument()
})
