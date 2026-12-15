import { expect, it, vi } from "vitest"
import { renderToString } from "react-dom/server"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectSection,
  SelectSectionHeader,
} from "@/components/ui/select"
import { Collection } from "react-aria-components/Collection"
import { Label } from "@/components/ui/field"
import SelectSectionDemo from "@/components/examples/pickers/select/select-section-example"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("selects an option and reports its key", async () => {
  const onChange = vi.fn()
  render(
    <Select onChange={onChange}>
      <Label>Framework</Label>
      <SelectTrigger />
      <SelectContent>
        <SelectItem id="react">React</SelectItem>
        <SelectItem id="vue">Vue</SelectItem>
      </SelectContent>
    </Select>
  )
  const tester = ariaUser.createTester("Select", { root: screen.getByRole("button") })

  await tester.toggleOptionSelection({ option: "Vue" })

  expect(onChange).toHaveBeenLastCalledWith("vue")
  expect(screen.getByRole("button")).toHaveTextContent("Vue")
})

it("server renders the section example", () => {
  const html = renderToString(<SelectSectionDemo />)
  expect(html).toContain("Cairo")
})

it("renders section headers", async () => {
  render(
    <Select aria-label="Countries">
      <SelectTrigger />
      <SelectContent
        items={[
          {
            id: 1,
            name: "Egypt",
            cities: [{ id: 101, name: "Cairo" }],
          },
        ]}
      >
        {(country) => (
          <SelectSection id={country.id}>
            <SelectSectionHeader>{country.name}</SelectSectionHeader>
            <Collection items={country.cities}>
              {(city) => <SelectItem textValue={city.name}>{city.name}</SelectItem>}
            </Collection>
          </SelectSection>
        )}
      </SelectContent>
    </Select>
  )

  const tester = ariaUser.createTester("Select", { root: screen.getByRole("button") })
  await tester.open()

  expect(screen.getByRole("group", { name: "Egypt" })).toBeInTheDocument()
  expect(screen.getByRole("option", { name: "Cairo" })).toBeInTheDocument()
})
