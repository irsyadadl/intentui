import { parseColor } from "@react-stately/color"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ColorArea } from "@/components/ui/color-area"
import { ColorField } from "@/components/ui/color-field"
import { ColorPicker } from "@/components/ui/color-picker"
import { ColorSlider, ColorSliderTrack } from "@/components/ui/color-slider"
import { ColorSwatch } from "@/components/ui/color-swatch"
import { ColorThumb } from "@/components/ui/color-thumb"
import { Input } from "@/components/ui/input"
import { Menu, MenuTrigger, MenuItem, MenuLabel } from "@/components/ui/menu"
import { Popover, PopoverBody, PopoverTrigger } from "@/components/ui/popover"
import { Slider, SliderTrack, SliderOutput, SliderFill, SliderThumb } from "@/components/ui/slider"
import { Switch, SwitchField } from "@/components/ui/switch"
import { Frame, Choice } from "./playground-frame"

export const extraComponents = ["Menu", "Slider", "Color Picker"] as const

type Extra = (typeof extraComponents)[number]

export function isExtra(name: string): name is Extra {
  return extraComponents.some((item) => item === name)
}

const placements = ["top", "bottom", "left", "right", "bottom start", "bottom end"] as const
const modes = ["none", "single", "multiple"] as const
const orientations = ["horizontal", "vertical"] as const
const formats = ["hex", "rgb", "hsl"] as const
const tasks = ["Design", "Research", "Engineering", "Marketing", "Support", "Operations"]

interface ToggleProps {
  label: string
  value: boolean
  onChange: (value: boolean) => void
}

function Toggle({ label, value, onChange }: ToggleProps) {
  return (
      <SwitchField isSelected={value} onChange={onChange}>
        <Switch>{label}</Switch>
      </SwitchField>
  )
}

export function ExtraExample({ name }: { name: Extra }) {
  switch (name) {
    case "Menu":
      return <MenuExample />
    case "Slider":
      return <SliderExample />
    case "Color Picker":
      return <ColorExample />
  }
}

function MenuExample() {
  const [placement, setPlacement] = useState<(typeof placements)[number]>("bottom")
  const [mode, setMode] = useState<(typeof modes)[number]>("single")
  const [disabled, setDisabled] = useState(false)

  const preview = (
      <MenuTrigger>
        <Button intent="outline">Filter by team</Button>
        <Menu key={mode} placement={placement} selectionMode={mode} aria-label="Teams">
          {tasks.map((team) => (
              <MenuItem key={team} id={team} isDisabled={disabled && team === "Support"}>
                <MenuLabel>{team}</MenuLabel>
              </MenuItem>
          ))}
        </Menu>
      </MenuTrigger>
  )

  const code = `<MenuTrigger>
  <Button intent="outline">Filter by team</Button>
  <Menu aria-label="Teams" placement="${placement}" selectionMode="${mode}">
${tasks.map((team) => `    <MenuItem id="${team}"${disabled && team === "Support" ? " isDisabled" : ""}>
      <MenuLabel>${team}</MenuLabel>
    </MenuItem>`).join("\n")}
  </Menu>
</MenuTrigger>`

  return (
      <Frame wide preview={preview} code={code}>
        <Choice label="Placement" options={placements} value={placement} onChange={setPlacement} />
        <Choice label="Selection mode" options={modes} value={mode} onChange={setMode} />
        <Toggle label="Disable Support" value={disabled} onChange={setDisabled} />
      </Frame>
  )
}

function SliderExample() {
  const [orientation, setOrientation] = useState<(typeof orientations)[number]>("horizontal")
  const [step, setStep] = useState("5")
  const [range, setRange] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const style = orientation === "vertical" ? "h-48" : "w-full max-w-xs"

  const preview = (
      <div className={style}>
        <Slider
            key={String(range) + step}
            aria-label="Volume"
            orientation={orientation}
            defaultValue={range ? [20, 80] : 40}
            step={Number(step)}
            isDisabled={disabled}
        >
          <SliderOutput className="whitespace-nowrap" />
          <SliderTrack>
            <SliderFill />
            <SliderThumb index={0} />
            {range && <SliderThumb index={1} />}
          </SliderTrack>
        </Slider>
      </div>
  )

  const code = `<div className="${style}">
  <Slider aria-label="Volume" orientation="${orientation}" defaultValue={${range ? "[20, 80]" : "40"}} step={${step}}${disabled ? " isDisabled" : ""}>
    <SliderOutput className="whitespace-nowrap" />
    <SliderTrack>
      <SliderFill />
      <SliderThumb index={0} />${range ? "\n      <SliderThumb index={1} />" : ""}
    </SliderTrack>
  </Slider>
</div>`

  return (
      <Frame wide preview={preview} code={code}>
        <Choice
            label="Orientation"
            options={orientations}
            value={orientation}
            onChange={setOrientation}
        />
        <Choice label="Step" options={["1", "5", "10", "20"]} value={step} onChange={setStep} />
        <Toggle label="Range" value={range} onChange={setRange} />
        <Toggle label="Disabled" value={disabled} onChange={setDisabled} />
      </Frame>
  )
}

