"use client"

import { Form } from "react-aria-components/Form"
import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxField } from "@/components/ui/checkbox"
import { FieldGroup, Fieldset, Label, Legend } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Link } from "@/components/ui/link"
import { TextField } from "@/components/ui/text-field"
import { Text } from "@/components/ui/text"

export function FieldsetExample() {
  return (
    <Form>
      <Fieldset>
        <Legend>Login</Legend>
        <Text>Don't loose the level, just keep on going.</Text>
        <TextField isRequired>
          <Label>Email</Label>
          <Input placeholder="Enter your email" />
        </TextField>
        <TextField isRequired>
          <Label>Password</Label>
          <Input type="password" placeholder="Enter your password" />
        </TextField>
        <FieldGroup className="flex items-center justify-between">
          <CheckboxField>
            <Checkbox>Remember me</Checkbox>
          </CheckboxField>
          <Link
            className="text-base/6 text-primary-subtle-foreground hover:underline sm:text-sm/6"
            href="#"
          >
            Forgot password?
          </Link>
        </FieldGroup>
      </Fieldset>
      <Button isCircle className="w-full mt-6">
        Login
      </Button>
    </Form>
  )
}
