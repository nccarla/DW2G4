import React, { useContext } from 'react'
import { categories } from '../data/categories'
import {
  LeadingActions,
  SwipeableList,
  SwipeableListItem,
  SwipeAction,
  TrailingActions,
} from 'react-swipeable-list'
import 'react-swipeable-list/dist/styles.css'
import { BudgetDispatchContext } from '../context/BudgetContext'

import ahorroIcon from '../assets/icono_ahorro.svg'
import comidaIcon from '../assets/icono_comida.svg'
import casaIcon from '../assets/icono_casa.svg'
import gastosIcon from '../assets/icono_gastos.svg'
import ocioIcon from '../assets/icono_ocio.svg'
import saludIcon from '../assets/icono_salud.svg'
import suscripcionesIcon from '../assets/icono_suscripciones.svg'

export const ExpenseDetails = ({ expense }) => {
  const categoryInfo = categories.find(cat => cat.id === expense.category)

  const dispatch = useContext(BudgetDispatchContext)

  const leadingActions = () => (
    <LeadingActions>
      <SwipeAction
        onClick={() => {
          dispatch({ type: 'show-modal', payload: { id: expense.id } })
        }}
      >
        Editar
      </SwipeAction>
    </LeadingActions>
  )

  const trailingActions = () => (
    <TrailingActions>
      <SwipeAction
        destructive
        onClick={() => dispatch({ type: 'remove-expense', payload: { id: expense.id } })}
      >
        Eliminar
      </SwipeAction>
    </TrailingActions>
  )

  const iconMap = {
    ahorro: ahorroIcon,
    comida: comidaIcon,
    casa: casaIcon,
    gastos: gastosIcon,
    ocio: ocioIcon,
    salud: saludIcon,
    suscripciones: suscripcionesIcon,
  }

  return (
    <SwipeableList>
      <SwipeableListItem
        leadingActions={leadingActions()}
        trailingActions={trailingActions()}
      >
        <div className="bg-white shadow-lg p-10 w-full border-b border-gray-200 flex gap-5 items-center">
          <div className="w-20">
            <img src={iconMap[categoryInfo.icon]} alt="Icono gasto" className="w-20" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold uppercase text-slate-500">{categoryInfo.name}</p>
            <p className="text-slate-600 text-sm">
              {expense.expenseName}
            </p>
            <p className="text-slate-600 text-sm">
              {expense.date ? new Date(expense.date).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "Fecha no disponible"}
            </p>
          </div>
          <div className="text-2xl text-blue-600 font-bold">
            <span className="font-black text-black">${expense.amount}</span>
          </div>
        </div>
      </SwipeableListItem>
    </SwipeableList>
  )
}

export default ExpenseDetails
