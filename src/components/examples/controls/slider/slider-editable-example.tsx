"use client"

import { Input } from "@/components/ui/input"
import { NumberField } from "@/components/ui/number-field"
import { Slider, SliderFill, SliderThumb, SliderTrack } from "@/components/ui/slider"

export default function SliderEditableExample() {
  return (
    <Slider
      aria-label="Opacity"
      defaultValue={0.5}
      maxValue={1}
      step={0.01}
      formatOptions={{ style: "percent" }}
    >
      <div className="flex items-center gap-x-2">
        <SliderTrack>
          <SliderFill />
          <SliderThumb />
        </SliderTrack>
        <NumberField slot="0" className="max-w-14 shrink-0">
          <Input className="rounded-full tabular-nums" />
        </NumberField>
      </div>
    </Slider>
  )
}
