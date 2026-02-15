"use client"

import { useState } from "react"

type NewTaskProps = {
  onAdd: (title: string) => void
}

export default function NewTask({ onAdd }: NewTaskProps) {
  const [title, setTitle] = useState("")
  const [error, setError] = useState("")
  const inputId = "task-title"
  const errorId = "task-title-error"

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError("Por favor, insira um título para a tarefa.")
      return
    }

    onAdd(trimmedTitle)
    setError("")
    setTitle("")
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <label htmlFor={inputId} className="sr-only">
        Título da tarefa
      </label>
      <input
        id={inputId}
        name="taskTitle"
        placeholder="Nova tarefa"
        value={title}
        onChange={(e) => {
          const nextValue = e.target.value
          setTitle(nextValue)

          if (error && nextValue.trim()) {
            setError("")
          }
        }}
        aria-label="Título da tarefa"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="task-input"
      />
      <button
        type="submit"
        className="task-button"
      >
        ADICIONAR TAREFA
      </button>
      {error ? (
        <p id={errorId} role="alert" className="task-validation">
          {error}
        </p>
      ) : null}
    </form>
  )
}
