import { useState, useEffect } from 'react'
import { format, startOfWeek, endOfWeek } from 'date-fns'
import { es } from 'date-fns/locale'
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Plus,
  Calendar,
  Target,
  Database,
  Download,
  Upload
} from 'lucide-react'
import IncomeForm from './components/IncomeForm'
import ExpenseForm from './components/ExpenseForm'
import BudgetChart from './components/BudgetChart'
import ExpenseChart from './components/ExpenseChart'
import WeeklyHistory from './components/WeeklyHistory'
import DatabaseInfo from './components/DatabaseInfo'
import WeekCalendar from './components/WeekCalendar'
import CurrencySelector from './components/CurrencySelector'
import database from './utils/database'
import { chileUtils, chileConfig } from './config/chile'

function App() {
  const [incomes, setIncomes] = useState([])
  const [expenses, setExpenses] = useState([])
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [showIncomeForm, setShowIncomeForm] = useState(false)
  const [showExpenseForm, setShowExpenseForm] = useState(false)
  const [showCurrencySelector, setShowCurrencySelector] = useState(false)
  const [displayCurrency, setDisplayCurrency] = useState('CLP')
  const [dollarRate, setDollarRate] = useState(909)

  // Cargar datos de la base de datos al inicializar
  useEffect(() => {
    const savedIncomes = database.getIncomes()
    const savedExpenses = database.getExpenses()
    const settings = database.getSettings()
    
    setIncomes(savedIncomes)
    setExpenses(savedExpenses)
    
    // Cargar configuración de moneda y precio del dólar
    if (settings) {
      if (settings.currency) {
        setDisplayCurrency(settings.currency)
      }
      if (settings.dollarRate) {
        setDollarRate(settings.dollarRate)
        chileUtils.updateDollarRate(settings.dollarRate)
      } else {
        // Si no hay precio guardado, usar el por defecto
        const defaultRate = 909
        setDollarRate(defaultRate)
        chileUtils.updateDollarRate(defaultRate)
        database.updateSettings({ dollarRate: defaultRate })
      }
    } else {
      // Si no hay configuración, inicializar con valores por defecto
      const defaultRate = 909
      setDollarRate(defaultRate)
      chileUtils.updateDollarRate(defaultRate)
      database.updateSettings({ dollarRate: defaultRate })
    }
    
    // Debug de conversiones
    chileUtils.debugConversions()
    
    // Prueba de conversión
    console.log('=== PRUEBA DE CONVERSIÓN ===')
    console.log(`Precio del dólar: 1 USD = ${dollarRate} CLP`)
    console.log(`1000 CLP debería ser: ${(1000 / dollarRate).toFixed(2)} USD`)
    console.log(`1 USD debería ser: ${dollarRate} CLP`)
    console.log('===========================')
  }, [])

  // Filtrar datos de la semana actual
  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 })
  const weekEnd = endOfWeek(currentWeek, { weekStartsOn: 1 })

  const currentWeekIncomes = incomes.filter(income => {
    return chileUtils.isDateInWeek(income.date, weekStart, weekEnd)
  })

  const currentWeekExpenses = expenses.filter(expense => {
    return chileUtils.isDateInWeek(expense.date, weekStart, weekEnd)
  })

  // Cálculos
  const totalIncome = currentWeekIncomes.reduce((sum, income) => sum + income.amount, 0)
  const totalExpenses = currentWeekExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const balance = totalIncome - totalExpenses
  const budgetPercentage = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0

  // Categorías de gastos
  const expenseCategories = {
    'Comida': { color: '#ef4444', icon: '🍽️' },
    'Transporte': { color: '#3b82f6', icon: '🚗' },
    'Entretenimiento': { color: '#8b5cf6', icon: '🎬' },
    'Salud': { color: '#10b981', icon: '🏥' },
    'Educación': { color: '#f59e0b', icon: '📚' },
    'Ropa': { color: '#ec4899', icon: '👕' },
    'Hogar': { color: '#6b7280', icon: '🏠' },
    'Otros': { color: '#64748b', icon: '📦' }
  }

  const addIncome = (income) => {
    const newIncome = database.addIncome(income)
    if (newIncome) {
      setIncomes([...incomes, newIncome])
      setShowIncomeForm(false)
    } else {
      alert('Error al guardar el ingreso')
    }
  }

  const addExpense = (expense) => {
    const newExpense = database.addExpense(expense)
    if (newExpense) {
      setExpenses([...expenses, newExpense])
      setShowExpenseForm(false)
    } else {
      alert('Error al guardar el gasto')
    }
  }

  const deleteIncome = (id) => {
    if (database.deleteIncome(id)) {
      setIncomes(incomes.filter(income => income.id !== id))
    } else {
      alert('Error al eliminar el ingreso')
    }
  }

  const deleteExpense = (id) => {
    if (database.deleteExpense(id)) {
      setExpenses(expenses.filter(expense => expense.id !== id))
    } else {
      alert('Error al eliminar el gasto')
    }
  }

  const changeWeek = (direction) => {
    const newWeek = new Date(currentWeek)
    newWeek.setDate(newWeek.getDate() + (direction * 7))
    setCurrentWeek(newWeek)
  }

  // Funciones para exportar e importar datos
  const exportData = () => {
    const data = database.exportData()
    if (data) {
      const blob = new Blob([data], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `presupuesto-semanal-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  }

  const importData = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const success = database.importData(e.target.result)
          if (success) {
            // Recargar datos
            const savedIncomes = database.getIncomes()
            const savedExpenses = database.getExpenses()
            setIncomes(savedIncomes)
            setExpenses(savedExpenses)
            alert('Datos importados correctamente')
          } else {
            alert('Error al importar los datos')
          }
        } catch (error) {
          alert('Error al procesar el archivo')
        }
      }
      reader.readAsText(file)
    }
  }

  const clearAllData = () => {
    if (confirm('¿Estás seguro de que quieres eliminar todos los datos? Esta acción no se puede deshacer.')) {
      if (database.clearAllData()) {
        setIncomes([])
        setExpenses([])
        alert('Todos los datos han sido eliminados')
      } else {
        alert('Error al eliminar los datos')
      }
    }
  }

  // Función para cambiar la moneda de visualización
  const handleCurrencyChange = (newCurrency) => {
    setDisplayCurrency(newCurrency)
    database.updateSettings({ currency: newCurrency })
  }

  // Función para cambiar el precio del dólar
  const handleDollarRateChange = (newRate) => {
    setDollarRate(newRate)
    chileUtils.updateDollarRate(newRate)
    database.updateSettings({ dollarRate: newRate })
  }

  // Función para convertir montos a la moneda de visualización
  const convertAmount = (amount) => {
    if (displayCurrency === 'CLP') {
      return amount // Ya está en CLP
    } else if (displayCurrency === 'USD') {
      return chileUtils.clpToUsd(amount) // Convertir CLP a USD
    }
    return amount
  }

  // Función para formatear montos según la moneda seleccionada
  const formatAmount = (amount) => {
    const convertedAmount = convertAmount(amount)
    return chileUtils.formatCurrency(convertedAmount, displayCurrency)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <DollarSign className="h-8 w-8 text-blue-600" />
                Presupuesto Semanal
              </h1>
              <p className="text-gray-600 mt-1">
                {format(weekStart, 'dd MMM', { locale: es })} - {format(weekEnd, 'dd MMM yyyy', { locale: es })}
              </p>
              <p className="text-sm text-gray-500">
                Semana: Lunes a Domingo • {chileUtils.getDayName(weekStart)} a {chileUtils.getDayName(weekEnd)}
              </p>
              <p className="text-xs text-gray-400">
                Debug: {format(weekStart, 'dd/MM/yyyy')} - {format(weekEnd, 'dd/MM/yyyy')} • Hoy: {chileUtils.getCurrentDate()} • Fecha local: {format(new Date(), 'dd/MM/yyyy')}
              </p>
              <p className="text-xs text-gray-400">
                Moneda: {chileUtils.getCurrencyName(displayCurrency)} ({displayCurrency}) • Zona horaria: {chileUtils.getTimezone()}
              </p>
              <p className="text-xs text-gray-400">
                Precio USD: 1 USD = {dollarRate} CLP • 1 CLP = {(1/dollarRate).toFixed(4)} USD
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => changeWeek(-1)}
                className="btn-secondary"
              >
                ← Semana Anterior
              </button>
              <button
                onClick={() => setCurrentWeek(new Date())}
                className="btn-secondary"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Esta Semana
              </button>
              <button
                onClick={() => changeWeek(1)}
                className="btn-secondary"
              >
                Semana Siguiente →
              </button>
              
              <div className="border-l border-gray-300 pl-4 flex items-center gap-2">
                <button
                  onClick={() => setShowCurrencySelector(true)}
                  className="btn-secondary text-sm"
                  title="Configurar moneda"
                >
                  <DollarSign className="h-4 w-4" />
                </button>
                <button
                  onClick={exportData}
                  className="btn-secondary text-sm"
                  title="Exportar datos"
                >
                  <Download className="h-4 w-4" />
                </button>
                <label className="btn-secondary text-sm cursor-pointer" title="Importar datos">
                  <Upload className="h-4 w-4" />
                  <input
                    type="file"
                    accept=".json"
                    onChange={importData}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={clearAllData}
                  className="btn-secondary text-sm text-red-600 hover:text-red-700"
                  title="Limpiar todos los datos"
                >
                  <Database className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Resumen de la semana */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-r from-income-500 to-income-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-income-100 text-sm font-medium">Ingresos</p>
                  <p className="text-2xl font-bold">{formatAmount(totalIncome)}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-income-200" />
              </div>
          </div>

          <div className="card bg-gradient-to-r from-expense-500 to-expense-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-expense-100 text-sm font-medium">Gastos</p>
                <p className="text-2xl font-bold">{formatAmount(totalExpenses)}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-expense-200" />
            </div>
          </div>

          <div className={`card ${balance >= 0 ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' : 'bg-gradient-to-r from-red-500 to-red-600 text-white'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium opacity-90">Balance</p>
                <p className="text-2xl font-bold">{formatAmount(balance)}</p>
              </div>
              <Target className="h-8 w-8 opacity-80" />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Presupuesto Usado</p>
                <p className="text-2xl font-bold">{budgetPercentage.toFixed(1)}%</p>
              </div>
              <div className="w-12 h-12 relative">
                <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-gray-200"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className={budgetPercentage > 80 ? 'text-red-500' : budgetPercentage > 60 ? 'text-yellow-500' : 'text-green-500'}
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray={`${budgetPercentage}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Alertas */}
        {budgetPercentage > 80 && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <div>
              <p className="text-red-800 font-medium">¡Atención!</p>
              <p className="text-red-700 text-sm">Has usado más del 80% de tu presupuesto semanal.</p>
            </div>
          </div>
        )}

        {/* Botones de acción */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setShowIncomeForm(true)}
            className="btn-income flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Agregar Ingreso
          </button>
          <button
            onClick={() => setShowExpenseForm(true)}
            className="btn-expense flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Agregar Gasto
          </button>
        </div>

        {/* Calendario de la semana */}
        <div className="mb-8">
          <WeekCalendar 
            currentWeek={currentWeek}
            incomes={currentWeekIncomes}
            expenses={currentWeekExpenses}
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <BudgetChart 
            totalIncome={totalIncome} 
            totalExpenses={totalExpenses}
            displayCurrency={displayCurrency}
          />
          <ExpenseChart 
            expenses={currentWeekExpenses} 
            categories={expenseCategories}
            displayCurrency={displayCurrency}
          />
        </div>

        {/* Lista de transacciones */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-income-600" />
              Ingresos de la Semana
            </h3>
            <div className="space-y-3">
              {currentWeekIncomes.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No hay ingresos registrados esta semana</p>
              ) : (
                currentWeekIncomes.map(income => (
                  <div key={income.id} className="flex items-center justify-between p-3 bg-income-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{income.description}</p>
                      <p className="text-sm text-gray-600">{format(new Date(income.date), 'dd/MM HH:mm')}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-income-600">+{formatAmount(income.amount)}</span>
                      <button
                        onClick={() => deleteIncome(income.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-expense-600" />
              Gastos de la Semana
            </h3>
            <div className="space-y-3">
              {currentWeekExpenses.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No hay gastos registrados esta semana</p>
              ) : (
                currentWeekExpenses.map(expense => (
                  <div key={expense.id} className="flex items-center justify-between p-3 bg-expense-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{expense.description}</p>
                      <p className="text-sm text-gray-600">
                        {expenseCategories[expense.category]?.icon} {expense.category} • {format(new Date(expense.date), 'dd/MM HH:mm')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-expense-600">-{formatAmount(expense.amount)}</span>
                      <button
                        onClick={() => deleteExpense(expense.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Historial semanal */}
        <div className="mt-8">
          <WeeklyHistory 
            incomes={incomes} 
            expenses={expenses} 
            currentWeek={currentWeek} 
            onWeekChange={setCurrentWeek}
            displayCurrency={displayCurrency}
          />
        </div>
      </main>

      {/* Modales */}
      {showIncomeForm && (
        <IncomeForm 
          onAdd={addIncome} 
          onClose={() => setShowIncomeForm(false)}
          displayCurrency={displayCurrency}
        />
      )}
      
      {showExpenseForm && (
        <ExpenseForm 
          onAdd={addExpense} 
          onClose={() => setShowExpenseForm(false)}
          categories={expenseCategories}
          displayCurrency={displayCurrency}
        />
      )}

      {/* Componente de información de la base de datos */}
      <DatabaseInfo />

      {showCurrencySelector && (
        <CurrencySelector
          currentCurrency={displayCurrency}
          onCurrencyChange={handleCurrencyChange}
          onClose={() => setShowCurrencySelector(false)}
          dollarRate={dollarRate}
          onDollarRateChange={handleDollarRateChange}
        />
      )}
    </div>
  )
}

export default App
