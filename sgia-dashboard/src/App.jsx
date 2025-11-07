import { useState, lazy, Suspense } from 'react'
import { BarChart3, FileText, Users, Settings, Bell, Search, Activity, TrendingUp, Clock, Target, AlertTriangle, CheckCircle2, Shield, Edit2, Save, X } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import { Badge } from './components/ui/badge'
import { Progress } from './components/ui/progress'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog'
import { Input } from './components/ui/input'
import { Label } from './components/ui/label'
import { Button } from './components/ui/button'

// Lazy load de gráficos
const LineChart = lazy(() => import('recharts').then(module => ({ default: module.LineChart })))
const Line = lazy(() => import('recharts').then(module => ({ default: module.Line })))
const BarChart = lazy(() => import('recharts').then(module => ({ default: module.BarChart })))
const Bar = lazy(() => import('recharts').then(module => ({ default: module.Bar })))
const XAxis = lazy(() => import('recharts').then(module => ({ default: module.XAxis })))
const YAxis = lazy(() => import('recharts').then(module => ({ default: module.YAxis })))
const CartesianGrid = lazy(() => import('recharts').then(module => ({ default: module.CartesianGrid })))
const Tooltip = lazy(() => import('recharts').then(module => ({ default: module.Tooltip })))
const ResponsiveContainer = lazy(() => import('recharts').then(module => ({ default: module.ResponsiveContainer })))
const Legend = lazy(() => import('recharts').then(module => ({ default: module.Legend })))

