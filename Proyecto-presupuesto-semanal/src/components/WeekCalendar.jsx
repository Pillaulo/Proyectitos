import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns'
import { es } from 'date-fns/locale'
import { chileUtils } from '../config/chile'

const WeekCalendar = ({ currentWeek, incomes, expenses }) => {
  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 })
  const weekEnd = endOfWeek(currentWeek, { weekStartsOn: 1 })
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })
  const today = new Date()

  // Obtener ingresos y gastos por día
  const getDayTransactions = (day) => {
    const dayIncomes = incomes.filter(income => 
      chileUtils.isDateInWeek(income.date, day, day)
    )
    const dayExpenses = expenses.filter(expense => 
      chileUtils.isDateInWeek(expense.date, day, day)
    )
    
    const totalIncome = dayIncomes.reduce((sum, income) => sum + income.amount, 0)
    const totalExpense = dayExpenses.reduce((sum, expense) => sum + expense.amount, 0)
    
    return {
      incomes: dayIncomes.length,
      expenses: dayExpenses.length,
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    }
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Calendario de la Semana
      </h3>
      
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day, index) => {
          const isToday = isSameDay(day, today)
          const dayTransactions = getDayTransactions(day)
          const dayName = format(day, 'EEE', { locale: es })
          const dayNumber = format(day, 'd')
          
          return (
            <div
              key={index}
              className={`p-3 rounded-lg border-2 text-center ${
                isToday 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="text-xs font-medium text-gray-600 mb-1">
                {dayName}
              </div>
              <div className={`text-lg font-bold mb-2 ${
                isToday ? 'text-blue-600' : 'text-gray-900'
              }`}>
                {dayNumber}
              </div>
              
              {dayTransactions.incomes > 0 && (
                <div className="text-xs text-green-600 mb-1">
                  +${dayTransactions.totalIncome.toLocaleString('es-CL')}
                </div>
              )}
              
              {dayTransactions.expenses > 0 && (
                <div className="text-xs text-red-600 mb-1">
                  -${dayTransactions.totalExpense.toLocaleString('es-CL')}
                </div>
              )}
              
              {dayTransactions.incomes === 0 && dayTransactions.expenses === 0 && (
                <div className="text-xs text-gray-400">
                  Sin transacciones
                </div>
              )}
              
              {isToday && (
                <div className="text-xs font-medium text-blue-600 mt-1">
                  Hoy
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <p><strong>Leyenda:</strong></p>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-xs">Ingresos</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-xs">Gastos</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-xs">Hoy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeekCalendar
