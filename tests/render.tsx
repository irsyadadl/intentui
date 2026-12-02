import { render as renderPrimitive, type RenderOptions } from "@testing-library/react"
import type { ReactElement, ReactNode } from "react"
import { I18nProvider } from "react-aria-components/I18nProvider"

function Providers({ children }: { children: ReactNode }) {
  return <I18nProvider locale="en-US">{children}</I18nProvider>
}

export function render(ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) {
  return renderPrimitive(ui, { wrapper: Providers, ...options })
}
