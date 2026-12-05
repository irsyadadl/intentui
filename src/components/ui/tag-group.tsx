"use client"

import { XCircleIcon } from "@heroicons/react/16/solid"
import { Button as PrimitiveButton } from "react-aria-components/Button"
import {
  type TagGroupProps,
  type TagListProps,
  type TagProps,
  Tag as PrimitiveTag,
  TagGroup as PrimitiveTagGroup,
  TagList as PrimitiveTagList,
} from "react-aria-components/TagGroup"
import { cn } from "cn"
import { cx } from "@/lib/primitive"

export function TagGroup({ className, ...props }: TagGroupProps) {
  return (
    <PrimitiveTagGroup
      data-slot="control"
      className={cn("flex flex-col gap-y-1 *:data-[slot=label]:font-medium", className)}
      {...props}
    />
  )
}

export function TagList<T extends object>({ className, ...props }: TagListProps<T>) {
  return <PrimitiveTagList className={cx("flex flex-wrap gap-1", className)} {...props} />
}

export function Tag({ children, className, ...props }: TagProps) {
  const textValue = typeof children === "string" ? children : undefined

  return (
    <PrimitiveTag
      textValue={textValue}
      className={cx(
        "inset-ring-input dark:bg-input/30 inset-ring outline-hidden",
        "inline-flex items-center gap-x-1.5 py-0.5 text-xs/5 font-medium forced-colors:outline",
        "*:[svg]:size-3 *:[svg]:shrink-0",
        "cursor-default rounded-full px-2",
        "selected:inset-ring-ring/70 selected:bg-primary-subtle selected:text-primary-subtle-foreground",
        "disabled:opacity-50 disabled:forced-colors:text-[GrayText]",
        props.href && "hover:inset-ring-muted-foreground cursor-pointer",
        className
      )}
      {...props}
    >
      {({ allowsRemoving }) => (
        <>
          {children}
          {allowsRemoving && (
            <PrimitiveButton slot="remove" className="">
              <XCircleIcon className="-me-1 size-4" />
            </PrimitiveButton>
          )}
        </>
      )}
    </PrimitiveTag>
  )
}
