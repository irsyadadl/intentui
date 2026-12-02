import { CheckIcon } from "@heroicons/react/20/solid"
import {
  ProgressList as ProgressListPrimitive,
  ProgressListItem as ProgressListItemPrimitive,
  ProgressListItemContent as ProgressListItemContentPrimitive,
  type ProgressListItemProps as ProgressListItemPrimitiveProps,
  type ProgressListProps,
} from "react-aria-components/ProgressList"
import { cn, twJoin } from "cn"
import { tv } from "tailwind-variants"
import { cx } from "@/lib/primitive"

export function ProgressList<T>({ className, ...props }: ProgressListProps<T>) {
  return (
    <ProgressListPrimitive
      {...props}
      className={cn("flex max-w-full m-0 p-0 list-none font-sans text-sm", className)}
    />
  )
}

export interface ProgressListItemProps extends Omit<ProgressListItemPrimitiveProps, "children"> {
  children?: React.ReactNode
}

const markerStyles = tv({
  base: "col-start-2 row-start-1 flex items-center justify-center size-6 box-border rounded-full border text-xs",
  variants: {
    isUpcoming: {
      true: "border-border",
      false:
        "border-transparent bg-primary text-foreground forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
    },
  },
})

export function ProgressListItem({ children, className, ...props }: ProgressListItemProps) {
  return (
    <ProgressListItemPrimitive
      {...props}
      className={cx("w-24 flex-1 current:font-semibold", className)}
    >
      {({ isCurrent, isCompleted, stepNumber }) => (
        <ProgressListItemContentPrimitive
          className={twJoin(
            "grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center",
            "before:col-start-1 before:row-start-1 before:border-t forced-colors:before:border-[ButtonBorder] [:first-child>&]:before:hidden",
            "after:col-start-3 after:row-start-1 after:border-t forced-colors:after:border-[ButtonBorder] [:last-child>&]:after:hidden",
            "[:is([data-current],[data-completed])+:is([data-current],[data-completed])>&]:before:border-primary forced-colors:[:is([data-current],[data-completed])+:is([data-current],[data-completed])>&]:before:border-[Highlight]",
            "[:is([data-current],[data-completed]):has(+:is([data-current],[data-completed]))>&]:after:border-primary forced-colors:[:is([data-current],[data-completed]):has(+:is([data-current],[data-completed]))>&]:after:border-[Highlight]"
          )}
        >
          <span className={markerStyles({ isUpcoming: !isCurrent && !isCompleted })} aria-hidden>
            {isCompleted ? <CheckIcon className="size-3.5" /> : stepNumber}
          </span>
          <span className="col-span-full row-start-2 px-1">{children}</span>
        </ProgressListItemContentPrimitive>
      )}
    </ProgressListItemPrimitive>
  )
}
