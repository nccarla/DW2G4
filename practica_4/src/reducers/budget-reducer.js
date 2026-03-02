const initialBudget = () => {
  const budget = localStorage.getItem('budget')
  return budget ? parseFloat(budget) : 0
}

const localStorageExpenses = () => {
  const expenses = localStorage.getItem('expenses')
  return expenses ? JSON.parse(expenses) : []
}

export const initialState = {
  budget: initialBudget(),
  modal: false,
  expenses: localStorageExpenses(),
  editingId: null
}

export const budgetReducer = (state, action) => {
  switch (action.type) {
    case "add-budget":
      return { ...state, budget: action.payload.budget }
    case "show-modal":
      return { ...state, modal: true, editingId: action.payload?.id || null }
    case "close-modal":
      return { ...state, modal: false, editingId: null }
    case "add-expense":
      return { 
        ...state, 
        expenses: [...state.expenses, { ...action.payload.expense, id: action.payload.expense.id || new Date().getTime() }],
        modal: false 
      }
    case "update-expense":
      return {
        ...state,
        expenses: state.expenses.map(exp =>
          exp.id === action.payload.expense.id ? action.payload.expense : exp
        ),
        editingId: null,
        modal: false
      }
    case "remove-expense":
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload.id)
      }
    case "reset-budget":
      return initialState
    default:
      return state;
  }
}
