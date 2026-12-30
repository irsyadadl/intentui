"use client"

import { ChevronUpDownIcon } from "@heroicons/react/20/solid"
import { Button } from "react-aria-components/Button"
import {
  type ComboBoxProps as ComboBoxPrimitiveProps,
  type ComboBoxValueProps,
  ComboBoxContext,
  ComboBox as ComboBoxPrimitive,
  ComboBoxValue as ComboBoxValuePrimitive,
} from "react-aria-components/ComboBox"
import { type InputProps } from "react-aria-components/Input"
import { ListBox, type ListBoxProps } from "react-aria-components/ListBox"
import { Popover, type PopoverProps } from "./popover"
import { useSlottedContext } from "react-aria-components/slots"
import { fieldStyles } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cx } from "@/lib/primitive"
import {
  DropdownDescription,
  DropdownItem,
  DropdownLabel,
  DropdownSection,
  DropdownSectionHeader,
} from "./dropdown"

export interface ComboBoxProps<
  T extends object,
  M extends "single" | "multiple" = "single",
> extends Omit<ComboBoxPrimitiveProps<T, M>, "children"> {
  children: React.ReactNode
}

export function ComboBox<T extends object, M extends "single" | "multiple" = "single">({
  className,
  ...props
}: ComboBoxProps<T, M>) {
  return (
    <ComboBoxPrimitive
      data-slot="control"
      className={cx(fieldStyles({ className: "group/combo-box" }), className)}
      {...props}
    />
  )
}

export interface ComboBoxListProps<T extends object>
  extends Omit<ListBoxProps<T>, "layout" | "orientation">, Pick<PopoverProps, "placement"> {
  popover?: Omit<PopoverProps, "children">
}

export function ComboBoxContent<T extends object>({
  children,
  items,
  className,
  popover,
  ...props
}: ComboBoxListProps<T>) {
  return (
    <Popover
      placement={popover?.placement ?? "bottom"}
      className={cx(
        "min-w-(--trigger-width) overflow-hidden *:data-[slot=popover-inner]:overflow-hidden",
        popover?.className
      )}
      {...popover}
    >
      <ListBox
        layout="stack"
        orientation="vertical"
        className={cx(
          "grid max-h-96 w-full grid-cols-[auto_1fr] flex-col gap-y-1 overflow-y-auto p-1 outline-hidden *:[[role='group']+[role=group]]:mt-4 *:[[role='group']+[role=separator]]:mt-1",
          className
        )}
        items={items}
        {...props}
      >
        {children}
      </ListBox>
    </Popover>
  )
}

export function ComboBoxInput(props: InputProps) {
  const context = useSlottedContext(ComboBoxContext)!
  return (
    <span
      data-slot="control"
      className="group/combo-box-input relative isolate block has-[svg:last-child]:[&_input]:pe-10"
    >
      <Input {...props} placeholder={props?.placeholder} />
      <Button className="text-muted-foreground enabled:group-[:hover]/combo-box-input:text-foreground group-[:focus-within]/combo-box-input:text-foreground pressed:text-foreground group-open/combo-box:text-foreground absolute end-0 top-0 grid h-full w-11 cursor-default place-content-center sm:w-9">
        {!context?.inputValue && (
          <ChevronUpDownIcon data-slot="chevron" className="-me-1 size-5 sm:size-4" />
        )}
      </Button>
    </span>
  )
}

export function ComboBoxValue<T extends object>(props: ComboBoxValueProps<T>) {
  return <ComboBoxValuePrimitive data-slot="control" {...props} />
}

export const ComboBoxSection = DropdownSection
export const ComboBoxSectionHeader = DropdownSectionHeader
export const ComboBoxItem = DropdownItem
export const ComboBoxLabel = DropdownLabel
export const ComboBoxDescription = DropdownDescription
