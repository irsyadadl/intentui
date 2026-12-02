import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Preview, PreviewTrigger } from "@/components/ui/preview"
import { Link } from "@/components/ui/link"
import { Dialog as PrimitiveDialog } from "react-aria-components/Dialog"
import { DialogTitle } from "@/components/ui/dialog"

import userEvent from "@testing-library/user-event"

it("shows a preview when the trigger receives keyboard focus", async () => {
  const user = userEvent.setup()
  render(
    <PreviewTrigger delay={0}>
      <Link href="https://example.com">Ada</Link>
      <Preview>
        <PrimitiveDialog>
          <DialogTitle>Ada profile</DialogTitle>
        </PrimitiveDialog>
      </Preview>
    </PreviewTrigger>
  )

  await user.tab()

  expect(await screen.findByRole("dialog", { name: "Ada profile" })).toBeInTheDocument()
})
