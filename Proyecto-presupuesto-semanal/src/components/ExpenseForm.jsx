import { useState } from 'react'
import { X, ShoppingCart } from 'lucide-react'
import { chileUtils } from '../config/chile'

const ExpenseForm = ({ onAdd, onClose, categories, displayCurrency = 'CLP' }) => {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Comida',
    date: chileUtils.getCurrentDate()
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.description || !formData.amount) {
      alert('Por favor completa todos los campos')
      return
    }

    // Convertir el monto a CLP si está en USD
    let amountInCLP = parseFloat(formData.amount)
    if (displayCurrency === 'USD') {
      amountInCLP = chileUtils.usdToClp(parseFloat(formData.amount))
    }

    const expense = {
      description: formData.description,
      amount: amountInCLP,
      category: formData.category,
      date: formData.date
    }

    onAdd(expense)
    setFormData({
      description: '',
      amount: '',
      category: 'Comida',
      date: chileUtils.getCurrentDate()
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-expense-600" />
            Agregar Gasto
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Descripción
            </label>
            <input
              type="text"
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field"
              placeholder="Ej: Almuerzo, gasolina, cine..."
              required
            />
          </div>

          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              Cantidad ({chileUtils.getCurrencySymbol(displayCurrency)})
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">{chileUtils.getCurrencySymbol(displayCurrency)}</span>
              <input
                type="number"
                id="amount"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="input-field pl-8"
                placeholder="0.00"
                min="0"
                step={displayCurrency === 'USD' ? '0.01' : '1'}
                required
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Moneda actual: {chileUtils.getCurrencyName(displayCurrency)} ({displayCurrency})
            </p>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Categoría
            </label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="input-field"
              required
            >
              {Object.keys(categories).map(category => (
                <option key={category} value={category}>
                  {categories[category].icon} {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
              Fecha
            </label>
            <input
              type="date"
              id="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="input-field"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Fecha actual: {chileUtils.getCurrentDate()}
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="btn-expense flex-1"
            >
              Agregar Gasto
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ExpenseForm
