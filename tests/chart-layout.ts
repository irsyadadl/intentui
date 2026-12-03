import { beforeEach, vi } from "vitest"

export function useChartLayout() {
  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(function (
      this: HTMLElement
    ) {
      return this.classList.contains("recharts-responsive-container") ? 800 : 100
    })
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockImplementation(function (
      this: HTMLElement
    ) {
      return this.classList.contains("recharts-responsive-container") ? 400 : 20
    })
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLElement
    ) {
      const isContainer = this.classList.contains("recharts-responsive-container")
      const width = isContainer ? 800 : 100
      const height = isContainer ? 400 : 20
      return {
        x: 0,
        y: 0,
        top: 0,
        left: 0,
        right: width,
        bottom: height,
        width,
        height,
        toJSON: () => ({}),
      }
    })
  })
}
