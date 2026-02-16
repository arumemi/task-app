"use client"

import { useEffect, useState } from "react"
import NewTask from "@/app/componenets/NewTask/NewTask"
import { addTask, clearTasks, deleteTask, getTasks, Task } from "@/app/componenets/lib/tasks"
import { useTaskCounter } from "@/app/componenets/hooks/useTaskCounter"

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    let isMounted = true

    getTasks().then((data) => {
      if (isMounted) {
        setTasks(data)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  const totalTasks = useTaskCounter(tasks)

  function handleAddTask(title: string) {
    const newTask = addTask(title)
    setTasks((prev) => [...prev, newTask])
  }

  function handleClearTasks() {
    clearTasks()
    setTasks([])
  }

  function handleDeleteTask(taskId: number) {
    deleteTask(taskId)
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  return (
    <main className="page">
      <div className="container">
        <header className="page-header">
          <div>
            <h1 className="title">LISTA DE TAREFAS</h1>
            <p className="subtitle">Organize suas tarefas para hoje.</p>
          </div>
          <button
            type="button"
            className="task-button ghost"
            onClick={handleClearTasks}
            disabled={tasks.length === 0}
          >
            Limpar tudo
          </button>
        </header>

        <section className="card">
          <div className="card-header">
            <p className="count-label">Total de tarefas</p>
            <span className="count-badge">{totalTasks}</span>
          </div>

          <NewTask onAdd={handleAddTask} />

          <ul className="task-list">
            {tasks.length === 0 ? (
              <li className="empty-state">
                <span className="empty-title">Nenhuma tarefa ainda</span>
                <span className="empty-subtitle">Adicione sua primeira tarefa.</span>
              </li>
            ) : (
              tasks.map((task) => (
                <li key={task.id} className="task-item">
                  <span>{task.title}</span>
                  <button
                    type="button"
                    className="task-button delete"
                    onClick={() => handleDeleteTask(task.id)}
                    aria-label={`Excluir ${task.title}`}
                  >
                    Excluir
                  </button>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
    </main>
  );
}