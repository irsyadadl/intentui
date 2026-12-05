"use client"

import {
  TextArea,
  type TextAreaProps as TextAreaPrimitiveProps,
} from "react-aria-components/TextArea"
import { cx } from "@/lib/primitive"

export interface TextAreaProps extends TextAreaPrimitiveProps {
  ref?: React.Ref<HTMLTextAreaElement>
}
export function Textarea({ className, ref, ...props }: TextAreaProps) {
  return (
    <span data-slot="control" className="relative block w-full">
      <TextArea
        {...props}
        ref={ref}
        className={cx(
          "relative block field-sizing-content min-h-16 w-full appearance-none rounded-lg bg-(--control-background,transparent) px-[calc(--spacing(3.5)-1px)] py-[calc(--spacing(2.5)-1px)] sm:px-[calc(--spacing(3)-1px)] sm:py-[calc(--spacing(1.5)-1px)]",
          "text-foreground placeholder:text-muted-foreground text-base/6 sm:text-sm/6",
          "border-input enabled:hover:border-muted-foreground/30 border",
          "focus:border-ring/80 focus:ring-ring/20 focus:enabled:hover:border-ring outline-hidden focus:ring-3",
          "invalid:border-danger-subtle-foreground/80 focus:invalid:border-danger-subtle-foreground/80 focus:invalid:ring-danger-subtle-foreground/20 invalid:enabled:hover:border-danger-subtle-foreground/80 invalid:focus:enabled:hover:border-danger-subtle-foreground/80",
          "disabled:bg-muted forced-colors:in-disabled:text-[GrayText]",
          "in-disabled:bg-muted forced-colors:in-disabled:text-[GrayText]",
          "dark:scheme-dark",
          className
        )}
      />
    </span>
  )
}
