import { useState, useContext } from "react"
import { BudgetDispatchContext } from "../context/BudgetContext"

export const BudgetForm = () => {
  const [budget, setBudget] = useState(0)
  const dispatch = useContext(BudgetDispatchContext)
  const isInvalid = isNaN(budget) || budget <= 0

  const handleChange = (e) => {
    setBudget(e.target.valueAsNumber)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch({
      type: 'add-budget',
      payload: {budget}
    })
    setBudget(0)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col space-y-5">
        <label
          htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
          Definir presupuesto
        </label>
      </div>
      <input
        type="number"
        id="budget"
        name="budget"
        placeholder="Define tu presupuesto"
        className="w-full bg-white border border-gray-200 p-2"
        value={budget}
        onChange={handleChange}
      />
      <input
        type="submit"
        value="Definir presupuesto"
        disabled={isInvalid}
        className="bg-blue-600 hover:bg-blue-700 cursor-pointer w-full p-2 text-white font-black uppercase disabled:opacity-40"
      />
    </form>
  )
}
