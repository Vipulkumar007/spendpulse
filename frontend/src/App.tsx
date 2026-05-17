import { useEffect, useState } from "react"
import ExpenseForm from "./components/ExpenseForm"
import ExpenseList from "./components/ExpenseList"

export interface Expense {
  id?: number
  amount: number
  category: string
  description: string
  date: string
}

function App() {

  const [expenses, setExpenses] = useState<Expense[]>([])

  const [selectedExpense, setSelectedExpense] =
    useState<Expense | null>(null)

  const fetchExpenses = async () => {

    try {

      const response = await fetch("http://localhost:8080/expenses")

      const data = await response.json()

      setExpenses(data)

    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchExpenses()
  }, [])

  return (
    <div>

      <h1>SpendPulse</h1>

      <ExpenseForm
        fetchExpenses={fetchExpenses}
        selectedExpense={selectedExpense}
        setSelectedExpense={setSelectedExpense}
      />

      <ExpenseList
        expenses={expenses}
        fetchExpenses={fetchExpenses}
        setSelectedExpense={setSelectedExpense}
      />

    </div>
  )
}

export default App