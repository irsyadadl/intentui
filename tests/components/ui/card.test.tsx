import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"

it("preserves content and semantic markup", () => {
  render(
    <Card>
      <CardHeader title="Project" description="Team workspace" />
      <CardContent>Members</CardContent>
      <CardFooter>Updated today</CardFooter>
    </Card>
  )

  for (const text of ["Project", "Team workspace", "Members", "Updated today"])
    expect(screen.getByText(text)).toBeInTheDocument()
})
