// Configuración específica para Chile
export const chileConfig = {
  // Configuración de monedas
  currencies: {
    CLP: {
      code: 'CLP',
      symbol: '$',
      name: 'Peso Chileno',
      locale: 'es-CL',
      rate: 1 // Tasa base
    },
    USD: {
      code: 'USD',
      symbol: '$',
      name: 'Dólar Estadounidense',
      locale: 'en-US',
      rate: 909, // 1 USD = 909 CLP (precio directo del dólar)
      editable: true // Permite editar el precio
    }
  },
  
  // Moneda por defecto
  defaultCurrency: 'CLP',

  // Configuración de fechas
  date: {
    format: 'dd/MM/yyyy',
    locale: 'es-CL',
    weekStartsOn: 1, // Lunes
    creationDate: '2025-09-13T00:00:00.000Z'
  },

  // Configuración de números
  number: {
    locale: 'es-CL',
    decimalSeparator: ',',
    thousandsSeparator: '.',
    currencyFormat: (amount) => `$${amount.toLocaleString('es-CL')}`
  },

  // Categorías de gastos específicas para Chile
  categories: {
    'Comida': { 
      color: '#ef4444', 
      icon: '🍽️', 
      budget: 0,
      description: 'Supermercado, restaurantes, delivery'
    },
    'Transporte': { 
      color: '#3b82f6', 
      icon: '🚗', 
      budget: 0,
      description: 'Bencina, transporte público, Uber'
    },
    'Entretenimiento': { 
      color: '#8b5cf6', 
      icon: '🎬', 
      budget: 0,
      description: 'Cine, juegos, salidas'
    },
    'Salud': { 
      color: '#10b981', 
      icon: '🏥', 
      budget: 0,
      description: 'Farmacia, consultas médicas'
    },
    'Educación': { 
      color: '#f59e0b', 
      icon: '📚', 
      budget: 0,
      description: 'Cursos, libros, materiales'
    },
    'Ropa': { 
      color: '#ec4899', 
      icon: '👕', 
      budget: 0,
      description: 'Ropa, zapatos, accesorios'
    },
    'Hogar': { 
      color: '#6b7280', 
      icon: '🏠', 
      budget: 0,
      description: 'Servicios básicos, mantenimiento'
    },
    'Otros': { 
      color: '#64748b', 
      icon: '📦', 
      budget: 0,
      description: 'Gastos varios'
    }
  },

  // Configuración de notificaciones
  notifications: {
    budgetAlert: 80, // Porcentaje para alerta
    enabled: true,
    messages: {
      budgetWarning: '¡Atención! Has usado más del 80% de tu presupuesto semanal.',
      budgetExceeded: '¡Cuidado! Has superado tu presupuesto semanal.',
      dataSaved: 'Datos guardados correctamente.',
      dataExported: 'Datos exportados exitosamente.',
      dataImported: 'Datos importados correctamente.'
    }
  },

  // Configuración de la aplicación
  app: {
    name: 'Presupuesto Semanal Chile',
    version: '1.0.0',
    description: 'Sistema de gestión de presupuesto semanal para Chile',
    author: 'Desarrollado para Chile',
    country: 'Chile',
    language: 'Español'
  }
}

