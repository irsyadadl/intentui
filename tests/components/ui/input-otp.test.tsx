import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"

it("displays entered digits in their slots and reports completion", async () => {
  const user = userEvent.setup()
  const onComplete = vi.fn()
  render(
    <InputOTP aria-label="Verification code" maxLength={4} onComplete={onComplete}>
      <InputOTPGroup>
        {[0, 1, 2, 3].map((index) => (
          <InputOTPSlot key={index} index={index} data-testid={`digit-${index}`} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )

  await user.type(screen.getByRole("textbox", { name: "Verification code" }), "1234")

  expect(onComplete).toHaveBeenCalledWith("1234")
  expect(screen.getByTestId("digit-0")).toHaveTextContent("1")
  expect(screen.getByTestId("digit-3")).toHaveTextContent("4")
})
