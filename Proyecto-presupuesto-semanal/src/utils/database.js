// Sistema de base de datos local para el presupuesto semanal
class LocalDatabase {
  constructor() {
    this.dbName = 'presupuesto-semanal-db'
    this.version = '1.0'
    this.init()
  }

  // Inicializar la base de datos
  init() {
    try {
      // Verificar si existe la base de datos
      if (!localStorage.getItem(this.dbName)) {
        this.createInitialDatabase()
      }
    } catch (error) {
      console.error('Error inicializando la base de datos:', error)
      this.createInitialDatabase()
    }
  }

  // Crear la estructura inicial de la base de datos
  createInitialDatabase() {
    const initialData = {
      version: this.version,
      createdAt: '2025-09-13T00:00:00.000Z',
      lastUpdated: '2025-09-13T00:00:00.000Z',
      incomes: [],
      expenses: [],
      settings: {
        currency: 'CLP',
        weekStartsOn: 1, // Lunes
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        dollarRate: 909, // Precio del dólar (1 USD = 909 CLP)
        categories: {
          'Comida': { color: '#ef4444', icon: '🍽️', budget: 0 },
          'Transporte': { color: '#3b82f6', icon: '🚗', budget: 0 },
          'Entretenimiento': { color: '#8b5cf6', icon: '🎬', budget: 0 },
          'Salud': { color: '#10b981', icon: '🏥', budget: 0 },
          'Educación': { color: '#f59e0b', icon: '📚', budget: 0 },
          'Ropa': { color: '#ec4899', icon: '👕', budget: 0 },
          'Hogar': { color: '#6b7280', icon: '🏠', budget: 0 },
          'Otros': { color: '#64748b', icon: '📦', budget: 0 }
        },
        notifications: {
          budgetAlert: 80, // Porcentaje para alerta
          enabled: true
        }
      },
      statistics: {
        totalIncomes: 0,
        totalExpenses: 0,
        totalTransactions: 0,
        averageWeeklyIncome: 0,
        averageWeeklyExpense: 0
      }
    }

    this.saveToStorage(initialData)
  }

  // Obtener todos los datos
  getAllData() {
    try {
      const data = localStorage.getItem(this.dbName)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('Error leyendo datos:', error)
      return null
    }
  }

  // Guardar datos en localStorage
  saveToStorage(data) {
    try {
      data.lastUpdated = new Date().toISOString()
      localStorage.setItem(this.dbName, JSON.stringify(data))
      
      // Crear backup
      this.createBackup(data)
      
      return true
    } catch (error) {
      console.error('Error guardando datos:', error)
      return false
    }
  }

  // Crear backup de los datos
  createBackup(data) {
    try {
      const backupKey = `${this.dbName}-backup-${new Date().toISOString().split('T')[0]}`
      localStorage.setItem(backupKey, JSON.stringify(data))
      
      // Limpiar backups antiguos (mantener solo 7 días)
      this.cleanOldBackups()
    } catch (error) {
      console.error('Error creando backup:', error)
    }
  }

