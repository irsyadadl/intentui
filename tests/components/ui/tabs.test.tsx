import { expect, it } from "vitest"
import { screen } from "@testing-library/react"
import { render } from "@/test/render"
import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/tabs"
import { User } from "@react-aria/test-utils"

const ariaUser = new User({ interactionType: "mouse" })

it("shows the panel belonging to the selected tab", async () => {
  render(
    <Tabs>
      <TabList aria-label="Settings">
        <Tab id="profile">Profile</Tab>
        <Tab id="security">Security</Tab>
      </TabList>
      <TabPanel id="profile">Your profile</TabPanel>
      <TabPanel id="security">Your security</TabPanel>
    </Tabs>
  )
  const tester = ariaUser.createTester("Tabs", { root: screen.getByRole("tablist") })

  await tester.triggerTab({ tab: "Security" })

  expect(screen.getByRole("tabpanel")).toHaveTextContent("Your security")
  expect(tester.getSelectedTab()).toHaveAccessibleName("Security")
})
