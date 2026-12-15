import { CodeHighlighter } from "@/components/docs/code-highlighter"
import { CopyButton } from "@/components/docs/copy-button"
import { Fieldset } from "@/components/ui/field"
import { NativeSelectContent } from "@/components/ui/native-select"
export function Frame({
  wide,
  preview,
  code,
  children,
}: {
  wide?: boolean
  preview: React.ReactNode
  code: string
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_24rem]">
      <div className="flex min-w-0 min-h-52 sm:dark:bg-muted/50 items-center justify-center overflow-x-auto p-6 md:min-h-72">
        {wide ? preview : <div className="w-full max-w-xs">{preview}</div>}
      </div>
      <div className="flex flex-col justify-center border-page border-t px-4 py-6 sm:px-6 md:col-start-2 md:row-start-1 md:row-span-2 md:justify-start md:border-t-0 md:border-l">
        <Fieldset className="min-w-0">{children}</Fieldset>
      </div>
      <div className="scrollbar-thin flex max-h-56 min-w-0 items-start gap-3 overflow-y-auto border-page border-t bg-muted/30 p-4 sm:px-6">
        <CodeHighlighter
          plain
          max96={false}
          code={code}
          className="min-w-0 flex-1 py-1 text-sm/6 [--color-shiki-bg:transparent] [&_pre_code]:text-sm/6"
        />
        <CopyButton
          key={code}
          text={code}
          aria-label="Copy JSX"
          className="sticky top-0 grid w-8 shrink-0 place-items-center"
        />
      </div>
    </div>
  )
}

export function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <label data-slot="control" className="grid gap-2 font-medium">
      {label}
      <NativeSelectContent value={value} onChange={(event) => onChange(event.target.value as T)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </NativeSelectContent>
    </label>
  )
}
