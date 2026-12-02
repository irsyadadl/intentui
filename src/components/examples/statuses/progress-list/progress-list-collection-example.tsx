import { ProgressList, ProgressListItem } from "@/components/ui/progress-list"

const steps = [
  { id: "details", label: "Details" },
  { id: "customize", label: "Customize" },
  { id: "payment", label: "Payment" },
  { id: "complete", label: "Complete" },
]

export default function ProgressListCollectionExample() {
  return (
    <ProgressList aria-label="Checkout" items={steps} selectedKey="customize">
      {(step) => <ProgressListItem>{step.label}</ProgressListItem>}
    </ProgressList>
  )
}