function ColorExample() {
  const [format, setFormat] = useState<(typeof formats)[number]>("hex")
  const [alpha, setAlpha] = useState(false)
  const [color, setColor] = useState(() => parseColor("#0d6efd"))

  const output = alpha ? ({ hex: "hexa", rgb: "rgba", hsl: "hsla" } as const)[format] : format

  const preview = (
      <ColorPicker value={color} onChange={setColor}>
        <PopoverTrigger>
          <Button intent="plain" data-slot="control">
            <ColorSwatch />
            Select color
          </Button>
          <Popover aria-label="Choose color" className="[--gutter:--spacing(1)]">
            <PopoverBody>
              <div className="space-y-(--gutter)">
                <ColorArea
                    colorSpace="rgb"
                    xChannel="red"
                    yChannel="green"
                    xName="red"
                    yName="green"
                />
                <ColorSlider colorSpace="hsb" channel="hue">
                  <ColorSliderTrack>
                    <ColorThumb />
                  </ColorSliderTrack>
                </ColorSlider>
                {alpha && (
                    <ColorSlider colorSpace="hsb" channel="alpha">
                      <ColorSliderTrack>
                        <ColorThumb />
                      </ColorSliderTrack>
                    </ColorSlider>
                )}
                <ColorField aria-label="Color">
                  <Input />
                </ColorField>
                {output !== "hex" && (
                    <output className="block text-center font-mono text-xs">
                      {color.toString(output)}
                    </output>
                )}
              </div>
            </PopoverBody>
          </Popover>
        </PopoverTrigger>
      </ColorPicker>
  )

  const code = `"use client"

import { parseColor } from "@react-stately/color"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ColorArea } from "@/components/ui/color-area"
import { ColorField } from "@/components/ui/color-field"
import { ColorPicker } from "@/components/ui/color-picker"
import { ColorSlider, ColorSliderTrack } from "@/components/ui/color-slider"
import { ColorSwatch } from "@/components/ui/color-swatch"
import { ColorThumb } from "@/components/ui/color-thumb"
import { Input } from "@/components/ui/input"
import { Popover, PopoverBody, PopoverTrigger } from "@/components/ui/popover"

export default function ColorPickerDemo() {
  const [color, setColor] = useState(() => parseColor("#0d6efd"))

  return (
    <ColorPicker value={color} onChange={setColor}>
      <PopoverTrigger>
        <Button intent="plain" data-slot="control">
          <ColorSwatch />
          Select color
        </Button>
        <Popover aria-label="Choose color" className="[--gutter:--spacing(1)]">
          <PopoverBody>
            <div className="space-y-(--gutter)">
              <ColorArea
                colorSpace="rgb"
                xChannel="red"
                yChannel="green"
                xName="red"
                yName="green"
              />
              <ColorSlider colorSpace="hsb" channel="hue">
                <ColorSliderTrack>
                  <ColorThumb />
                </ColorSliderTrack>
              </ColorSlider>
${
      alpha
          ? `              <ColorSlider colorSpace="hsb" channel="alpha">
                <ColorSliderTrack>
                  <ColorThumb />
                </ColorSliderTrack>
              </ColorSlider>\n`
          : ""
  }              <ColorField aria-label="Color">
                <Input />
              </ColorField>${output !== "hex" ? `\n              <output className="block text-center font-mono text-xs">{color.toString("${output}")}</output>` : ""}
            </div>
          </PopoverBody>
        </Popover>
      </PopoverTrigger>
    </ColorPicker>
  )
}`

  return (
      <Frame wide preview={preview} code={code}>
        <Choice label="Color format" options={formats} value={format} onChange={setFormat} />
        <Toggle label="Alpha channel" value={alpha} onChange={setAlpha} />
      </Frame>
  )
}