function App() {
  // Estados editables para KPIs
  const [kpis, setKpis] = useState({
    uptime: 99.8,
    accuracy: 96.2,
    f1Score: 0.94,
    responseTime: 45,
    incidents: 0,
    bias: 2.1,
    risksCovered: 85,
    trainedTeam: 78,
    objectives: 92
  })

  // Estado para edición inline
  const [editingKpi, setEditingKpi] = useState(null)
  const [tempValue, setTempValue] = useState('')

  // Datos históricos editables
  const [performanceData, setPerformanceData] = useState([
    { month: 'Ene', accuracy: 94.5, bias: 2.8, uptime: 98.5 },
    { month: 'Feb', accuracy: 95.1, bias: 2.5, uptime: 99.1 },
    { month: 'Mar', accuracy: 95.8, bias: 2.2, uptime: 99.3 },
    { month: 'Abr', accuracy: 96.2, bias: 1.8, uptime: 99.7 },
  ])

  const [incidentsData, setIncidentsData] = useState([
    { mes: 'Ene', incidentes: 3, resueltos: 3 },
    { mes: 'Feb', incidentes: 2, resueltos: 2 },
    { mes: 'Mar', incidentes: 1, resueltos: 1 },
    { mes: 'Abr', incidentes: 0, resueltos: 0 },
  ])

  // Requisitos editables
  const [requisitos, setRequisitos] = useState([
    {
      id: 1,
      nombre: 'Contexto de la organización',
      descripcion: 'Identificar factores internos/externos, alcance y partes interesadas',
      implementacion: 'Levantamiento de contexto: objetivos científicos, restricciones éticas, fuentes de datos geoespaciales',
      indicadores: 'Acta publicada (sí/no); nº partes interesadas; riesgos identificados',
      responsable: 'Comité SGIA',
      frecuencia: 'Anual',
      estado: 'Completado',
      progreso: 100
    },
    {
      id: 2,
      nombre: 'Liderazgo y compromiso',
      descripcion: 'Política SGIA, roles, recursos y liderazgo visible',
      implementacion: 'Política de IA responsable; roles asignados (Encargado SGIA, Dueño de Datos, Oficial Ético)',
      indicadores: 'Política firmada; % roles cubiertos; horas dedicadas',
      responsable: 'Líder académico',
      frecuencia: 'Semestral',
      estado: 'En progreso',
      progreso: 85
    },
    {
      id: 3,
      nombre: 'Planificación',
      descripcion: 'Gestión de riesgos y oportunidades; objetivos y métricas',
      implementacion: 'Matriz de riesgos MAGERIT/NIST; objetivos (accuracy≥95%, sesgo≤3%, uptime≥99%)',
      indicadores: '% riesgos con plan; cumplimiento objetivos trimestrales',
      responsable: 'Data Lead',
      frecuencia: 'Trimestral',
      estado: 'En progreso',
      progreso: 75
    },
    {
      id: 4,
      nombre: 'Soporte',
      descripcion: 'Competencias, formación, comunicación y control documental',
      implementacion: 'Plan de formación en ética de IA, privacidad, MLOps',
      indicadores: '% equipo formado; nº comunicaciones/mes; % documentos',
      responsable: 'PM',
      frecuencia: 'Mensual',
      estado: 'En progreso',
      progreso: 78
    },
    {
      id: 5,
      nombre: 'Operación',
      descripcion: 'Procesos de ciclo de vida de IA seguros y trazables',
      implementacion: 'Pipeline MLOps con controles de calidad, trazabilidad, explainability',
      indicadores: '% pipelines validados; drift detectado/resuelto',
      responsable: 'MLOps Lead',
      frecuencia: 'Continuo',
      estado: 'En progreso',
      progreso: 65
    },
    {
      id: 6,
      nombre: 'Evaluación del desempeño',
      descripcion: 'Mediciones, auditorías internas, análisis de incidentes',
      implementacion: 'Tablero SGIA con métricas; auditoría semestral; post-mortem',
      indicadores: '% KPIs verdes; hallazgos por auditoría',
      responsable: 'PMO / Auditor',
      frecuencia: 'Semestral',
      estado: 'Planificado',
      progreso: 40
    },
    {
      id: 7,
      nombre: 'Mejora continua',
      descripcion: 'Corrección de desviaciones y optimización del sistema',
      implementacion: 'CAPA; retro de sprint; actualización de controles',
      indicadores: '% acciones cerradas; tiempo medio de mejora',
      responsable: 'Comité SGIA',
      frecuencia: 'Mensual',
      estado: 'Planificado',
      progreso: 30
    }
  ])

  // Fases editables
  const [fases, setFases] = useState([
    {
      fase: 'F1 – Preparar',
      actividades: 'Contexto y alcance; Política SGIA; RACI; Mapa de stakeholders',
      entregables: 'Documento de Contexto; Política; RACI',
      responsable: 'PM / Comité SGIA',
      fecha: 'Semana 1–2',
      progreso: 100
    },
    {
      fase: 'F2 – Diseñar',
      actividades: 'Objetivos y KPIs; matriz de riesgos; blueprint MLOps',
      entregables: 'OKRs/KPIs; Matriz de riesgos; Blueprint',
      responsable: 'Tech Lead / Ética',
      fecha: 'Fin semana 3',
      progreso: 75
    },
    {
      fase: 'F3 – Implementar',
      actividades: 'Pipelines; controles; documentación',
      entregables: 'Data/Model cards; CI/CD; Checklists',
      responsable: 'MLOps / Data Lead',
      fecha: 'Semana 8',
      progreso: 45
    },
    {
      fase: 'F4 – Operar',
      actividades: 'Monitor KPIs; auditoría; CAPA',
      entregables: 'BSC SGIA; Informe auditoría; CAPA',
      responsable: 'PMO / Auditor',
      fecha: 'Continuo',
      progreso: 20
    }
  ])

  const raci = [
    { actividad: 'Política SGIA', R: 'Dirección', A: 'Líder SGIA', C: 'Ética / Legal', I: 'Todo el equipo' },
    { actividad: 'Matriz de riesgos', R: 'Líder SGIA', A: 'Riesgos', C: 'Tech Lead / Ética', I: 'Dirección' },
    { actividad: 'Pipeline MLOps', R: 'Tech Lead', A: 'MLOps', C: 'Data Lead', I: 'PM' },
    { actividad: 'Auditoría interna', R: 'PMO/Auditor', A: 'Dirección', C: 'Tech Lead', I: 'Equipo' }
  ]

  // Funciones de edición
  const handleEditKpi = (kpiName, currentValue) => {
    setEditingKpi(kpiName)
    setTempValue(currentValue.toString())
  }

  const handleSaveKpi = (kpiName) => {
    const numValue = parseFloat(tempValue)
    if (!isNaN(numValue)) {
      setKpis(prev => ({ ...prev, [kpiName]: numValue }))
    }
    setEditingKpi(null)
  }

  const handleCancelEdit = () => {
    setEditingKpi(null)
    setTempValue('')
  }

  const updateRequisitoProgreso = (id, newProgreso) => {
    setRequisitos(prev => prev.map(req => 
      req.id === id ? { ...req, progreso: Math.min(100, Math.max(0, newProgreso)) } : req
    ))
  }

  const updateFaseProgreso = (index, newProgreso) => {
    setFases(prev => prev.map((fase, i) => 
      i === index ? { ...fase, progreso: Math.min(100, Math.max(0, newProgreso)) } : fase
    ))
  }

  const getStatusBadge = (estado) => {
    switch (estado) {
      case 'Completado':
        return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Completado</Badge>
      case 'En progreso':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">En progreso</Badge>
      case 'Planificado':
        return <Badge className="bg-slate-500/20 text-slate-400 border-slate-500/30">Planificado</Badge>
      default:
        return <Badge variant="outline">{estado}</Badge>
    }
  }

  // Componente de KPI Card editable con estilos corregidos
  const EditableKpiCard = ({ title, value, unit = '%', icon: Icon, color, badge, kpiName }) => {
    const isEditing = editingKpi === kpiName

    // Mapeo de colores con clases completas de Tailwind
    const colorStyles = {
      emerald: {
        gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
        iconColor: 'text-emerald-400',
        iconBg: 'bg-emerald-500/10',
        badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
      },
      blue: {
        gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
        iconColor: 'text-blue-400',
        iconBg: 'bg-blue-500/10',
        badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      },
      purple: {
        gradient: 'from-purple-500/20 via-violet-500/10 to-transparent',
        iconColor: 'text-purple-400',
        iconBg: 'bg-purple-500/10',
        badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
      },
      cyan: {
        gradient: 'from-cyan-500/20 via-sky-500/10 to-transparent',
        iconColor: 'text-cyan-400',
        iconBg: 'bg-cyan-500/10',
        badgeColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
      },
      yellow: {
        gradient: 'from-yellow-500/20 via-amber-500/10 to-transparent',
        iconColor: 'text-yellow-400',
        iconBg: 'bg-yellow-500/10',
        badgeColor: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      },
      amber: {
        gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
        iconColor: 'text-amber-400',
        iconBg: 'bg-amber-500/10',
        badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
      },
      green: {
        gradient: 'from-green-500/20 via-emerald-500/10 to-transparent',
        iconColor: 'text-green-400',
        iconBg: 'bg-green-500/10',
        badgeColor: 'bg-green-500/20 text-green-400 border-green-500/30'
      }
    }

    const styles = colorStyles[color] || colorStyles.blue

    return (
      <Card className="relative overflow-hidden bg-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 group hover:scale-[1.02] shadow-lg hover:shadow-2xl">
        <div className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
        <CardContent className="p-6 relative z-10">
          <div className="flex items-start justify-between mb-6">
            <div className={`p-3.5 ${styles.iconBg} rounded-2xl backdrop-blur-sm border border-white/5 group-hover:scale-110 transition-transform duration-300`}>
              <Icon className={`w-7 h-7 ${styles.iconColor}`} />
            </div>
            <div className="flex items-center gap-2">
              {badge && (
                <Badge className={`${styles.badgeColor} text-xs px-3 py-1 rounded-full font-semibold border shadow-lg`}>
                  {badge}
                </Badge>
              )}
              <button
                onClick={() => handleEditKpi(kpiName, value)}
                className="opacity-0 group-hover:opacity-100 transition-all p-2 hover:bg-white/10 rounded-xl backdrop-blur-sm border border-white/5"
              >
                <Edit2 className="w-4 h-4 text-slate-300" />
              </button>
            </div>
          </div>
          <div className="space-y-3">
            {isEditing ? (
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  className="text-4xl font-bold h-auto bg-slate-900/50 backdrop-blur-sm border-white/20 text-white shadow-lg"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveKpi(kpiName)
                    if (e.key === 'Escape') handleCancelEdit()
                  }}
                />
                <div className="flex gap-1.5">
                  <button
                    onClick={() => handleSaveKpi(kpiName)}
                    className="p-2.5 bg-green-500/20 hover:bg-green-500/30 rounded-xl transition-all backdrop-blur-sm border border-green-500/30"
                  >
                    <Save className="w-4 h-4 text-green-400" />
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="p-2.5 bg-red-500/20 hover:bg-red-500/30 rounded-xl transition-all backdrop-blur-sm border border-red-500/30"
                  >
                    <X className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            ) : (
              <h3 className="text-5xl font-bold bg-gradient-to-br from-white to-slate-300 bg-clip-text text-transparent cursor-pointer group-hover:scale-105 transition-transform" onClick={() => handleEditKpi(kpiName, value)}>
                {value}{unit}
              </h3>
            )}
            <p className="text-slate-400 text-sm font-medium">{title}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      {/* Animated background effects - simplificado */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-50">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/60 border-b border-white/5 shadow-2xl">
        <div className="container mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition"></div>
                  <div className="relative w-12 h-12 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-2xl">
                    <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-purple-200">SG</span>
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-200 to-fuchsia-200 bg-clip-text text-transparent">
                    SGIA Dashboard
                  </h1>
                  <p className="text-sm text-slate-400 font-medium">Sistema de Gestión de IA · ISO 42001</p>
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <nav className="flex items-center gap-1 bg-slate-800/40 backdrop-blur-sm rounded-2xl p-1.5 border border-white/5">
                <a href="#" className="px-5 py-2.5 bg-gradient-to-br from-purple-600 to-violet-600 text-white font-medium rounded-xl shadow-lg shadow-purple-500/25 transition-all hover:shadow-xl hover:shadow-purple-500/40 hover:scale-105">
                  Inicio
                </a>
                <a href="#" className="px-5 py-2.5 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all">Modelos</a>
                <a href="#" className="px-5 py-2.5 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all">Datos</a>
                <a href="#" className="px-5 py-2.5 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all">Seguridad</a>
                <a href="#" className="px-5 py-2.5 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all">Reportes</a>
              </nav>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Buscar en el sistema..." 
                    className="bg-slate-800/40 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2.5 pl-11 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 w-72 transition-all"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                </div>
                <button className="relative p-2.5 hover:bg-white/5 rounded-xl transition-all group">
                  <Bell className="w-5 h-5 text-slate-400 group-hover:text-white transition" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-br from-red-500 to-pink-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></span>
                </button>
                <button className="p-2.5 hover:bg-white/5 rounded-xl transition-all group">
                  <Settings className="w-5 h-5 text-slate-400 group-hover:text-white transition group-hover:rotate-90 duration-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-8 py-8 relative z-10">
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="bg-slate-800/40 backdrop-blur-xl border border-white/10 p-1.5 mb-10 rounded-2xl shadow-2xl">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-violet-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/30 rounded-xl transition-all">
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="requisitos" className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-violet-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/30 rounded-xl transition-all">
              <FileText className="w-4 h-4 mr-2" />
              Requisitos ISO 42001
            </TabsTrigger>
            <TabsTrigger value="plan" className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-violet-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/30 rounded-xl transition-all">
              <Clock className="w-4 h-4 mr-2" />
              Plan Implementación
            </TabsTrigger>
            <TabsTrigger value="raci" className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-violet-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/30 rounded-xl transition-all">
              <Users className="w-4 h-4 mr-2" />
              Matriz RACI
            </TabsTrigger>
            <TabsTrigger value="politica" className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-violet-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/30 rounded-xl transition-all">
              <Shield className="w-4 h-4 mr-2" />
              Política
            </TabsTrigger>
          </TabsList>

          {/* DASHBOARD TAB */}
          <TabsContent value="dashboard" className="space-y-10 animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-fuchsia-200 bg-clip-text text-transparent mb-2">
                  KPIs Principales
                </h2>
                <p className="text-slate-400">Monitoreo en tiempo real del sistema de gestión</p>
              </div>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-5 py-2.5 text-sm backdrop-blur-sm shadow-lg">
                <Edit2 className="w-4 h-4 mr-2" />
                Haz clic para editar
              </Badge>
            </div>

            {/* KPIs Principales - Grid 3x2 */}
            <div className="grid gap-6 md:grid-cols-3">
              <EditableKpiCard
                title="Disponibilidad"
                value={kpis.uptime}
                unit="%"
                icon={CheckCircle2}
                color="emerald"
                badge="+0.3%"
                kpiName="uptime"
              />
              <EditableKpiCard
                title="Accuracy del Modelo"
                value={kpis.accuracy}
                unit="%"
                icon={Activity}
                color="blue"
                badge="+1.2%"
                kpiName="accuracy"
              />
              <EditableKpiCard
                title="F1 Score"
                value={kpis.f1Score}
                unit=""
                icon={TrendingUp}
                color="purple"
                badge="+0.04"
                kpiName="f1Score"
              />
              <EditableKpiCard
                title="Tiempo de Respuesta"
                value={kpis.responseTime}
                unit=" min"
                icon={Clock}
                color="cyan"
                badge="-15 min"
                kpiName="responseTime"
              />
              <EditableKpiCard
                title="Incidentes Críticos"
                value={kpis.incidents}
                unit=""
                icon={AlertTriangle}
                color="yellow"
                kpiName="incidents"
              />
              <EditableKpiCard
                title="Sesgo del Modelo"
                value={kpis.bias}
                unit="%"
                icon={Target}
                color="amber"
                badge="+0.5%"
                kpiName="bias"
              />
            </div>

            {/* Gráficos */}
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="bg-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="text-white text-xl font-bold">Tendencia de Métricas</CardTitle>
                  <CardDescription className="text-slate-400">Evolución mensual de KPIs principales</CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <Suspense fallback={<div className="h-[320px] flex items-center justify-center text-slate-400">Cargando gráfico...</div>}>
                    <ResponsiveContainer width="100%" height={320}>
                      <LineChart data={performanceData}>
                        <defs>
                          <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorUptime" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                        <XAxis dataKey="month" stroke="#94a3b8" style={{ fontSize: '12px' }} />
                        <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                            border: '1px solid rgba(148, 163, 184, 0.2)', 
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)',
                            padding: '12px'
                          }}
                          labelStyle={{ color: '#e2e8f0', fontWeight: 'bold', marginBottom: '8px' }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                        <Line 
                          type="monotone" 
                          dataKey="accuracy" 
                          stroke="#3b82f6" 
                          strokeWidth={3} 
                          name="Accuracy (%)" 
                          dot={{ fill: '#3b82f6', r: 5 }}
                          activeDot={{ r: 7, fill: '#3b82f6' }}
                          fillOpacity={1}
                          fill="url(#colorAccuracy)"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="uptime" 
                          stroke="#10b981" 
                          strokeWidth={3} 
                          name="Uptime (%)" 
                          dot={{ fill: '#10b981', r: 5 }}
                          activeDot={{ r: 7, fill: '#10b981' }}
                          fillOpacity={1}
                          fill="url(#colorUptime)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Suspense>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="text-white text-xl font-bold">Incidentes Mensuales</CardTitle>
                  <CardDescription className="text-slate-400">Registro y resolución de incidentes</CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <Suspense fallback={<div className="h-[320px] flex items-center justify-center text-slate-400">Cargando gráfico...</div>}>
                    <ResponsiveContainer width="100%" height={320}>
                      <BarChart data={incidentsData}>
                        <defs>
                          <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.3}/>
                          </linearGradient>
                          <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.3}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                        <XAxis dataKey="mes" stroke="#94a3b8" style={{ fontSize: '12px' }} />
                        <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                            border: '1px solid rgba(148, 163, 184, 0.2)', 
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)',
                            padding: '12px'
                          }}
                          labelStyle={{ color: '#e2e8f0', fontWeight: 'bold', marginBottom: '8px' }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                        <Bar 
                          dataKey="incidentes" 
                          fill="url(#colorIncidents)" 
                          name="Incidentes" 
                          radius={[8, 8, 0, 0]}
                        />
                        <Bar 
                          dataKey="resueltos" 
                          fill="url(#colorResolved)" 
                          name="Resueltos" 
                          radius={[8, 8, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </Suspense>
                </CardContent>
              </Card>
            </div>

            {/* Métricas Adicionales */}
            <div className="grid gap-6 md:grid-cols-3">
              <EditableKpiCard
                title="Riesgos con Plan"
                value={kpis.risksCovered}
                unit="%"
                icon={Shield}
                color="blue"
                kpiName="risksCovered"
              />
              <EditableKpiCard
                title="Equipo Formado"
                value={kpis.trainedTeam}
                unit="%"
                icon={Users}
                color="green"
                kpiName="trainedTeam"
              />
              <EditableKpiCard
                title="Cumplimiento Objetivos"
                value={kpis.objectives}
                unit="%"
                icon={Target}
                color="purple"
                kpiName="objectives"
              />
            </div>
          </TabsContent>

          {/* REQUISITOS ISO 42001 TAB */}
          <TabsContent value="requisitos" className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent mb-2">
                  Requisitos ISO/IEC 42001
                </h2>
                <p className="text-slate-400">Sistema de Gestión de IA - 7 Requisitos Principales</p>
              </div>
              <Badge className="text-lg px-6 py-3 bg-gradient-to-br from-purple-600 to-violet-600 text-white border-0 shadow-2xl shadow-purple-500/30">
                {requisitos.filter(r => r.estado === 'Completado').length}/{requisitos.length} Completados
              </Badge>
            </div>

            <div className="grid gap-6">
              {requisitos.map((req, index) => (
                <Card 
                  key={req.id} 
                  className="bg-slate-800/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl hover:shadow-2xl group overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <CardHeader className="pb-4 relative z-10">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="font-mono text-purple-400 border-purple-500/50 bg-purple-500/10 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold">
                              REQ-{req.id}
                            </Badge>
                            <CardTitle className="text-2xl text-white font-bold">{req.nombre}</CardTitle>
                          </div>
                          {getStatusBadge(req.estado)}
                        </div>
                        <CardDescription className="text-slate-300 text-base leading-relaxed">{req.descripcion}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3 p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                        <p className="text-sm font-bold text-purple-400 uppercase tracking-wide flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                          Implementación
                        </p>
                        <p className="text-sm text-slate-300 leading-relaxed">{req.implementacion}</p>
                      </div>
                      <div className="space-y-3 p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                        <p className="text-sm font-bold text-cyan-400 uppercase tracking-wide flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                          Indicadores
                        </p>
                        <p className="text-sm text-slate-300 leading-relaxed">{req.indicadores}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-5 border-t border-white/5">
                      <div className="flex gap-8 text-sm">
                        <span className="text-slate-400 flex items-center gap-2">
                          <Users className="w-4 h-4 text-purple-400" />
                          <strong className="text-slate-200">Responsable:</strong> {req.responsable}
                        </span>
                        <span className="text-slate-400 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-cyan-400" />
                          <strong className="text-slate-200">Frecuencia:</strong> {req.frecuencia}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 min-w-[280px]">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={req.progreso}
                          onChange={(e) => updateRequisitoProgreso(req.id, parseInt(e.target.value))}
                          className="flex-1 h-2.5 bg-slate-700/50 rounded-full appearance-none cursor-pointer slider backdrop-blur-sm border border-white/5"
                        />
                        <input
                          type="number"
                          value={req.progreso}
                          onChange={(e) => updateRequisitoProgreso(req.id, parseInt(e.target.value))}
                          className="w-16 bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-lg px-2 py-1.5 text-sm text-white text-center font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                          min="0"
                          max="100"
                        />
                        <span className="text-sm font-bold text-white">%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* PLAN DE IMPLEMENTACIÓN TAB */}
          <TabsContent value="plan" className="space-y-8 animate-in fade-in duration-500">
            <div className="mb-8">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent mb-2">
                Plan de Implementación
              </h2>
              <p className="text-slate-400">Roadmap de 4 fases para el SGIA</p>
            </div>

            <div className="grid gap-6">
              {fases.map((fase, index) => (
                <Card 
                  key={index} 
                  className={`bg-slate-800/40 backdrop-blur-xl border transition-all duration-300 shadow-xl hover:shadow-2xl group overflow-hidden ${
                    fase.progreso === 100 
                      ? 'border-emerald-500/50 hover:border-emerald-500/70' 
                      : 'border-white/10 hover:border-white/20'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${
                    fase.progreso === 100 
                      ? 'from-emerald-500/10 via-transparent to-teal-500/10' 
                      : 'from-blue-500/5 via-transparent to-indigo-500/5'
                  } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  <CardHeader className="pb-4 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-5">
                        <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-white text-2xl shadow-2xl ${
                          fase.progreso === 100 
                            ? 'bg-gradient-to-br from-emerald-500 to-teal-600' 
                            : 'bg-gradient-to-br from-blue-500 to-indigo-600'
                        }`}>
                          <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl"></div>
                          <span className="relative z-10">F{index + 1}</span>
                        </div>
                        <div>
                          <CardTitle className="text-2xl text-white font-bold mb-1">{fase.fase}</CardTitle>
                          <CardDescription className="text-slate-300 text-base flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {fase.fecha}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge className={`text-base px-5 py-2.5 font-bold shadow-lg ${
                        fase.progreso === 100 
                          ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-emerald-500/30' 
                          : 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0 shadow-blue-500/30'
                      }`}>
                        {fase.progreso}% Completo
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3 p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                        <p className="text-sm font-bold text-blue-400 uppercase tracking-wide flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                          Actividades
                        </p>
                        <p className="text-sm text-slate-300 leading-relaxed">{fase.actividades}</p>
                      </div>
                      <div className="space-y-3 p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                        <p className="text-sm font-bold text-purple-400 uppercase tracking-wide flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                          Entregables
                        </p>
                        <p className="text-sm text-slate-300 leading-relaxed">{fase.entregables}</p>
                      </div>
                    </div>
                    <div className="space-y-4 p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                      <p className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                        <Users className="w-4 h-4 text-indigo-400" />
                        Responsable: <span className="text-white">{fase.responsable}</span>
                      </p>
                      <div className="flex items-center gap-4">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={fase.progreso}
                          onChange={(e) => updateFaseProgreso(index, parseInt(e.target.value))}
                          className="flex-1 h-3 bg-slate-700/50 rounded-full appearance-none cursor-pointer slider backdrop-blur-sm border border-white/5"
                        />
                        <input
                          type="number"
                          value={fase.progreso}
                          onChange={(e) => updateFaseProgreso(index, parseInt(e.target.value))}
                          className="w-16 bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-lg px-2 py-2 text-sm text-white text-center font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                          min="0"
                          max="100"
                        />
                        <span className="text-sm font-bold text-white">%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* MATRIZ RACI TAB */}
          <TabsContent value="raci" className="space-y-8 animate-in fade-in duration-500">
            <div className="mb-8">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-pink-200 to-purple-200 bg-clip-text text-transparent mb-2">
                Matriz RACI
              </h2>
              <p className="text-slate-400">Responsabilidades y roles en actividades clave</p>
            </div>

            <Card className="bg-slate-800/40 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10">
                <div className="flex flex-wrap gap-3 text-sm">
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/50 text-base px-5 py-2.5 backdrop-blur-sm shadow-lg">
                    <strong className="mr-2">R</strong> Responsable
                  </Badge>
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50 text-base px-5 py-2.5 backdrop-blur-sm shadow-lg">
                    <strong className="mr-2">A</strong> Aprobador
                  </Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/50 text-base px-5 py-2.5 backdrop-blur-sm shadow-lg">
                    <strong className="mr-2">C</strong> Consultado
                  </Badge>
                  <Badge className="bg-slate-500/20 text-slate-300 border-slate-500/50 text-base px-5 py-2.5 backdrop-blur-sm shadow-lg">
                    <strong className="mr-2">I</strong> Informado
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="rounded-2xl border border-white/10 overflow-hidden backdrop-blur-sm bg-slate-900/30">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10 bg-gradient-to-r from-slate-900/80 to-slate-800/80">
                        <th className="p-6 text-left font-bold text-white text-base">Actividad</th>
                        <th className="p-6 text-center font-bold text-purple-400 text-base">R</th>
                        <th className="p-6 text-center font-bold text-blue-400 text-base">A</th>
                        <th className="p-6 text-center font-bold text-cyan-400 text-base">C</th>
                        <th className="p-6 text-center font-bold text-slate-400 text-base">I</th>
                      </tr>
                    </thead>
                    <tbody>
                      {raci.map((item, index) => (
                        <tr 
                          key={index} 
                          className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-all duration-200 group/row"
                        >
                          <td className="p-6 font-semibold text-white text-base group-hover/row:text-purple-300 transition-colors">
                            {item.actividad}
                          </td>
                          <td className="p-6 text-center text-slate-200 text-base">{item.R}</td>
                          <td className="p-6 text-center text-slate-200 text-base">{item.A}</td>
                          <td className="p-6 text-center text-slate-200 text-base">{item.C}</td>
                          <td className="p-6 text-center text-slate-200 text-base">{item.I}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* POLÍTICA TAB */}
          <TabsContent value="politica" className="space-y-8 animate-in fade-in duration-500">
            <div className="mb-8">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-emerald-200 to-teal-200 bg-clip-text text-transparent mb-2">
                Política SGIA
              </h2>
              <p className="text-slate-400">Compromiso con IA Responsable y Ética</p>
            </div>

            <Card className="bg-slate-800/40 backdrop-blur-xl border border-white/10 shadow-2xl group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10">
                <CardTitle className="text-white text-2xl font-bold flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  Declaración de Política
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-base leading-relaxed text-slate-200 bg-slate-900/30 p-6 rounded-xl border border-white/5 backdrop-blur-sm">
                  Nos comprometemos a desarrollar y operar modelos de IA de forma <strong className="text-white">ética, segura, explicable y conforme a la ley</strong>. 
                  Protegemos los datos geoespaciales, evaluamos y mitigamos riesgos (sesgo, privacidad, seguridad y seguridad del modelo), 
                  medimos desempeño y mejoramos continuamente. Asignamos roles y recursos, cumplimos con MinTIC y normas aplicables, 
                  y mantenemos evidencia de todas las decisiones del ciclo de vida de IA.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border border-white/10 shadow-2xl group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10">
                <CardTitle className="text-white text-2xl font-bold flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  Información de Aprobación
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                    <p className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                      Aprobada por
                    </p>
                    <p className="text-lg text-white font-semibold">Dirección del proyecto</p>
                  </div>
                  <div className="p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                    <p className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                      Fecha de aprobación
                    </p>
                    <p className="text-lg text-white font-semibold">Pendiente</p>
                  </div>
                  <div className="p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                    <p className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                      Revisión
                    </p>
                    <p className="text-lg text-white font-semibold">Semestral</p>
                  </div>
                  <div className="p-5 rounded-xl bg-slate-900/30 border border-white/5 backdrop-blur-sm">
                    <p className="text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                      Responsable
                    </p>
                    <p className="text-lg text-white font-semibold">Líder académico / Dirección de programa</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/40 backdrop-blur-xl border border-white/10 shadow-2xl group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10">
                <CardTitle className="text-white text-2xl font-bold flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  Roles y Responsabilidades
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="flex items-start gap-4 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/10 to-transparent backdrop-blur-sm hover:border-purple-500/30 transition-all duration-300 group/card">
                    <div className="p-4 bg-purple-500/20 rounded-2xl backdrop-blur-sm border border-purple-500/30 group-hover/card:scale-110 transition-transform">
                      <Shield className="w-7 h-7 text-purple-300" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg mb-2">Encargado SGIA</p>
                      <p className="text-sm text-slate-300">Supervisión general del sistema</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-transparent backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300 group/card">
                    <div className="p-4 bg-emerald-500/20 rounded-2xl backdrop-blur-sm border border-emerald-500/30 group-hover/card:scale-110 transition-transform">
                      <Target className="w-7 h-7 text-emerald-300" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg mb-2">Dueño de Datos</p>
                      <p className="text-sm text-slate-300">Gestión y calidad de datos</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-transparent backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300 group/card">
                    <div className="p-4 bg-blue-500/20 rounded-2xl backdrop-blur-sm border border-blue-500/30 group-hover/card:scale-110 transition-transform">
                      <Activity className="w-7 h-7 text-blue-300" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg mb-2">Dueño del Modelo</p>
                      <p className="text-sm text-slate-300">Desarrollo y mantenimiento del modelo</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-amber-500/10 to-transparent backdrop-blur-sm hover:border-amber-500/30 transition-all duration-300 group/card">
                    <div className="p-4 bg-amber-500/20 rounded-2xl backdrop-blur-sm border border-amber-500/30 group-hover/card:scale-110 transition-transform">
                      <CheckCircle2 className="w-7 h-7 text-amber-300" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg mb-2">Oficial Ético</p>
                      <p className="text-sm text-slate-300">Evaluación ética y cumplimiento</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-slate-900/60 backdrop-blur-xl mt-20">
        <div className="container mx-auto px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-sm text-slate-300 font-medium mb-1">
                Dashboard SGIA - ISO/IEC 42001
              </p>
              <p className="text-xs text-slate-500">
                Proyecto Geotermia + CNN · Sistema de Gestión de Inteligencia Artificial
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/40 backdrop-blur-sm border border-white/5">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-slate-400">Sistema Operativo</span>
              </div>
              <span className="text-slate-500">Última actualización: {new Date().toLocaleDateString('es-ES')}</span>
              <Badge variant="outline" className="border-purple-500/30 text-purple-400 bg-purple-500/10 backdrop-blur-sm px-3 py-1">
                v2.1.0 · Edición Moderna
              </Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
