import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { chileUtils } from '../config/chile'

ChartJS.register(ArcElement, Tooltip, Legend)

const BudgetChart = ({ totalIncome, totalExpenses, displayCurrency = 'CLP' }) => {
  const data = {
    labels: ['Gastos', 'Disponible'],
    datasets: [
      {
        data: [totalExpenses, Math.max(0, totalIncome - totalExpenses)],
        backgroundColor: [
          '#ef4444',
          '#22c55e',
        ],
        borderColor: [
          '#dc2626',
          '#16a34a',
        ],
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          font: {
            size: 14
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || ''
            const value = context.parsed
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0
            const convertedValue = chileUtils.convertCurrency(value, 'CLP', displayCurrency)
            return `${label}: ${chileUtils.formatCurrency(convertedValue, displayCurrency)} (${percentage}%)`
          }
        }
      }
    },
    cutout: '60%',
  }

  const balance = totalIncome - totalExpenses
  const balancePercentage = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Distribución del Presupuesto
      </h3>
      
      <div className="h-64 mb-4">
        <Doughnut data={data} options={options} />
      </div>

        <div className="grid grid-cols-2 gap-4 text-center">
        <div className="p-3 bg-expense-50 rounded-lg">
          <p className="text-expense-600 font-semibold">${totalExpenses.toLocaleString('es-CL')}</p>
          <p className="text-expense-700 text-sm">Gastado</p>
        </div>
        <div className="p-3 bg-income-50 rounded-lg">
          <p className="text-income-600 font-semibold">${balance.toLocaleString('es-CL')}</p>
          <p className="text-income-700 text-sm">Disponible</p>
        </div>
      </div>

      {totalIncome > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Porcentaje disponible</span>
            <span className="text-sm font-semibold text-gray-900">{balancePercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                balancePercentage > 50 ? 'bg-green-500' : 
                balancePercentage > 20 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${Math.max(0, balancePercentage)}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BudgetChart
