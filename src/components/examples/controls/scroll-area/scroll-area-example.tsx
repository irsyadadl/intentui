import { ScrollArea } from "@/components/ui/scroll-area"

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="max-h-60 w-full">
      <div className="flex max-w-xl flex-col gap-y-3">
        {Array.from({ length: 120 }).map((_, i) => {
          const width = `${40 + ((i * 37) % 61)}%`
          return (
            <i
              key={i}
              aria-hidden
              className="h-2 rounded-[2.5px] bg-foreground/20"
              style={{ width }}
            />
          )
        })}
      </div>
    </ScrollArea>
  )
}
