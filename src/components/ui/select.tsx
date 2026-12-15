import { ChevronUpDownIcon } from "@heroicons/react/20/solid"
import { Button as PrimitiveButton } from "react-aria-components/Button"
import { ListBox, type ListBoxProps } from "react-aria-components/ListBox"
import {
  Select as SelectPrimitive,
  type SelectProps as SelectPrimitiveProps,
  SelectValue,
} from "react-aria-components/Select"
import { cx } from "@/lib/primitive"
import {
  DropdownDescription,
  DropdownItem,
  DropdownLabel,
  DropdownSection,
  DropdownSectionHeader,
  DropdownSeparator,
} from "./dropdown"
import { fieldStyles } from "./field"
import { Popover, type PopoverProps } from "./popover"

export interface SelectProps<
  T,
  M extends "single" | "multiple" = "single",
> extends SelectPrimitiveProps<T, M> {
  items?: Iterable<T, M>
}

export function Select<T, M extends "single" | "multiple" = "single">({
  className,
  ...props
}: SelectProps<T, M>) {
  return (
    <SelectPrimitive
      data-slot="control"
      className={cx(fieldStyles({ className: "group/select" }), className)}
      {...props}
    />
  )
}

export interface SelectListProps<T extends object> extends Omit<
  ListBoxProps<T>,
  "layout" | "orientation"
> {
  items?: Iterable<T>
  popover?: Omit<PopoverProps, "children">
}

export function SelectContent<T extends object>({
  items,
  className,
  popover,
  ...props
}: SelectListProps<T>) {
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
          "grid max-h-[inherit] w-full grid-cols-[auto_1fr] flex-col gap-y-1 overflow-y-auto p-1 outline-hidden *:[[role='group']+[role=group]]:mt-4 *:[[role='group']+[role=separator]]:mt-1",
          className
        )}
        items={items}
        {...props}
      />
    </Popover>
  )
}

export interface SelectTriggerProps extends React.ComponentProps<typeof PrimitiveButton> {
  prefix?: React.ReactNode
  className?: string
}

export function SelectTrigger({ children, className, ...props }: SelectTriggerProps) {
  return (
    <span data-slot="control" className="relative block w-full">
      <PrimitiveButton
        data-slot="select-trigger"
        className={cx(
          "group/select-trigger border-input text-foreground flex w-full min-w-0 cursor-default items-center gap-x-2 rounded-lg border bg-(--control-background,transparent) px-[calc(--spacing(3.5)-1px)] py-[calc(--spacing(2.5)-1px)] text-start outline-hidden sm:px-[calc(--spacing(3)-1px)] sm:py-[calc(--spacing(1.5)-1px)] sm:text-sm/6 sm:*:text-sm/6 dark:shadow-none",
          "focus:border-ring/80 focus:ring-ring/20 focus:enabled:hover:border-ring focus:ring-3",
          "enabled:hover:border-muted-foreground/30",
          "group-open/select:border-ring/80 group-open/select:ring-ring/20 group-open/select:ring-3",
          "group-open/select:invalid:border-danger-subtle-foreground/80 group-open/select:invalid:ring-danger-subtle-foreground/20 group-invalid/select:border-danger-subtle-foreground/80 group-invalid/select:ring-danger-subtle-foreground/20 group-invalid/select:enabled:hover:border-danger-subtle-foreground group-focus/select:group-invalid/select:border-danger-subtle-foreground/80 group-focus/select:group-invalid/select:ring-danger-subtle-foreground/20 group-focus/select:group-invalid/select:enabled:hover:border-danger-subtle-foreground group-open/select:invalid:ring-3",
          "pressed:*:[svg]:text-(--btn-icon-active) forced-colors:[--btn-icon:ButtonText] forced-colors:hover:[--btn-icon:ButtonText] *:[svg]:size-5 *:[svg]:shrink-0 *:[svg]:self-center *:[svg]:text-(--btn-icon) focus-visible:*:[svg]:text-(--btn-icon-active)/80 enabled:hover:*:[svg]:text-(--btn-icon-active)/90 sm:*:[svg]:size-4",
          "*:data-[slot=loader]:size-5 *:data-[slot=loader]:shrink-0 *:data-[slot=loader]:self-center *:data-[slot=loader]:text-(--btn-icon) sm:*:data-[slot=loader]:size-4",
          "forced-colors:group-invalid/select:border-[Mark] forced-colors:group-focus/select:border-[Highlight] forced-colors:group-focus/select:group-invalid/select:border-[Mark]",
          "group-disabled/select:bg-muted group-disabled/select:opacity-50 forced-colors:group-disabled/select:border-[GrayText] forced-colors:group-disabled/select:text-[GrayText]",
          "in-disabled:bg-muted in-disabled:opacity-50 forced-colors:in-disabled:border-[GrayText] forced-colors:in-disabled:text-[GrayText]",
          "dark:scheme-dark",
          className
        )}
      >
        {(values) => (
          <>
            {props.prefix && <span className="text-muted-foreground">{props.prefix}</span>}
            {typeof children === "function" ? children(values) : children}

            {!children && (
              <>
                <SelectValue
                  data-slot="select-value"
                  className="data-placeholder:text-muted-foreground truncate text-start *:mt-0 has-data-[slot=avatar]:grid has-data-[slot=avatar]:grid-cols-[1fr_auto] has-data-[slot=avatar]:items-center has-data-[slot=avatar]:gap-x-2 has-[svg]:grid has-[svg]:grid-cols-[1fr_auto] has-[svg]:items-center has-[svg]:gap-x-2 *:data-[slot=avatar]:[--avatar-size:--spacing(5)] sm:text-sm/6 sm:*:data-[slot=avatar]:[--avatar-size:--spacing(4.5)] **:[[slot=description]]:hidden *:[svg]:size-5 sm:*:[svg]:size-4"
                />
                <ChevronUpDownIcon
                  data-slot="chevron"
                  className="text-muted-foreground ms-auto -me-1 size-5 shrink-0 sm:size-4"
                />
              </>
            )}
          </>
        )}
      </PrimitiveButton>
    </span>
  )
}

export const SelectSection = DropdownSection
export const SelectSectionHeader = DropdownSectionHeader
export const SelectSeparator = DropdownSeparator
export const SelectLabel = DropdownLabel
export const SelectDescription = DropdownDescription
export const SelectItem = DropdownItem
