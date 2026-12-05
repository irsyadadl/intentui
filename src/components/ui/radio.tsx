"use client"

import { composeRenderProps } from "react-aria-components/composeRenderProps"
import {
  RadioButton,
  type RadioButtonProps,
  RadioField as RadioFieldPrimitive,
  type RadioFieldProps,
  RadioGroup as RadioGroupPrimitive,
  type RadioGroupProps,
} from "react-aria-components/RadioGroup"
import { cn } from "cn"
import { cx } from "@/lib/primitive"
import { Label } from "@/components/ui/field"

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      {...props}
      data-slot="control"
      className={cx(
        "space-y-3 has-[[slot=description]]:not-has-[[slot=errorMessage]]:space-y-6 *:data-[slot=label]:font-medium",
        className
      )}
    />
  )
}

export function RadioField({ className, ...props }: RadioFieldProps) {
  return (
    <RadioFieldPrimitive
      {...props}
      className={cx(
        "grid grid-cols-[1.125rem_1fr] gap-x-3 gap-y-1 sm:grid-cols-[1rem_1fr]",
        "*:data-[slot=control]:col-start-1 *:data-[slot=control]:row-start-1 *:data-[slot=control]:mt-0.75 sm:*:data-[slot=control]:mt-1",
        "**:data-[slot=control-label]:col-start-2 **:data-[slot=control-label]:row-start-1",
        "*:[[slot=description]]:col-start-2 *:[[slot=description]]:row-start-2",
        "has-[[slot=description]]:**:data-[slot=control-label]:font-medium",
        className
      )}
      data-slot="control"
    />
  )
}

export function Radio({ className, children, ...props }: RadioButtonProps) {
  return (
    <RadioButton
      data-slot="control"
      className={cx("group col-span-full inline-flex gap-x-3 focus:outline-hidden", className)}
      {...props}
    >
      {composeRenderProps(children, (children, { isSelected, isInvalid }) => {
        return (
          <>
            <span
              data-slot="indicator"
              className={cn([
                "relative col-start-1 row-start-1 mt-0.75 sm:mt-1 inset-ring inset-ring-input isolate flex size-4.5 shrink-0 items-center justify-center rounded-full bg-(--control-background,transparent) text-background transition before:absolute before:inset-auto before:size-2 before:shrink-0 before:rounded-full before:content-[''] hover:before:bg-muted-foreground/20 sm:size-4 sm:before:size-1.7",
                "in-disabled:bg-muted",
                "group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background",
                isSelected && [
                  "inset-ring-(--radio-ring,var(--color-ring)) bg-(--radio-background,var(--color-primary)) text-(--radio-foreground,var(--color-primary-foreground)) before:bg-background hover:before:bg-muted/90",
                  "group-invalid:inset-ring-danger-subtle-foreground/80 group-invalid:bg-danger group-invalid:text-danger-foreground",
                ],
                isInvalid &&
                  "inset-ring-danger-subtle-foreground/80 bg-danger-subtle/5 text-danger-foreground ring-danger-subtle-foreground/20",
              ])}
            />
            <Label data-slot="control-label" elementType="span">
              {children}
            </Label>
          </>
        )
      })}
    </RadioButton>
  )
}
