import { expect, it, vi } from "vitest"
import { screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Playground } from "@/app/(home)/partials/playground"

vi.mock("@/components/docs/code-highlighter", () => ({
  CodeHighlighter: ({ code }: { code: string }) => <code>{code}</code>,
}))

it.each(["Select", "Combo Box"])("supports multiple roles in %s", async (name) => {
  const user = userEvent.setup()
  render(<Playground />)
  await user.click(screen.getByRole("tab", { name }))
  await user.selectOptions(screen.getByLabelText("Selection mode"), "multiple")
  expect(screen.getByRole("code")).toHaveTextContent('selectionMode="multiple"')
  if (name === "Select") await user.click(screen.getByRole("button", { name: /Role/ }))
  else {
    await user.click(screen.getByPlaceholderText("Search roles"))
    await user.keyboard("{ArrowDown}")
  }
  const list = within(await screen.findByRole("listbox"))
  expect(list.getAllByRole("option")).toHaveLength(12)
  for (const role of ["Admin", "Editor"]) {
    await user.click(screen.getByRole("option", { name: role }))
  }
  if (name === "Combo Box") {
    await user.keyboard("{Escape}")
    await user.click(screen.getByRole("button", { name: /Remove Admin/ }))
    expect(screen.queryByRole("button", { name: /Remove Admin/ })).toBeNull()
    expect(screen.getByRole("button", { name: /Remove Editor/ })).toBeVisible()
  } else expect(list.getAllByRole("option", { selected: true })).toHaveLength(2)
})

it("switches the date preview and JSX between single and range", async () => {
  const user = userEvent.setup()
  render(<Playground />)
  await user.click(screen.getByRole("tab", { name: "Date Picker" }))
  const toggle = screen.getByRole("switch", { name: "Range" })
  await user.click(screen.getByRole("switch", { name: "Required" }))
  await user.click(toggle)
  expect(screen.getByText("Event dates")).toBeVisible()
  expect(screen.getByRole("code")).toHaveTextContent("<DateRangePicker isRequired>")
  expect(screen.getByRole("code")).toHaveTextContent("<DateRangePickerTrigger />")
  await user.click(toggle)
  expect(screen.getByText("Event date")).toBeVisible()
  expect(screen.getByRole("code")).toHaveTextContent(
    '<DatePicker calendar={{ selectionMode: "single" }} isRequired>'
  )
})

it("selects separate dates from an empty picker", async () => {
  const user = userEvent.setup()
  render(<Playground />)
  await user.click(screen.getByRole("tab", { name: "Date Picker" }))
  await user.selectOptions(screen.getByLabelText("Selection mode"), "multiple")
  expect(screen.getByRole("code")).toHaveTextContent('calendar={{ selectionMode: "multiple" }}')
  await user.click(screen.getByText("Select dates"))
  const grid = within(await screen.findByRole("grid"))
  await user.click(grid.getByText("12"))
  await user.click(grid.getByText("17"))
  await user.keyboard("{Escape}")
  expect(screen.getByText(/-12, .*?-17$/)).toBeVisible()
})

it("edits time segments and applies precision to both ends of a range", async () => {
  const user = userEvent.setup()
  render(<Playground />)
  await user.click(screen.getByRole("tab", { name: "Date Picker" }))
  await user.click(screen.getByRole("switch", { name: "Include time" }))
  const hour = screen.getByRole("spinbutton", { name: /hour/i })
  await user.click(hour)
  await user.keyboard("14")
  expect(hour).toHaveAttribute("aria-valuenow", "14")
  await user.selectOptions(screen.getByLabelText("Hour cycle"), "12")
  await user.selectOptions(screen.getByLabelText("Granularity"), "second")
  await user.click(screen.getByRole("switch", { name: "Range" }))
  expect(screen.getAllByRole("spinbutton", { name: /second/i })).toHaveLength(2)
  expect(screen.getByRole("code")).toHaveTextContent('granularity="second" hourCycle={12}')
})

it("preserves slider settings across tabs", async () => {
  const user = userEvent.setup()
  render(<Playground />)
  const open = (name: string) => user.click(screen.getByRole("tab", { name }))
  await open("Slider")
  await user.click(screen.getByRole("switch", { name: "Range" }))
  expect(screen.getAllByRole("slider")).toHaveLength(2)
  await open("Table")
  expect(screen.getByLabelText("Selection mode")).toHaveValue("none")
  expect(screen.queryByRole("checkbox")).toBeNull()
  await user.click(screen.getByText("Team"))
  expect(screen.getByRole("columnheader", { name: /Team/ })).toHaveAttribute(
    "aria-sort",
    "descending"
  )
  await open("Color Picker")
  await user.click(screen.getByRole("switch", { name: "Alpha channel" }))
  expect(screen.getByRole("code")).toHaveTextContent('toString("hexa")')
  await open("Slider")
  expect(screen.getAllByRole("slider")).toHaveLength(2)
})
it.each([
  ["Menu", "Filter by team", "Design"],
  ["Popover", "Project access", "Only invited teammates can view this project."],
  ["Tooltip", "Hover or focus", "Duplicate project"],
])("opens %s", async (name, label, content) => {
  const user = userEvent.setup()
  render(<Playground />)
  await user.click(screen.getByRole("tab", { name }))
  const button = screen.getByRole("button", { name: label })
  if (name === "Tooltip") await user.hover(button)
  else await user.click(button)
  expect(await screen.findByText(content)).toBeVisible()
})

it("opens the color picker from a swatch and keeps the edited color", async () => {
  const user = userEvent.setup()
  render(<Playground />)
  await user.click(screen.getByRole("tab", { name: "Color Picker" }))
  const trigger = screen.getByRole("button", { name: /Select color/ })
  expect(screen.queryByRole("textbox")).toBeNull()
  await user.click(trigger)
  const input = await screen.findByRole("textbox", { name: "Color" })
  expect((input as HTMLInputElement).value.toLowerCase()).toBe("#0d6efd")
  await user.clear(input)
  await user.type(input, "#123456")
  await user.tab()
  await user.keyboard("{Escape}")
  await user.click(trigger)
  expect(await screen.findByRole("textbox", { name: "Color" })).toHaveValue("#123456")
})
