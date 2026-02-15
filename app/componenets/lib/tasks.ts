export type Task = {
  id: number
  title: string
}

const TASKS_STORAGE_KEY = "task-app:tasks"

const defaultTasks: Task[] = [
  { id: 1, title: "Lave todos os pratos" },
  { id: 2, title: "Visite o orfanato" }
]

let tasks: Task[] = [...defaultTasks]

function readFromStorage(): Task[] | null {
  if (typeof window === "undefined") return null

  try {
    const stored = window.localStorage.getItem(TASKS_STORAGE_KEY)
    if (!stored) return null

    const parsed = JSON.parse(stored) as Task[]
    if (!Array.isArray(parsed)) return null

    return parsed
  } catch {
    return null
  }
}

function writeToStorage(nextTasks: Task[]) {
  if (typeof window === "undefined") return

  try {
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(nextTasks))
  } catch {
    // ignore storage errors
  }
}

function syncTasksFromStorage() {
  const stored = readFromStorage()
  if (stored) {
    tasks = stored
  } else if (typeof window !== "undefined") {
    writeToStorage(tasks)
  }
}

export async function getTasks(): Promise<Task[]> {
  syncTasksFromStorage()
  return Promise.resolve([...tasks])
}

export function addTask(title: string): Task {
  syncTasksFromStorage()

  const newTask: Task = {
    id: tasks.length + 1,
    title
  }

  const nextTasks = [...tasks, newTask]
  tasks = nextTasks
  writeToStorage(nextTasks)

  return newTask
}

export function clearTasks() {
  tasks = []
  writeToStorage(tasks)
}

export function deleteTask(taskId: number): Task[] {
  syncTasksFromStorage()

  const nextTasks = tasks.filter((task) => task.id !== taskId)
  tasks = nextTasks
  writeToStorage(nextTasks)

  return nextTasks
}
