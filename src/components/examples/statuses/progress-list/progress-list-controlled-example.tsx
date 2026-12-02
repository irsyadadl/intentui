import { ProgressList, ProgressListItem } from "@/components/ui/progress-list"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const steps = [
  { id: "account", label: "Account Details" },
  { id: "profile", label: "Profile Setup" },
  { id: "preferences", label: "Preferences" },
  { id: "confirmation", label: "Confirmation" },
]

export default function ProgressListControlledExample() {
  const [index, setIndex] = useState(1)

  return (
    <div className="flex flex-col min-w-full gap-y-6">
      <ProgressList aria-label="Job Application" items={steps} selectedKey={steps[index].id}>
        {(step) => <ProgressListItem>{step.label}</ProgressListItem>}
      </ProgressList>
      <div className="flex justify-center gap-x-2">
        <Button isCircle intent="secondary" onPress={() => setIndex(Math.max(0, index - 1))}>
          Back
        </Button>
        <Button
          isCircle
          intent="secondary"
          onPress={() => setIndex(Math.min(steps.length - 1, index + 1))}
        >
          Next
        </Button>
      </div>
    </div>
  )
}
