"use client"

import { Frame, Choice } from "./playground-frame"
import { extraComponents, ExtraExample, isExtra } from "./playground-extra"
import { Link } from "@/components/ui/link"
import { useRef, useState } from "react"
import { PageContainer } from "@/components/page-container"
import { SectionHeader, SectionTitle } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import {
  ComboBox,
  ComboBoxContent,
  ComboBoxInput,
  ComboBoxItem,
  ComboBoxValue,
} from "@/components/ui/combo-box"
import { DateRangePicker, DateRangePickerTrigger } from "@/components/ui/date-range-picker"
import { DatePicker, DatePickerTrigger } from "@/components/ui/date-picker"
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogBody,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import {
  Sheet,
  SheetTrigger,
  SheetBody,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { Switch, SwitchField } from "@/components/ui/switch"
import { Tag, TagGroup, TagList } from "@/components/ui/tag-group"
import { Tab, TabList, TabPanel, Tabs } from "@/components/ui/tabs"
import { Text } from "@/components/ui/text"
import { ChevronRightIcon } from "@heroicons/react/20/solid"

const projectDetails = [
  "The team is redesigning the onboarding flow so new members can create a workspace, invite teammates, and start their first project.",
  "New members can start with a template or a blank project. They can skip invitations and add teammates later.",
  "Each template includes a sample task with an owner and a due date. Members can edit the task or delete it before inviting anyone.",
  "Next week, five teams will try the new flow. We’ll watch where they pause and ask what they expected to happen next.",
]
const dialogDetails = projectDetails.slice(0, 2)

const originalComponents = [
  "Button",
  "Select",
  "Date Picker",
  "Combo Box",
  "Dialog",
  "Sheet",
] as const
const intents = [
  "primary",
  "secondary",
  "outline",
  "plain",
  "success",
  "warning",
  "danger",
] as const
const sizes = ["xs", "sm", "md", "lg"] as const
const dialogSizes = ["2xs", ...sizes, "xl", "2xl", "3xl", "4xl", "5xl", "fullscreen"] as const
const positions = ["left", "right", "top", "bottom", "start", "end", "center"] as const
const roles = [
  "Viewer",
  "Editor",
  "Admin",
  "Owner",
  "Moderator",
  "Contributor",
  "Designer",
  "Developer",
  "Analyst",
  "Support",
  "Billing",
  "Guest",
]
const components = [...originalComponents, ...extraComponents] as const
const granularities = ["hour", "minute", "second"] as const
const cycles = ["12", "24"] as const
const modes = ["single", "multiple"] as const
const triggers = ["input", "focus", "manual"] as const

export function Playground() {
  const [visited, setVisited] = useState<string[]>(["Button"])
  const scroller = useRef<HTMLDivElement>(null)

  return (
    <section aria-label="Component playground" className="border-page border-b">
      <PageContainer>
        <SectionHeader>
          <SectionTitle className="mt-12">
            Try a component, adjust its props, and copy the code.
          </SectionTitle>
        </SectionHeader>
        <Tabs
          className="gap-0 border-page sm:border-x"
          onSelectionChange={(key) => {
            setVisited((prev) => (prev.includes(String(key)) ? prev : [...prev, String(key)]))
            const container = scroller.current
            if (!container || container.scrollWidth <= container.clientWidth) return
            const tab = container.querySelector<HTMLElement>(`[role="tab"][data-key="${key}"]`)
            if (!tab) return
            const rect = tab.getBoundingClientRect()
            container.scrollBy({
              left:
                rect.left +
                rect.width / 2 -
                container.getBoundingClientRect().left -
                container.clientWidth / 2,
            })
          }}
        >
          <div
            ref={scroller}
            className="-mx-4 motion-safe:scroll-smooth snap-x snap-mandatory scroll-px-4 scroll-fade-x scrollbar-none overflow-x-auto sm:mx-0 sm:scroll-px-6"
          >
            <TabList
              aria-label="Components"
              className="min-w-max border-page border-t px-4 sm:px-6"
            >
              {components.map((name) => (
                <Tab key={name} id={name} className="snap-center">
                  {name}
                </Tab>
              ))}
            </TabList>
          </div>
          {components.map((name) => (
            <TabPanel
              key={name}
              id={name}
              shouldForceMount={visited.includes(name)}
              style={({ isInert }) => (isInert ? { display: "none" } : {})}
            >
              <PlaygroundPanel name={name} />
            </TabPanel>
          ))}
        </Tabs>
      </PageContainer>
    </section>
  )
}

type ComponentName = (typeof components)[number]
const categories: Record<ComponentName, string> = {
  Button: "buttons",
  Select: "pickers",
  "Combo Box": "pickers",
  "Date Picker": "date-and-time",
  Dialog: "overlays",
  Sheet: "overlays",
  Menu: "collections",
  Slider: "controls",
  "Color Picker": "colors",
}
function PlaygroundPanel({ name }: { name: ComponentName }) {
  const [range, setRange] = useState(false)
  const slug = range ? "date-range-picker" : name.toLowerCase().replaceAll(" ", "-")
  return (
    <>
      {isExtra(name) ? (
        <ExtraExample name={name} />
      ) : (
        <Example name={name} range={range} setRange={setRange} />
      )}
      <Link
        className="border-page border-t py-3.5 text-sm sm:px-6 flex items-center gap-x-2 group"
        href={`/docs/components/${categories[name]}/${slug}`}
      >
        View docs <ChevronRightIcon className="group-hover:translate-x-1 duration-200 size-4" />
      </Link>
    </>
  )
}

function Example({
  name,
  range,
  setRange,
}: {
  name: (typeof originalComponents)[number]
  range: boolean
  setRange: (value: boolean) => void
}) {
  const [mode, setMode] = useState<(typeof modes)[number]>("single")
  const [trigger, setTrigger] = useState<(typeof triggers)[number]>("input")
  const [closeOnSelect, setCloseOnSelect] = useState(true)
  const [invalid, setInvalid] = useState(false)
  const [readOnly, setReadOnly] = useState(false)
  const [intent, setIntent] = useState<(typeof intents)[number]>("primary")
  const [size, setSize] = useState<(typeof sizes)[number]>("md")
  const [dialogSize, setDialogSize] = useState<(typeof dialogSizes)[number]>("md")
  const [position, setPosition] = useState<(typeof positions)[number]>("bottom")
  const [floating, setFloating] = useState(false)
  const isOverlay = name === "Dialog" || name === "Sheet"
  const [disabled, setDisabled] = useState(false)
  const [includeTime, setIncludeTime] = useState(false)
  const [granularity, setGranularity] = useState<(typeof granularities)[number]>("minute")
  const [cycle, setCycle] = useState<(typeof cycles)[number]>("24")
  const [required, setRequired] = useState(false)
  const [circle, setCircle] = useState(false)
  const [dismissable, setDismissable] = useState(true)
  const fieldProps = { isDisabled: disabled, isRequired: required }
  const disabledCode = disabled ? " isDisabled" : ""
  const fieldCode = disabledCode + (required ? " isRequired" : "")
  let preview
  let code
  switch (name) {
    case "Button":
      preview = (
        <Button intent={intent} size={size} isCircle={circle} isDisabled={disabled}>
          Save changes
        </Button>
      )
      code = `<Button intent="${intent}" size="${size}"${circle ? " isCircle" : ""}${disabledCode}>Save changes</Button>`
      break
    case "Date Picker": {
      const timed = includeTime && (range || mode === "single")
      const hourCycle = cycle === "12" ? (12 as const) : (24 as const)
      const timeProps = timed ? { granularity, hourCycle, hideTimeZone: true } : {}
      const timeCode = timed
        ? ` granularity="${granularity}" hourCycle={${hourCycle}} hideTimeZone`
        : ""
      const triggerClass =
        range && timed
          ? "grid grid-cols-[1fr_auto] pe-0 *:aria-hidden:hidden *:last:col-start-2 *:last:row-span-2 *:last:row-start-1"
          : undefined
      const tag = range ? "DateRangePicker" : "DatePicker"
      const label = timed
        ? range
          ? "Event start and end"
          : "Event date and time"
        : range || mode === "multiple"
          ? "Event dates"
          : "Event date"
      preview = range ? (
        <DateRangePicker {...fieldProps} {...timeProps}>
          <Label>{label}</Label>
          <DateRangePickerTrigger className={triggerClass} />
        </DateRangePicker>
      ) : (
        <DatePicker key={mode} calendar={{ selectionMode: mode }} {...fieldProps} {...timeProps}>
          <Label>{label}</Label>
          <DatePickerTrigger />
        </DatePicker>
      )
      code = `<${tag}${range ? "" : ` calendar={{ selectionMode: "${mode}" }}`}${timeCode}${fieldCode}>
  <Label>${label}</Label>
  <${tag}Trigger${triggerClass ? ` className="${triggerClass}"` : ""} />
</${tag}>`
      break
    }
    case "Select":
    case "Combo Box": {
      const select = name === "Select"
      const Content = select ? SelectContent : ComboBoxContent
      const Item = select ? SelectItem : ComboBoxItem
      const tag = select ? "Select" : "ComboBox"
      const pickerProps = { ...fieldProps, selectionMode: mode, isInvalid: invalid }
      const options = (
        <Content>
          {roles.map((role) => (
            <Item key={role} id={role} textValue={role}>
              {role}
            </Item>
          ))}
        </Content>
      )
      preview = select ? (
        <Select key={mode} {...pickerProps} shouldCloseOnSelect={closeOnSelect}>
          <Label>Role</Label>
          <SelectTrigger />
          {options}
        </Select>
      ) : (
        <ComboBox key={mode} {...pickerProps} menuTrigger={trigger} isReadOnly={readOnly}>
          <Label>Role</Label>
          <ComboBoxInput placeholder="Search roles" />
          {mode === "multiple" && (
            <ComboBoxValue>
              {({ state }) => {
                const keys = state.value
                if (!Array.isArray(keys) || !keys.length) return null
                return (
                  <TagGroup
                    aria-label="Selected roles"
                    onRemove={
                      disabled || readOnly
                        ? undefined
                        : (removed) => state.setValue(keys.filter((key) => !removed.has(key)))
                    }
                  >
                    <TagList>
                      {keys.map((key) => (
                        <Tag key={key} id={key}>
                          {String(key)}
                        </Tag>
                      ))}
                    </TagList>
                  </TagGroup>
                )
              }}
            </ComboBoxValue>
          )}
          {options}
        </ComboBox>
      )
      const behavior = select
        ? `shouldCloseOnSelect={${closeOnSelect}}`
        : `menuTrigger="${trigger}"${readOnly ? " isReadOnly" : ""}`
      const tags =
        !select && mode === "multiple"
          ? `
  <ComboBoxValue>
    {({ state }) => {
      const keys = state.value
      if (!Array.isArray(keys) || !keys.length) return null
      return (
        <TagGroup
          aria-label="Selected roles"${
            disabled || readOnly
              ? ""
              : `
          onRemove={removed => state.setValue(keys.filter(key => !removed.has(key)))}`
          }
        >
          <TagList>
            {keys.map(key => <Tag key={key} id={key}>{String(key)}</Tag>)}
          </TagList>
        </TagGroup>
      )
    }}
  </ComboBoxValue>`
          : ""
      code = `<${tag} selectionMode="${mode}" ${behavior}${invalid ? " isInvalid" : ""}${fieldCode}>
  <Label>Role</Label>
  ${select ? "<SelectTrigger />" : '<ComboBoxInput placeholder="Search roles" />'}${tags}
  <${tag}Content>
${roles.map((role) => `    <${tag}Item id="${role}" textValue="${role}">${role}</${tag}Item>`).join("\n")}
  </${tag}Content>
</${tag}>`
      break
    }
    case "Dialog":
      preview = (
        <DialogTrigger>
          <Button intent="outline">Open dialog</Button>
          <Dialog size={dialogSize} isDismissable={dismissable}>
            <DialogHeader>
              <DialogTitle>Project details</DialogTitle>
            </DialogHeader>
            <DialogBody className="gap-3">
              {dialogDetails.map((paragraph) => (
                <Text key={paragraph}>{paragraph}</Text>
              ))}
            </DialogBody>
            <DialogFooter>
              <DialogClose>Close</DialogClose>
            </DialogFooter>
          </Dialog>
        </DialogTrigger>
      )
      code = `<DialogTrigger>
  <Button intent="outline">Open dialog</Button>
  <Dialog size="${dialogSize}" isDismissable={${dismissable}}>
    <DialogHeader>
      <DialogTitle>Project details</DialogTitle>
    </DialogHeader>
    <DialogBody className="gap-3">
${dialogDetails.map((paragraph) => `      <Text>${paragraph}</Text>`).join("\n")}
    </DialogBody>
    <DialogFooter>
      <DialogClose>Close</DialogClose>
    </DialogFooter>
  </Dialog>
</DialogTrigger>`
      break
    case "Sheet":
      preview = (
        <SheetTrigger>
          <Button intent="outline">Open sheet</Button>
          <Sheet position={position} isFloat={floating}>
            <SheetHeader>
              <SheetTitle>Project details</SheetTitle>
            </SheetHeader>
            <SheetBody className="gap-3">
              {projectDetails.map((paragraph) => (
                <Text key={paragraph}>{paragraph}</Text>
              ))}
            </SheetBody>
            <SheetFooter>
              <SheetClose>Close</SheetClose>
            </SheetFooter>
          </Sheet>
        </SheetTrigger>
      )
      code = `<SheetTrigger>
  <Button intent="outline">Open sheet</Button>
  <Sheet position="${position}"${floating ? " isFloat" : ""}>
    <SheetHeader>
      <SheetTitle>Project details</SheetTitle>
    </SheetHeader>
    <SheetBody className="gap-3">
${projectDetails.map((paragraph) => `      <Text>${paragraph}</Text>`).join("\n")}
    </SheetBody>
    <SheetFooter>
      <SheetClose>Close</SheetClose>
    </SheetFooter>
  </Sheet>
</SheetTrigger>`
  }
  return (
    <Frame wide={name === "Button" || isOverlay} preview={preview} code={code}>
      {name === "Date Picker" && (
        <>
          {!range && (
            <Choice label="Selection mode" options={modes} value={mode} onChange={setMode} />
          )}
          <SwitchField isSelected={range} onChange={setRange}>
            <Switch>Range</Switch>
          </SwitchField>
          {(range || mode === "single") && (
            <>
              <SwitchField isSelected={includeTime} onChange={setIncludeTime}>
                <Switch>Include time</Switch>
              </SwitchField>
              {includeTime && (
                <>
                  <Choice label="Hour cycle" options={cycles} value={cycle} onChange={setCycle} />
                  <Choice
                    label="Granularity"
                    options={granularities}
                    value={granularity}
                    onChange={setGranularity}
                  />
                </>
              )}
            </>
          )}
        </>
      )}
      {(name === "Select" || name === "Combo Box") && (
        <>
          <Choice
            label="Selection mode"
            options={modes}
            value={mode}
            onChange={(value) => {
              setMode(value)
              setCloseOnSelect(value === "single")
            }}
          />
          {name === "Select" ? (
            <SwitchField isSelected={closeOnSelect} onChange={setCloseOnSelect}>
              <Switch>Close on select</Switch>
            </SwitchField>
          ) : (
            <>
              <Choice
                label="Menu trigger"
                options={triggers}
                value={trigger}
                onChange={setTrigger}
              />
              <SwitchField isSelected={readOnly} onChange={setReadOnly}>
                <Switch>Read only</Switch>
              </SwitchField>
            </>
          )}
          <SwitchField isSelected={invalid} onChange={setInvalid}>
            <Switch>Invalid</Switch>
          </SwitchField>
        </>
      )}
      {name === "Button" && (
        <Choice label="Intent" options={intents} value={intent} onChange={setIntent} />
      )}
      {name === "Button" && <Choice label="Size" options={sizes} value={size} onChange={setSize} />}
      {name === "Dialog" && (
        <Choice label="Size" options={dialogSizes} value={dialogSize} onChange={setDialogSize} />
      )}
      {name === "Sheet" && (
        <Choice label="Position" options={positions} value={position} onChange={setPosition} />
      )}
      {name === "Sheet" ? (
        <SwitchField isSelected={floating} onChange={setFloating}>
          <Switch>Floating</Switch>
        </SwitchField>
      ) : name === "Button" ? (
        <SwitchField isSelected={circle} onChange={setCircle}>
          <Switch>Circle</Switch>
        </SwitchField>
      ) : name === "Dialog" ? (
        <SwitchField isSelected={dismissable} onChange={setDismissable}>
          <Switch>Dismissable</Switch>
        </SwitchField>
      ) : (
        <SwitchField isSelected={required} onChange={setRequired}>
          <Switch>Required</Switch>
        </SwitchField>
      )}
      {!isOverlay && (
        <SwitchField isSelected={disabled} onChange={setDisabled}>
          <Switch>Disabled</Switch>
        </SwitchField>
      )}
    </Frame>
  )
}
