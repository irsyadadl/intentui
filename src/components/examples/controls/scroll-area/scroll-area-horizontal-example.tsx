import { ScrollArea } from "@/components/ui/scroll-area"

export default function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea className="scroll-fade-x w-full min-w-0 overflow-x-auto overflow-y-hidden">
      <div className="flex h-56 min-w-max items-end gap-x-2 px-2">
        {Array.from({ length: 120 }).map((_, i) => {
          const height = `${30 + ((i * 41) % 71)}%`
          return (
            <i
              key={i}
              aria-hidden
              className="w-2 shrink-0 rounded-[2.5px] bg-accent-foreground/20"
              style={{ height }}
            />
          )
        })}
      </div>
    </ScrollArea>
  )
}
