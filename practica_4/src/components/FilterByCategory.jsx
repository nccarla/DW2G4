import { categories } from '../data/categories'

export const FilterByCategory = ({ currentCategory, onSelectCategory }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-5 mb-5">
      <form>
        <div className="flex flex-col gap-2">
          <label htmlFor="category" className="text-xl font-bold">
            Filtro gastos
          </label>
          <select
            id="category"
            className="bg-slate-100 p-2 rounded-lg"
            value={currentCategory}
            onChange={(e) => onSelectCategory(e.target.value)}
          >
            <option value="">-- Todos los categorias --</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </form>
    </div>
  )
}

export default FilterByCategory
