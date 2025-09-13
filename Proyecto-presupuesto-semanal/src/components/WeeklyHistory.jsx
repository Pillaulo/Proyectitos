import { useState } from 'react'
import { format, startOfWeek, endOfWeek, subWeeks, addWeeks } from 'date-fns'
import { es } from 'date-fns/locale'
import { ChevronLeft, ChevronRight, Calendar, TrendingUp, TrendingDown } from 'lucide-react'
import { chileUtils } from '../config/chile'

const WeeklyHistory = ({ incomes, expenses, currentWeek, onWeekChange, displayCurrency = 'CLP' }) => {
  const [showHistory, setShowHistory] = useState(false)
  const [weeksToShow] = useState(8) // Mostrar 8 semanas

  // Generar semanas para mostrar
  const generateWeeks = () => {
    const weeks = []
    const startWeek = subWeeks(currentWeek, Math.floor(weeksToShow / 2))
    
    for (let i = 0; i < weeksToShow; i++) {
      const week = addWeeks(startWeek, i)
      const weekStart = startOfWeek(week, { weekStartsOn: 1 })
      const weekEnd = endOfWeek(week, { weekStartsOn: 1 })
      
      // Filtrar datos de esta semana
      const weekIncomes = incomes.filter(income => {
        return chileUtils.isDateInWeek(income.date, weekStart, weekEnd)
      })
      
      const weekExpenses = expenses.filter(expense => {
        return chileUtils.isDateInWeek(expense.date, weekStart, weekEnd)
      })
      
      const totalIncome = weekIncomes.reduce((sum, income) => sum + income.amount, 0)
      const totalExpenses = weekExpenses.reduce((sum, expense) => sum + expense.amount, 0)
      const balance = totalIncome - totalExpenses
      
      weeks.push({
        week,
        weekStart,
        weekEnd,
        totalIncome,
        totalExpenses,
        balance,
        isCurrentWeek: week.getTime() === currentWeek.getTime()
      })
    }
    
    return weeks
  }

  const weeks = generateWeeks()

  const selectWeek = (week) => {
    onWeekChange(week)
    setShowHistory(false)
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-600" />
          Historial Semanal
        </h3>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="btn-secondary text-sm"
        >
          {showHistory ? 'Ocultar' : 'Ver Historial'}
        </button>
      </div>

      {showHistory && (
        <div className="space-y-3">
          {weeks.map((weekData, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                weekData.isCurrentWeek
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => selectWeek(weekData.week)}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium text-gray-900">
                    {format(weekData.weekStart, 'dd MMM', { locale: es })} - {format(weekData.weekEnd, 'dd MMM', { locale: es })}
                  </p>
                  {weekData.isCurrentWeek && (
                    <span className="text-xs text-blue-600 font-medium">Semana Actual</span>
                  )}
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${weekData.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {chileUtils.formatCurrency(chileUtils.convertCurrency(weekData.balance, 'CLP', displayCurrency), displayCurrency)}
                  </p>
                  <p className="text-xs text-gray-500">Balance</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-green-600">{chileUtils.formatCurrency(chileUtils.convertCurrency(weekData.totalIncome, 'CLP', displayCurrency), displayCurrency)}</p>
                    <p className="text-xs text-gray-500">Ingresos</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-red-600" />
                  <div>
                    <p className="text-sm font-medium text-red-600">{chileUtils.formatCurrency(chileUtils.convertCurrency(weekData.totalExpenses, 'CLP', displayCurrency), displayCurrency)}</p>
                    <p className="text-xs text-gray-500">Gastos</p>
                  </div>
                </div>
              </div>

              {/* Barra de progreso del presupuesto */}
              {weekData.totalIncome > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Presupuesto usado</span>
                    <span>{((weekData.totalExpenses / weekData.totalIncome) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        (weekData.totalExpenses / weekData.totalIncome) > 0.8 ? 'bg-red-500' : 
                        (weekData.totalExpenses / weekData.totalIncome) > 0.6 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ 
                        width: `${Math.min(100, (weekData.totalExpenses / weekData.totalIncome) * 100)}%` 
                      }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {!showHistory && (
        <div className="text-center py-8 text-gray-500">
          <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p>Haz clic en "Ver Historial" para ver las últimas 8 semanas</p>
        </div>
      )}
    </div>
  )
}

export default WeeklyHistory
