import { useEffect, useState } from "react"
import type { Expense } from "../types/Expense"

interface ExpenseFormProps {
    fetchExpenses: () => void
    selectedExpense: Expense | null
    setSelectedExpense: React.Dispatch<
        React.SetStateAction<Expense | null>
    >
}

function ExpenseForm({
    fetchExpenses,
    selectedExpense,
    setSelectedExpense
}: ExpenseFormProps) {

    const [amount, setAmount] = useState("")
    const [category, setCategory] = useState("")
    const [description, setDescription] = useState("")
    const [date, setDate] = useState("")

    useEffect(() => {

        if (selectedExpense) {

            setAmount(selectedExpense.amount.toString())
            setCategory(selectedExpense.category)
            setDescription(selectedExpense.description)
            setDate(selectedExpense.date)

        }

    }, [selectedExpense])

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault()

        const expenseData = {
            amount: Number(amount),
            category,
            description,
            date
        }

        const url = selectedExpense
            ? `http://localhost:8080/expenses/${selectedExpense.id}`
            : "http://localhost:8080/expenses"

        const method = selectedExpense ? "PUT" : "POST"

        try {

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(expenseData)
            })

            if (!response.ok) {
                throw new Error("Failed to save expense")
            }

            alert(
                selectedExpense
                    ? "Expense Updated"
                    : "Expense Added"
            )

            setAmount("")
            setCategory("")
            setDescription("")
            setDate("")

            setSelectedExpense(null)

            fetchExpenses()

        } catch (error) {

            console.error(error)
            alert("Something went wrong")

        }
    }

    return (
        <div>

            <h2>
                {selectedExpense
                    ? "Update Expense"
                    : "Add Expense"}
            </h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <input
                        type="number"
                        placeholder="Enter Amount"
                        value={amount}
                        onChange={(e) =>
                            setAmount(e.target.value)
                        }
                    />
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="Enter Category"
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                    />
                </div>

                <div>
                    <input
                        type="text"
                        placeholder="Enter Description"
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                    />
                </div>

                <div>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) =>
                            setDate(e.target.value)
                        }
                    />
                </div>

                <button type="submit">
                    {selectedExpense
                        ? "Update Expense"
                        : "Add Expense"}
                </button>

            </form>

        </div>
    )
}

export default ExpenseForm