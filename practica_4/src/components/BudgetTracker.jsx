import { useContext } from 'react'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { AmountDisplay } from './AmountDisplay'
import { BudgetStateContext, BudgetDispatchContext } from '../context/BudgetContext'

export const BudgetTracker = () => {
  const state = useContext(BudgetStateContext)
  const dispatch = useContext(BudgetDispatchContext)
  
  const spent = state.expenses.reduce((sum, e) => sum + e.amount, 0)
  const available = state.budget - spent
  const percentage = state.budget > 0 ? (spent / state.budget) * 100 : 0

  const handleResetApp = () => {
    dispatch({
      type: 'reset-budget'
    })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex justify-center">
        <CircularProgressbar
          value={percentage}
          text={`${percentage.toFixed(0)}%`}
          styles={buildStyles({
            rotation: 0.25,
            strokeLinecap: 'round',
            textSize: '16px',
            pathTransitionDuration: 0.5,
            pathColor: `#0066ff`,
            backgroundColor: '#ebebeb',
            trailColor: '#f5f5f5',
            textColor: '#0066ff',
          })}
        />
      </div>
      <div className="flex flex-col justify-center items-center gap-8">
        <button
          onClick={handleResetApp}
          className="bg-pink-600 w-full p-2 text-white uppercase font-bold rounded-lg hover:bg-pink-700"
        >
          Resetear app
        </button>

        <AmountDisplay amount={state.budget} label="Presupuesto" />
        <AmountDisplay amount={available} label="Disponible" />
        <AmountDisplay amount={spent} label="Gastado" />
      </div>
    </div>
  )
}