  // Limpiar backups antiguos
  cleanOldBackups() {
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith(`${this.dbName}-backup-`)) {
        const dateStr = key.split('-').slice(-3).join('-')
        const backupDate = new Date(dateStr)
        
        if (backupDate < sevenDaysAgo) {
          localStorage.removeItem(key)
        }
      }
    }
  }

  // Obtener ingresos
  getIncomes() {
    const data = this.getAllData()
    return data ? data.incomes : []
  }

  // Obtener gastos
  getExpenses() {
    const data = this.getAllData()
    return data ? data.expenses : []
  }

  // Agregar ingreso
  addIncome(income) {
    const data = this.getAllData()
    if (!data) return false

    const newIncome = {
      ...income,
      id: this.generateId(),
      createdAt: new Date().toISOString()
    }

    data.incomes.push(newIncome)
    this.updateStatistics(data)
    
    return this.saveToStorage(data) ? newIncome : false
  }

  // Agregar gasto
  addExpense(expense) {
    const data = this.getAllData()
    if (!data) return false

    const newExpense = {
      ...expense,
      id: this.generateId(),
      createdAt: new Date().toISOString()
    }

    data.expenses.push(newExpense)
    this.updateStatistics(data)
    
    return this.saveToStorage(data) ? newExpense : false
  }

  // Eliminar ingreso
  deleteIncome(id) {
    const data = this.getAllData()
    if (!data) return false

    data.incomes = data.incomes.filter(income => income.id !== id)
    this.updateStatistics(data)
    
    return this.saveToStorage(data)
  }

  // Eliminar gasto
  deleteExpense(id) {
    const data = this.getAllData()
    if (!data) return false

    data.expenses = data.expenses.filter(expense => expense.id !== id)
    this.updateStatistics(data)
    
    return this.saveToStorage(data)
  }

  // Actualizar estadísticas
  updateStatistics(data) {
    const totalIncomes = data.incomes.reduce((sum, income) => sum + income.amount, 0)
    const totalExpenses = data.expenses.reduce((sum, expense) => sum + expense.amount, 0)
    
    data.statistics = {
      totalIncomes,
      totalExpenses,
      totalTransactions: data.incomes.length + data.expenses.length,
      averageWeeklyIncome: this.calculateWeeklyAverage(data.incomes),
      averageWeeklyExpense: this.calculateWeeklyAverage(data.expenses)
    }
  }

  // Calcular promedio semanal
  calculateWeeklyAverage(transactions) {
    if (transactions.length === 0) return 0
    
    const weeks = new Set()
    transactions.forEach(transaction => {
      const date = new Date(transaction.date)
      const weekStart = new Date(date)
      weekStart.setDate(date.getDate() - date.getDay() + 1) // Lunes
      weeks.add(weekStart.toISOString().split('T')[0])
    })
    
    const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0)
    return weeks.size > 0 ? totalAmount / weeks.size : 0
  }

  // Generar ID único
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  // Obtener configuración
  getSettings() {
    const data = this.getAllData()
    return data ? data.settings : null
  }

  // Actualizar configuración
  updateSettings(newSettings) {
    const data = this.getAllData()
    if (!data) return false

    data.settings = { ...data.settings, ...newSettings }
    return this.saveToStorage(data)
  }

  // Obtener estadísticas
  getStatistics() {
    const data = this.getAllData()
    return data ? data.statistics : null
  }

  // Exportar datos
  exportData() {
    const data = this.getAllData()
    if (!data) return null

    const exportData = {
      ...data,
      exportedAt: new Date().toISOString(),
      version: this.version
    }

    return JSON.stringify(exportData, null, 2)
  }

  // Importar datos
  importData(jsonData) {
    try {
      const importedData = JSON.parse(jsonData)
      
      // Validar estructura básica
      if (!importedData.incomes || !importedData.expenses) {
        throw new Error('Estructura de datos inválida')
      }

      // Crear backup antes de importar
      const currentData = this.getAllData()
      if (currentData) {
        this.createBackup(currentData)
      }

      // Importar datos
      importedData.lastUpdated = new Date().toISOString()
      this.updateStatistics(importedData)
      
      return this.saveToStorage(importedData)
    } catch (error) {
      console.error('Error importando datos:', error)
      return false
    }
  }

  // Limpiar todos los datos
  clearAllData() {
    try {
      localStorage.removeItem(this.dbName)
      this.createInitialDatabase()
      return true
    } catch (error) {
      console.error('Error limpiando datos:', error)
      return false
    }
  }

  // Obtener información de la base de datos
  getDatabaseInfo() {
    const data = this.getAllData()
    if (!data) return null

    return {
      version: data.version,
      createdAt: data.createdAt,
      lastUpdated: data.lastUpdated,
      totalIncomes: data.incomes.length,
      totalExpenses: data.expenses.length,
      totalTransactions: data.incomes.length + data.expenses.length,
      storageSize: JSON.stringify(data).length
    }
  }
}

// Crear instancia singleton
const database = new LocalDatabase()

export default database
