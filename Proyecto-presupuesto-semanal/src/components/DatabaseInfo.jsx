import { useState, useEffect } from 'react'
import { Database, Info, HardDrive, Calendar, TrendingUp, TrendingDown } from 'lucide-react'
import database from '../utils/database'

const DatabaseInfo = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [dbInfo, setDbInfo] = useState(null)

  useEffect(() => {
    if (isOpen) {
      setDbInfo(database.getDatabaseInfo())
    }
  }, [isOpen])

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-colors duration-200"
        title="Información de la base de datos"
      >
        <Database className="h-5 w-5" />
      </button>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Info className="h-5 w-5 text-blue-600" />
            Información de la Base de Datos
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-4">
          {dbInfo ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <HardDrive className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-900">Versión</span>
                  </div>
                  <p className="text-lg font-semibold text-blue-600">{dbInfo.version}</p>
                </div>

                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-900">Ingresos</span>
                  </div>
                  <p className="text-lg font-semibold text-green-600">{dbInfo.totalIncomes}</p>
                </div>

                <div className="p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown className="h-4 w-4 text-red-600" />
                    <span className="text-sm font-medium text-red-900">Gastos</span>
                  </div>
                  <p className="text-lg font-semibold text-red-600">{dbInfo.totalExpenses}</p>
                </div>

                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Database className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-900">Total</span>
                  </div>
                  <p className="text-lg font-semibold text-purple-600">{dbInfo.totalTransactions}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">Creado</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {new Date(dbInfo.createdAt).toLocaleDateString('es-ES')}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">Última actualización</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {new Date(dbInfo.lastUpdated).toLocaleDateString('es-ES')}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <HardDrive className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">Tamaño de almacenamiento</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {(dbInfo.storageSize / 1024).toFixed(1)} KB
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">💾 Sistema de Persistencia</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Datos guardados automáticamente</li>
                  <li>• Backup diario automático</li>
                  <li>• Exportación/importación JSON</li>
                  <li>• Almacenamiento local seguro</li>
                </ul>
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Database className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>Error al cargar la información</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t">
          <button
            onClick={() => setIsOpen(false)}
            className="btn-primary w-full"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}

export default DatabaseInfo
