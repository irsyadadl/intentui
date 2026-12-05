"use client"

import { useSlottedContext } from "react-aria-components/slots"
import { type TabPanelProps, TabsContext, type TabsProps } from "react-aria-components/Tabs"
import { Button } from "@/components/ui/button"
import { Tab, TabList, type TabListProps, TabPanel, TabPanels, Tabs } from "@/components/ui/tabs"
import { useClipboard } from "@/hooks/use-clipboard"
import { cx } from "@/lib/primitive"

export function Snippet({ className, ...props }: TabsProps) {
  return (
    <Tabs
      className={cx(
        "not-typeset group w-full gap-0 overflow-hidden rounded-lg border border-border dark:border-muted-foreground/15 bg-background dark:bg-muted",
        className
      )}
      {...props}
    />
  )
}

export function SnippetTabsList<T extends object>({ className, ...props }: TabListProps<T>) {
  const { orientation } = useSlottedContext(TabsContext)!
  return (
    <TabList
      className={cx(
        "border-border dark:border-muted-foreground/15 bg-background dark:bg-muted",
        orientation === "horizontal" &&
          "flex-row gap-x-(--tab-list-gutter) rounded-(--tab-list-rounded) border-b px-4 py-(--tab-list-gutter)",
        className
      )}
      {...props}
    />
  )
}

export function SnippetTab({ className, ...props }: React.ComponentProps<typeof Tab>) {
  return <Tab className={cx("gap-1.5", className)} {...props} />
}

export const SnippetTabPanels = TabPanels

export function SnippetTabPanel({
  className,
  children,
  onCopy,
  ...props
}: TabPanelProps & { onCopy?: (text: string) => void }) {
  const { copy, copied } = useClipboard()
  return (
    <TabPanel className={cx("mt-0 bg-background text-sm px-4 dark:bg-muted", className)} {...props}>
      {(values) => (
        <>
          {typeof children === "function" ? (
            <pre className="overflow-x-auto py-3 scroll-fade-x whitespace-nowrap scrollbar-thin">
              {children(values)}
            </pre>
          ) : (
            <div className="flex items-center justify-between">
              <pre className="min-w-0 flex-1 py-3 scroll-fade-x overflow-x-auto whitespace-nowrap scrollbar-thin">
                {children}
              </pre>
              <Button
                className="-me-2"
                size="sq-sm"
                intent="plain"
                onPress={async () => {
                  const text = children as string
                  if (await copy(text)) onCopy?.(text)
                }}
              >
                {copied ? (
                  <>
                    <svg
                      data-slot="icon"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 12.75 6 6 9-13.5"
                      />
                    </svg>
                    <span className="sr-only">Copied</span>
                  </>
                ) : (
                  <>
                    <svg
                      data-slot="icon"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.25 5.25H7.25C6.14543 5.25 5.25 6.14543 5.25 7.25V14.25C5.25 15.3546 6.14543 16.25 7.25 16.25H14.25C15.3546 16.25 16.25 15.3546 16.25 14.25V7.25C16.25 6.14543 15.3546 5.25 14.25 5.25Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2.80103 11.998L1.77203 5.07397C1.61003 3.98097 2.36403 2.96397 3.45603 2.80197L10.38 1.77297C11.313 1.63397 12.19 2.16297 12.528 3.00097"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="sr-only">Copy to clipboard</span>
                  </>
                )}
              </Button>
            </div>
          )}
        </>
      )}
    </TabPanel>
  )
}
