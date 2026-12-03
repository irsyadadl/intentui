import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Textarea } from "@/components/ui/textarea"

import { TextField } from "@/components/ui/text-field"
import { Label, Description } from "@/components/ui/field"

it("connects its label and description and accepts text", async () => {
  const user = userEvent.setup()
  render(
    <TextField>
      <Label>Message</Label>
      <Textarea />
      <Description>Visible to your team</Description>
    </TextField>
  )

  await user.type(screen.getByRole("textbox", { name: "Message" }), "Hello team")

  expect(screen.getByRole("textbox")).toHaveValue("Hello team")
  expect(screen.getByRole("textbox")).toHaveAccessibleDescription("Visible to your team")
})

it("keeps a read-only value unchanged", async () => {
  const user = userEvent.setup()
  render(
    <TextField aria-label="Message" defaultValue="Original" isReadOnly>
      <Textarea />
    </TextField>
  )

  await user.type(screen.getByRole("textbox"), "Changed")

  expect(screen.getByRole("textbox")).toHaveValue("Original")
})
