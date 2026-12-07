"use client"

import { Description, Fieldset, Legend } from "@/components/ui/field"
import { Radio, RadioField, RadioGroup } from "@/components/ui/radio"
import { CheckboxField, Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { useState } from "react"

export function ControlExample() {
  const [access, setAccess] = useState("anyone")

  return (
    <Fieldset>
      <Legend>Who can access</Legend>
      <RadioGroup value={access} onChange={setAccess}>
        <RadioField value="anyone">
          <Radio>Anyone with the link</Radio>
          <Description>Anyone who has the link can open this file.</Description>
        </RadioField>

        <CheckboxGroup
          defaultValue={["view"]}
          className="pl-8"
          isDisabled={access === "restricted"}
        >
          <CheckboxField value="view">
            <Checkbox>View</Checkbox>
            <Description>People can open and read the file.</Description>
          </CheckboxField>
          <CheckboxField value="comment">
            <Checkbox>Comment</Checkbox>
            <Description>People can leave comments on the file.</Description>
          </CheckboxField>
          <CheckboxField value="edit">
            <Checkbox>Edit</Checkbox>
            <Description>People can make changes to the file.</Description>
          </CheckboxField>
        </CheckboxGroup>

        <RadioField value="restricted">
          <Radio>Restricted</Radio>
          <Description>Only people you specifically invite can access this file.</Description>
        </RadioField>
      </RadioGroup>
    </Fieldset>
  )
}
