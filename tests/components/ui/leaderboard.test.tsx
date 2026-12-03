import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import {
  Leaderboard,
  LeaderboardContent,
  LeaderboardItem,
  LeaderboardStart,
  LeaderboardEnd,
} from "@/components/ui/leaderboard"

it("labels each value and invokes its action", async () => {
  const user = userEvent.setup()
  const onAction = vi.fn()
  render(
    <Leaderboard>
      <LeaderboardContent>
        <LeaderboardItem value={25} maxValue={50} onAction={onAction}>
          <LeaderboardStart>Search</LeaderboardStart>
          <LeaderboardEnd>25 visits</LeaderboardEnd>
        </LeaderboardItem>
      </LeaderboardContent>
    </Leaderboard>
  )

  await user.click(screen.getByRole("progressbar", { name: "Search" }))

  expect(onAction).toHaveBeenCalledTimes(1)
  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25")
  expect(screen.getByText("25 visits")).toBeInTheDocument()
})
