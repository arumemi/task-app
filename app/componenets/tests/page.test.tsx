import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import Page from "@/app/page"
import { addTask, clearTasks, deleteTask, getTasks } from "@/app/componenets/lib/tasks"

jest.mock("@/app/componenets/lib/tasks", () => ({
  getTasks: jest.fn(),
  addTask: jest.fn(),
  clearTasks: jest.fn(),
  deleteTask: jest.fn()
}))

const mockedGetTasks = getTasks as jest.MockedFunction<typeof getTasks>
const mockedAddTask = addTask as jest.MockedFunction<typeof addTask>
const mockedClearTasks = clearTasks as jest.MockedFunction<typeof clearTasks>
const mockedDeleteTask = deleteTask as jest.MockedFunction<typeof deleteTask>

describe("Page", () => {
  beforeEach(() => {
    mockedGetTasks.mockReset()
    mockedAddTask.mockReset()
    mockedClearTasks.mockReset()
    mockedDeleteTask.mockReset()
  })

  it("renders tasks from the simulated API and shows count", async () => {
    mockedGetTasks.mockResolvedValue([
      { id: 1, title: "Lave todos os pratos" },
      { id: 2, title: "Visite o orfanato" }
    ])

    render(<Page />)

    expect(await screen.findByText("Lave todos os pratos")).toBeInTheDocument()
    expect(screen.getByText("Visite o orfanato")).toBeInTheDocument()
    expect(screen.getByText("2")).toBeInTheDocument()
  })

  it("adds a new task from the form and updates count", async () => {
    const user = userEvent.setup()

    mockedGetTasks.mockResolvedValue([])
    mockedAddTask.mockReturnValue({ id: 1, title: "Nova Tarefa" })

    render(<Page />)

    await waitFor(() => expect(mockedGetTasks).toHaveBeenCalled())

    await user.type(screen.getByPlaceholderText("Nova tarefa"), "Nova Tarefa")
    await user.click(screen.getByText("ADICIONAR TAREFA"))

    expect(screen.getByText("Nova Tarefa")).toBeInTheDocument()
    expect(screen.getByText("1")).toBeInTheDocument()
  })

  it("removes a task when clicking delete", async () => {
    const user = userEvent.setup()

    mockedGetTasks.mockResolvedValue([
      { id: 1, title: "Lave todos os pratos" },
      { id: 2, title: "Visite o orfanato" }
    ])

    render(<Page />)

    expect(await screen.findByText("Lave todos os pratos")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Excluir Lave todos os pratos" }))

    expect(screen.queryByText("Lave todos os pratos")).not.toBeInTheDocument()
    expect(screen.getByText("Visite o orfanato")).toBeInTheDocument()
  })
})
