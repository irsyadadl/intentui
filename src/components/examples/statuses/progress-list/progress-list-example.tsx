import { ProgressList, ProgressListItem } from "@/components/ui/progress-list"

export default function ProgressListExample() {
  return (
    <ProgressList aria-label="Insurance Claim" selectedKey="details">
      <ProgressListItem id="policy">Policy</ProgressListItem>
      <ProgressListItem id="incident">Incident</ProgressListItem>
      <ProgressListItem id="details">Details</ProgressListItem>
      <ProgressListItem id="documents">Documents</ProgressListItem>
      <ProgressListItem id="submit">Submit</ProgressListItem>
    </ProgressList>
  )
}
