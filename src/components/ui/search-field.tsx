"use client"

import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/20/solid"
import { Button as PrimitiveButton } from "react-aria-components/Button"
import { type InputProps } from "react-aria-components/Input"
import {
  SearchField as SearchFieldPrimitive,
  type SearchFieldProps,
} from "react-aria-components/SearchField"
import { fieldStyles } from "@/components/ui/field"
import { cx } from "@/lib/primitive"
import { Input, InputGroup } from "./input"

export function SearchField({ className, ...props }: SearchFieldProps) {
  return (
    <SearchFieldPrimitive
      data-slot="control"
      aria-label={props["aria-label"] ?? "Search"}
      className={cx(fieldStyles({ className: "group/search-field" }), className)}
      {...props}
    />
  )
}

export function SearchInput(props: InputProps) {
  return (
    <InputGroup className="[--input-gutter-end:--spacing(8)]">
      <MagnifyingGlassIcon className="in-disabled:opacity-50" />
      <Input {...props} />
      <PrimitiveButton className="touch-target pressed:text-foreground text-muted-foreground hover:text-foreground grid place-content-center px-3 py-2 group-empty/search-field:invisible sm:px-2.5 sm:py-1.5 sm:text-sm/5">
        <XMarkIcon className="size-5 sm:size-4" />
      </PrimitiveButton>
    </InputGroup>
  )
}
