import { useMemo } from "react"
import { Task } from "@/app/componenets/lib/tasks"

export function useTaskCounter(tasks: Task[]) {
  return useMemo(() => tasks.length, [tasks])
}
