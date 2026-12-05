import {
  SwitchButton,
  type SwitchButtonProps,
  SwitchField as SwitchFieldPrimitive,
  type SwitchFieldProps,
} from "react-aria-components/Switch"
import { twJoin, cn } from "cn"
import { Label } from "@/components/ui/field"
import { cx } from "@/lib/primitive"

export function SwitchField({ className, ...props }: SwitchFieldProps) {
  return (
    <SwitchFieldPrimitive
      {...props}
      data-slot="control"
      className={cx("has-[[slot=description]]:**:data-[slot=control-label]:font-medium", className)}
      style={({ defaultStyle }) => ({
        ...defaultStyle,
        WebkitTapHighlightColor: "transparent",
      })}
    />
  )
}

export function Switch({ children, className, ...props }: SwitchButtonProps) {
  return (
    <SwitchButton
      className={cx(
        "[--switch-background-ring:var(--color-blue-700)]/90 [--switch-background:var(--color-blue-600)] dark:[--switch-background-ring:transparent]",
        "[--switch-ring:var(--color-blue-700)]/90 [--switch-shadow:var(--color-blue-900)]/20 [--switch:white]",
        "group relative grid cursor-default gap-x-6 gap-y-1 ltr:grid-cols-[1fr_auto] rtl:grid-cols-[auto_1fr]",
        "*:data-[slot=control-label]:row-start-1 ltr:*:data-[slot=control-label]:col-start-1 rtl:*:data-[slot=control-label]:col-start-2",
        "*:[[slot=description]]:row-start-2 ltr:*:[[slot=description]]:col-start-1 rtl:*:[[slot=description]]:col-start-2",
        "disabled:opacity-50",
        className
      )}
      {...props}
    >
      {(values) => (
        <>
          <span
            data-slot="indicator"
            className={cn(
              "relative isolate inline-flex h-6 w-10 cursor-default self-start rounded-full p-0.75 sm:mt-0.5 sm:h-5 sm:w-8 ltr:col-start-2 rtl:col-start-1",
              "transition duration-200 ease-in-out",
              "inset-ring inset-ring-input bg-input/30",
              "forced-colors:outline forced-colors:[--switch-background:Highlight]",
              values.isHovered && "inset-ring-muted-foreground/30",
              values.isFocusVisible &&
                "inset-ring-ring/80 selected:inset-ring-(--switch-background)/30 bg-(--switch-background)/20 ring-(--switch-background)/20 ring-2 dark:inset-ring-(--switch-background)/70",
              values.isSelected &&
                "inset-ring-(--switch-shadow) bg-(--switch-background) dark:inset-ring-(--switch-background-ring) dark:bg-(--switch-background)",
              values.isDisabled &&
                "dark:group-disabled:bg-muted-foreground/30 dark:group-disabled:group-selected:inset-ring-muted-foreground/30 dark:group-disabled:group-selected:bg-(--switch-background)"
            )}
          >
            <span
              aria-hidden="true"
              className={twJoin(
                "ring-foreground/5 pointer-events-none relative inline-block size-4.5 translate-x-0 rounded-full border border-transparent bg-white shadow-sm ring transition duration-200 ease-in-out sm:size-3.5",
                values.isSelected &&
                  "group-disabled:ring-secondary-foreground/5 bg-(--switch) shadow-(--switch-shadow) ring-(--switch-ring) group-disabled:shadow-sm ltr:translate-x-4 ltr:sm:translate-x-3 rtl:-translate-x-4 rtl:sm:-translate-x-3"
              )}
            />
          </span>
          {typeof children === "function" ? (
            children(values)
          ) : typeof children === "string" ? (
            <Label elementType="span" data-slot="control-label">
              {children}
            </Label>
          ) : (
            children
          )}
        </>
      )}
    </SwitchButton>
  )
}
