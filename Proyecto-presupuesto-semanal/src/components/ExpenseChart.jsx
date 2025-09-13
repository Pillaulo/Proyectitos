import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { chileUtils } from '../config/chile'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const ExpenseChart = ({ expenses, categories, displayCurrency = 'CLP' }) => {
  // Agrupar gastos por categoría
  const expensesByCategory = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = 0
    }
    acc[expense.category] += expense.amount
    return acc
  }, {})

  // Preparar datos para el gráfico
  const categoryNames = Object.keys(categories)
  const categoryData = categoryNames.map(category => expensesByCategory[category] || 0)
  const categoryColors = categoryNames.map(category => categories[category].color)

  const data = {
    labels: categoryNames,
    datasets: [
      {
        label: 'Gastos por Categoría',
        data: categoryData,
        backgroundColor: categoryColors,
        borderColor: categoryColors.map(color => color),
        borderWidth: 1,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.parsed.y
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0
            const convertedValue = chileUtils.convertCurrency(value, 'CLP', displayCurrency)
            return `${context.label}: ${chileUtils.formatCurrency(convertedValue, displayCurrency)} (${percentage}%)`
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value.toLocaleString()
          }
        }
      },
      x: {
        ticks: {
          maxRotation: 45,
          minRotation: 0
        }
      }
    },
  }

  const totalExpenses = categoryData.reduce((sum, amount) => sum + amount, 0)

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Gastos por Categoría
      </h3>
      
      {totalExpenses > 0 ? (
        <>
          <div className="h-64 mb-4">
            <Bar data={data} options={options} />
          </div>

          <div className="space-y-2">
            {categoryNames.map((category, index) => {
              const amount = categoryData[index]
              const percentage = totalExpenses > 0 ? ((amount / totalExpenses) * 100).toFixed(1) : 0
              
              if (amount === 0) return null

              return (
                <div key={category} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{categories[category].icon}</span>
                    <span className="text-sm font-medium text-gray-700">{category}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">${amount.toLocaleString('es-CL')}</p>
                    <p className="text-xs text-gray-500">{percentage}%</p>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      ) : (
        <div className="h-64 flex items-center justify-center text-gray-500">
          <div className="text-center">
            <div className="text-4xl mb-2">📊</div>
            <p>No hay gastos registrados esta semana</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExpenseChart
