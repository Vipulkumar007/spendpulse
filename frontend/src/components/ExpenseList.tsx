interface Expense {
    id?: number
    amount: number
    category: string
    description: string
    date: string
}

interface ExpenseListProps {
    expenses: Expense[]
    fetchExpenses: () => void
    setSelectedExpense: (expense: Expense) => void
}

function ExpenseList({
    expenses,
    fetchExpenses,
    setSelectedExpense
}: ExpenseListProps) {




    const deleteExpense = async (id?: number) => {

        try {

            await fetch(`http://localhost:8080/expenses/${id}`, {
                method: "DELETE"
            })

            alert("Expense Deleted")

            fetchExpenses()

        } catch (error) {
            console.error(error)
        }
    }




    return (
        <div>

            <h2>All Expenses</h2>

            {
                expenses.map((expense) => (


                    <div key={expense.id}>

                        <p>Amount: ₹{expense.amount}</p>

                        <p>Category: {expense.category}</p>

                        <p>Description: {expense.description}</p>

                        <p>Date: {expense.date}</p>

                        <button onClick={() => deleteExpense(expense.id)}>
                            Delete
                        </button>

                        <button onClick={() => setSelectedExpense(expense)}>
                            Edit
                        </button>

                        <hr />

                    </div>


                ))
            }

        </div>
    )
}

export default ExpenseList