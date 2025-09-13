import { useState } from 'react'
import { DollarSign, Globe, Settings } from 'lucide-react'
import { chileConfig, chileUtils } from '../config/chile'

const CurrencySelector = ({ currentCurrency, onCurrencyChange, onClose, dollarRate, onDollarRateChange }) => {
  const [selectedCurrency, setSelectedCurrency] = useState(currentCurrency)
  const [editingDollarRate, setEditingDollarRate] = useState(false)
  const [newDollarRate, setNewDollarRate] = useState(dollarRate)

  const handleSave = () => {
    onCurrencyChange(selectedCurrency)
    if (onDollarRateChange && newDollarRate !== dollarRate) {
      onDollarRateChange(newDollarRate)
    }
    onClose()
  }

  const handleDollarRateSave = () => {
    if (newDollarRate > 0) {
      setEditingDollarRate(false)
    }
  }

  const currencies = Object.keys(chileConfig.currencies)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Settings className="h-5 w-5 text-blue-600" />
            Configuración de Moneda
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Información de zona horaria */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Zona Horaria</span>
            </div>
            <p className="text-sm text-blue-800">
              {chileUtils.getTimezone()}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Detectada automáticamente desde tu dispositivo
            </p>
          </div>

          {/* Selector de moneda */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Selecciona la moneda para mostrar los montos:
            </label>
            <div className="space-y-3">
              {currencies.map(currencyCode => {
                const currency = chileConfig.currencies[currencyCode]
                const isSelected = selectedCurrency === currencyCode
                
                return (
                  <div
                    key={currencyCode}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedCurrency(currencyCode)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                        }`}>
                          {isSelected && (
                            <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                          )}
                        </div>
                        <DollarSign className="h-5 w-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">{currency.name}</p>
                          <p className="text-sm text-gray-600">{currencyCode}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {chileUtils.formatCurrency(1000, currencyCode)}
                        </p>
                        <p className="text-xs text-gray-500">Ejemplo</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Configuración del precio del dólar */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900 flex items-center gap-2">
                💱 Precio del Dólar
              </h4>
              <button
                onClick={() => setEditingDollarRate(!editingDollarRate)}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                {editingDollarRate ? 'Cancelar' : 'Editar'}
              </button>
            </div>
            
            {editingDollarRate ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Precio actual: 1 USD = {dollarRate} CLP
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      step="1"
                      min="1"
                      value={newDollarRate}
                      onChange={(e) => setNewDollarRate(parseFloat(e.target.value) || 0)}
                      className="flex-1 input-field text-sm"
                      placeholder="Ej: 909"
                    />
                    <button
                      onClick={handleDollarRateSave}
                      className="btn-primary text-sm px-3"
                    >
                      Guardar
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-600">
                  💡 Ingresa el precio del dólar de hoy. Ejemplo: si 1 USD = 900 CLP, ingresa 900
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm text-gray-700">
                  <strong>Precio actual:</strong> 1 USD = {dollarRate} CLP
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Equivalente:</strong> 1 CLP = {(1/dollarRate).toFixed(4)} USD
                </p>
                <p className="text-xs text-gray-500">
                  Haz clic en "Editar" para actualizar el precio del dólar
                </p>
              </div>
            )}
          </div>

          {/* Información de conversión */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">🔄 Conversión Automática</h4>
            <p className="text-sm text-gray-600 mb-2">
              Los montos se convertirán automáticamente entre monedas:
            </p>
            <div className="text-xs text-gray-500 space-y-1">
              <p>• Los datos se guardan siempre en CLP</p>
              <p>• La visualización se adapta a la moneda seleccionada</p>
              <p>• Los formularios muestran la moneda actual</p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t">
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="btn-primary flex-1"
            >
              Guardar Configuración
            </button>
            <button
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrencySelector
