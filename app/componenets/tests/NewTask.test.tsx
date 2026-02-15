import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import NewTask from "@/app/componenets/NewTask/NewTask"

describe("NewTask Component", () => {
  it("renders input and button", () => {
    render(<NewTask onAdd={jest.fn()} />)

    expect(screen.getByPlaceholderText("Nova tarefa")).toBeInTheDocument()
    expect(screen.getByText("ADICIONAR TAREFA")).toBeInTheDocument()
  })

  it("does not submit empty input", async () => {
    const user = userEvent.setup()
    const onAdd = jest.fn()
    render(<NewTask onAdd={onAdd} />)

    const button = screen.getByText("ADICIONAR TAREFA")
    await user.click(button)

    expect(onAdd).not.toHaveBeenCalled()
    expect(screen.getByPlaceholderText("Nova tarefa")).toHaveValue("")
  })

  it("clears input after valid submission", async () => {
    const user = userEvent.setup()
    const onAdd = jest.fn()
    render(<NewTask onAdd={onAdd} />)

    const input = screen.getByPlaceholderText("Nova tarefa")

    await user.type(input, "Nova Tarefa")
    await user.click(screen.getByText("ADICIONAR TAREFA"))

    expect(onAdd).toHaveBeenCalledWith("Nova Tarefa")
    expect(input).toHaveValue("")
  })
})
