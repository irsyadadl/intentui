import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Fieldset, Legend, Label, Description, FieldError } from "@/components/ui/field"
import { TextField } from "@/components/ui/text-field"
import { Input } from "@/components/ui/input"

it("groups fields and associates validation feedback with the input", () => {
  render(
    <Fieldset>
      <Legend>Profile</Legend>
      <TextField isInvalid>
        <Label>Name</Label>
        <Input />
        <Description>Your public name</Description>
        <FieldError>Name is required</FieldError>
      </TextField>
    </Fieldset>
  )

  expect(screen.getByRole("group", { name: "Profile" })).toBeInTheDocument()
  expect(screen.getByRole("textbox", { name: "Name" })).toHaveAttribute("aria-invalid", "true")
  expect(screen.getByRole("textbox")).toHaveAccessibleDescription(/Your public name/)
  expect(screen.getByText("Name is required")).toBeInTheDocument()
})
