# 💰 Presupuesto Semanal

Una aplicación web moderna para gestionar tu presupuesto semanal de forma visual e intuitiva.

## 🚀 Características

- ✅ **Registro de ingresos y gastos** con categorías
- ✅ **Gráficos interactivos** (dona y barras)
- ✅ **Alertas de presupuesto** cuando te acercas al límite
- ✅ **Historial semanal** para comparar semanas
- ✅ **Datos persistentes** (localStorage)
- ✅ **Diseño responsive** para móvil y desktop
- ✅ **Navegación entre semanas** fácil

## 🛠️ Tecnologías

- **React 18** - Framework principal
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Estilos y diseño
- **Chart.js** - Gráficos interactivos
- **Lucide React** - Iconos modernos
- **date-fns** - Manipulación de fechas

## 🇨🇱 Configuración Chilena

- **Moneda**: Peso Chileno (CLP)
- **Formato de números**: Separador de miles con punto (1.000.000)
- **Fecha de creación**: 13 de septiembre de 2025
- **Localización**: Español de Chile (es-CL)

## 📦 Instalación

### Prerrequisitos
- Node.js (v18 o superior)
- npm o yarn

### Pasos

1. **Navegar al directorio del proyecto**
```bash
cd presupuesto-semanal
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en desarrollo**
```bash
npm run dev
```

4. **Construir para producción**
```bash
npm run build
```

## 🎯 Funcionalidades

### 📊 Dashboard Principal
- **Resumen visual** de ingresos, gastos y balance
- **Indicador de presupuesto** con porcentaje usado
- **Alertas automáticas** cuando superas el 80% del presupuesto

### 💵 Gestión de Transacciones
- **Formularios intuitivos** para agregar ingresos y gastos
- **Categorías predefinidas** con iconos (Comida, Transporte, etc.)
- **Validación de datos** en tiempo real
- **Eliminación fácil** de transacciones

### 📈 Visualizaciones
- **Gráfico de dona** - Distribución del presupuesto
- **Gráfico de barras** - Gastos por categoría
- **Barras de progreso** - Porcentaje usado por semana

### 📅 Historial Semanal
- **Navegación entre semanas** (anterior/siguiente)
- **Comparación visual** de 8 semanas
- **Indicadores de rendimiento** por semana

## 🎨 Diseño

### Colores
- **Verde** - Ingresos y balance positivo
- **Rojo** - Gastos y balance negativo
- **Azul** - Elementos de navegación
- **Gris** - Elementos neutros

### Categorías de Gastos
- 🍽️ **Comida** - Restaurantes, supermercado
- 🚗 **Transporte** - Gasolina, transporte público
- 🎬 **Entretenimiento** - Cine, juegos, salidas
- 🏥 **Salud** - Medicinas, consultas
- 📚 **Educación** - Cursos, libros
- 👕 **Ropa** - Ropa, zapatos
- 🏠 **Hogar** - Servicios, mantenimiento
- 📦 **Otros** - Gastos varios

## 💾 Sistema de Persistencia Avanzado

### 🗄️ Base de Datos Local JSON
Los datos se guardan automáticamente en una **base de datos JSON estructurada** en localStorage:

```json
{
  "version": "1.0",
  "createdAt": "2025-09-13T00:00:00.000Z",
  "lastUpdated": "2025-09-13T00:00:00.000Z",
  "incomes": [...],
  "expenses": [...],
  "settings": {
    "currency": "CLP",
    "categories": {...},
    "notifications": {...}
  },
  "statistics": {
    "totalIncomes": 0,
    "totalExpenses": 0,
    "totalTransactions": 0
  }
}
```

### 🔧 Características del Sistema
- ✅ **Guardado automático** en cada transacción
- ✅ **Backup diario** automático (7 días de respaldo)
- ✅ **Validación de datos** antes de guardar
- ✅ **Manejo de errores** robusto
- ✅ **Exportación/importación** JSON
- ✅ **Estadísticas automáticas**
- ✅ **Información de la base de datos**

### 📊 Funciones Disponibles
- **Exportar datos** - Descarga archivo JSON con todos los datos
- **Importar datos** - Carga archivo JSON para restaurar datos
- **Información de BD** - Muestra estadísticas y estado de la base de datos
- **Limpiar datos** - Elimina todos los datos (con confirmación)

## 🔧 Estructura del Proyecto

```
src/
├── components/
│   ├── IncomeForm.jsx      # Formulario de ingresos
│   ├── ExpenseForm.jsx     # Formulario de gastos
│   ├── BudgetChart.jsx     # Gráfico de dona
│   ├── ExpenseChart.jsx    # Gráfico de barras
│   ├── WeeklyHistory.jsx   # Historial semanal
│   └── DatabaseInfo.jsx    # Información de la base de datos
├── utils/
│   └── database.js         # Sistema de base de datos local
├── App.jsx                 # Componente principal
├── main.jsx               # Punto de entrada
└── index.css              # Estilos globales
```

## 🚀 Deploy

### Netlify (Recomendado)
1. Conecta tu repositorio a Netlify
2. Configura el build command: `npm run build`
3. Configura el publish directory: `dist`
4. Deploy automático en cada push

### Vercel
1. Conecta tu repositorio a Vercel
2. Deploy automático con configuración por defecto

## 📱 PWA (Progressive Web App)

Para convertir en PWA:
1. Agregar `vite-plugin-pwa`
2. Configurar manifest.json
3. Agregar service worker
4. Instalable en móviles

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🎯 Próximas Mejoras

- [ ] **Exportar datos** a Excel/PDF
- [ ] **Metas de ahorro** mensuales
- [ ] **Notificaciones** push
- [ ] **Categorías personalizables**
- [ ] **Múltiples monedas**
- [ ] **Sincronización en la nube**
- [ ] **Análisis de tendencias**
- [ ] **Presupuestos por categoría**
- [ ] **Host permanente**
 
## 📞 Soporte

Si tienes problemas o sugerencias, abre un issue en el repositorio.

---

¡Disfruta gestionando tu presupuesto! 💰✨