// Funciones de utilidad para Chile
export const chileUtils = {
  // Formatear moneda chilena
  formatCurrency: (amount) => {
    return `$${amount.toLocaleString('es-CL')}`
  },

  // Formatear fecha chilena
  formatDate: (date) => {
    return new Date(date).toLocaleDateString('es-CL')
  },

  // Formatear número chileno
  formatNumber: (number) => {
    return number.toLocaleString('es-CL')
  },

  // Obtener nombre del mes en español
  getMonthName: (date) => {
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ]
    return months[new Date(date).getMonth()]
  },

  // Obtener nombre del día en español
  getDayName: (date) => {
    const days = [
      'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
    ]
    return days[new Date(date).getDay()]
  },

  // Verificar si una fecha está en una semana específica
  isDateInWeek: (date, weekStart, weekEnd) => {
    const checkDate = typeof date === 'string' ? chileUtils.parseDate(date) : new Date(date)
    checkDate.setHours(0, 0, 0, 0)
    return checkDate >= weekStart && checkDate <= weekEnd
  },

  // Obtener el inicio de la semana (lunes)
  getWeekStart: (date) => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day + (day === 0 ? -6 : 1) // Ajustar cuando es domingo
    const weekStart = new Date(d.setDate(diff))
    weekStart.setHours(0, 0, 0, 0)
    return weekStart
  },

  // Obtener el fin de la semana (domingo)
  getWeekEnd: (date) => {
    const weekStart = chileUtils.getWeekStart(date)
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 6)
    weekEnd.setHours(23, 59, 59, 999)
    return weekEnd
  },

  // Obtener la fecha actual en formato local (sin problemas de zona horaria)
  getCurrentDate: () => {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // Convertir fecha de string a Date sin problemas de zona horaria
  parseDate: (dateString) => {
    const [year, month, day] = dateString.split('-').map(Number)
    return new Date(year, month - 1, day)
  },

  // Formatear fecha para input de tipo date
  formatDateForInput: (date) => {
    if (typeof date === 'string') {
      return date
    }
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // Obtener zona horaria del dispositivo
  getTimezone: () => {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  },

  // Obtener fecha actual con zona horaria local
  getCurrentDateWithTimezone: () => {
    const now = new Date()
    const timezone = chileUtils.getTimezone()
    const localDate = new Date(now.toLocaleString("en-US", {timeZone: timezone}))
    
    const year = localDate.getFullYear()
    const month = String(localDate.getMonth() + 1).padStart(2, '0')
    const day = String(localDate.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // Convertir moneda
  convertCurrency: (amount, fromCurrency, toCurrency) => {
    if (fromCurrency === toCurrency) return amount
    
    const dollarRate = chileUtils.getDollarRate() // 909 (1 USD = 909 CLP)
    
    // Si estamos convirtiendo desde CLP a USD
    if (fromCurrency === 'CLP' && toCurrency === 'USD') {
      return amount / dollarRate // 1000 CLP / 909 = 1.1 USD
    }
    
    // Si estamos convirtiendo desde USD a CLP
    if (fromCurrency === 'USD' && toCurrency === 'CLP') {
      return amount * dollarRate // 1 USD * 909 = 909 CLP
    }
    
    return amount
  },

  // Formatear moneda según la configuración
  formatCurrency: (amount, currencyCode = 'CLP') => {
    const currency = chileConfig.currencies[currencyCode]
    if (!currency) return `$${amount.toLocaleString()}`
    
    // Para USD, usar formato específico
    if (currencyCode === 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount)
    }
    
    // Para CLP, usar formato chileno
    if (currencyCode === 'CLP') {
      return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(amount)
    }
    
    return `$${amount.toLocaleString()}`
  },

  // Obtener símbolo de moneda
  getCurrencySymbol: (currencyCode) => {
    return chileConfig.currencies[currencyCode]?.symbol || '$'
  },

  // Obtener nombre de moneda
  getCurrencyName: (currencyCode) => {
    return chileConfig.currencies[currencyCode]?.name || 'Moneda'
  },

  // Actualizar precio del dólar
  updateDollarRate: (newRate) => {
    if (chileConfig.currencies.USD) {
      chileConfig.currencies.USD.rate = newRate
      return true
    }
    return false
  },

  // Obtener precio actual del dólar (1 USD = X CLP)
  getDollarRate: () => {
    return chileConfig.currencies.USD?.rate || 909
  },

  // Convertir de USD a CLP
  usdToClp: (usdAmount) => {
    const rate = chileUtils.getDollarRate() // 1 USD = 909 CLP
    return usdAmount * rate // 1 USD * 909 = 909 CLP
  },

  // Convertir de CLP a USD
  clpToUsd: (clpAmount) => {
    const rate = chileUtils.getDollarRate() // 1 USD = 909 CLP
    return clpAmount / rate // 1000 CLP / 909 = 1.1 USD
  },

  // Función de debug para verificar conversiones
  debugConversions: () => {
    const rate = chileUtils.getDollarRate()
    console.log('=== DEBUG CONVERSIONES ===')
    console.log(`Precio del dólar: 1 USD = ${rate} CLP`)
    console.log(`1 USD = ${rate} CLP`)
    console.log(`1 CLP = ${(1/rate).toFixed(4)} USD`)
    console.log(`1000 CLP = ${chileUtils.clpToUsd(1000).toFixed(2)} USD`)
    console.log(`1 USD = ${chileUtils.usdToClp(1)} CLP`)
    console.log('========================')
  }
}

export default chileConfig
