import { renderHook } from "@testing-library/react"
import { useTaskCounter } from "@/app/componenets/hooks/useTaskCounter"

describe("useTaskCounter", () => {
  it("returns correct task count", () => {
    const tasks = [
      { id: 1, title: "Task 1" },
      { id: 2, title: "Task 2" }
    ]

    const { result } = renderHook(() => useTaskCounter(tasks))

    expect(result.current).toBe(2)
  })
})
