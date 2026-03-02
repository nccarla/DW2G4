import { useContext } from 'react'
import { BudgetStateContext } from '../context/BudgetContext'
import { ExpenseDetails } from './ExpenseDetails'

export const ExpenseList = ({ currentCategory = '' }) => {
  const { expenses } = useContext(BudgetStateContext)

  const filteredExpenses = currentCategory 
    ? expenses.filter(expense => expense.category === currentCategory)
    : expenses
  
  const isEmpty = filteredExpenses.length === 0

  return (
    <div className="mt-10">
      {isEmpty ? (
        <p className="text-gray-600 text-2xl font-bold">No hay gastos</p>
      ) : (
        <>
          <h2 className="text-gray-600 text-2xl font-bold my-5">Listado de gastos</h2>
          {filteredExpenses.map((expense, index) => (
            <ExpenseDetails key={expense.id || index} expense={expense} />
          ))}
        </>
      )}
    </div>
  )
}

export default ExpenseList
