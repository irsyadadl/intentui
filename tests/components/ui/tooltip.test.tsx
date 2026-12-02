import { Button as TooltipButton } from "react-aria-components/Button"
import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { TooltipTrigger, Tooltip } from "@/components/ui/tooltip"

it("describes a keyboard-focused trigger and dismisses with Escape", async () => {
  const user = userEvent.setup()
  render(
    <TooltipTrigger delay={0}>
      <TooltipButton>Save</TooltipButton>
      <Tooltip>Save your changes</Tooltip>
    </TooltipTrigger>
  )

  await user.tab()

  expect(await screen.findByRole("tooltip")).toHaveTextContent("Save your changes")
  expect(screen.getByRole("button", { name: "Save" })).toHaveAccessibleDescription(
    "Save your changes"
  )
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument())
})
