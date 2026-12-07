"use client"

import { Button } from "@/components/ui/button"
import {
  PopoverBody,
  Popover,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export function PopoverExample() {
  return (
    <PopoverTrigger>
      <Button isCircle intent="outline">
        Popover
      </Button>
      <Popover aria-labelledby="" aria-label="Project details">
        <PopoverHeader>
          <PopoverTitle>This is the title of the popover.</PopoverTitle>
          <PopoverDescription>This is the description of the popover.</PopoverDescription>
        </PopoverHeader>
        <PopoverBody>This is the body of the popover.</PopoverBody>
        <PopoverFooter>This is the footer of the popover.</PopoverFooter>
      </Popover>
    </PopoverTrigger>
  )
}
