# Dashboard ISO/IEC 42001 — SGIA

**Sistema de Gestión de Inteligencia Artificial** para el proyecto Geotermia + CNN

## 🎯 Objetivo

Este repositorio contiene un dashboard funcional y responsive para monitorear el cumplimiento de la norma ISO/IEC 42001 aplicada a modelos de inteligencia artificial.

## 📁 Estructura del proyecto

```
dashboardISO42001/
├── README.md (este archivo)
└── sgia-dashboard/
    ├── README.md                      # Guía completa de uso
    ├── index.html                     # Dashboard estático (HTML/CSS/JS)
    ├── styles.css                     # Estilos responsive
    ├── app.js                         # Lógica y gráficos (Chart.js)
    ├── data/
    │   ├── table1.csv                 # Mapeo requisitos → KPIs → evidencias
    │   ├── metrics.csv                # Métricas del modelo (ejemplo)
    │   └── incidents.csv              # Registro de incidentes (ejemplo)
    ├── docs/
    │   └── SGIA_dashboard_design.md   # Diseño funcional completo
    └── prototype_streamlit/
        ├── app.py                     # Prototipo interactivo Streamlit
        ├── requirements.txt           # Dependencias Python
        └── README.md                  # Instrucciones específicas
```

## 🚀 Inicio rápido

### Opción 1: Abrir plantilla HTML (sin instalación)

1. Navega a `sgia-dashboard/`
2. Doble clic en `index.html`
3. El dashboard se abre en tu navegador

### Opción 2: Ejecutar prototipo Streamlit (recomendado)

```powershell
# Instalar dependencias
python -m pip install -r sgia-dashboard/prototype_streamlit/requirements.txt

# Ejecutar dashboard interactivo
python -m streamlit run sgia-dashboard/prototype_streamlit/app.py
```

El dashboard se abrirá automáticamente en `http://localhost:8501`

## ✨ Características

✅ **Responsive** — Funciona en móvil, tablet y desktop  
✅ **KPIs en tiempo real** — Accuracy, Sesgo, Uptime, Incidentes  
✅ **Gráficos interactivos** — Performance histórico, distribución de sesgo  
✅ **Filtros dinámicos** — Por fecha, versión de modelo, dataset  
✅ **Tablas de gestión** — Plan de implementación, Matriz RACI, Evidencias  
✅ **Exportación de datos** — Descarga CSV de Tabla 1 y registros  
✅ **ISO/IEC 42001** — Completo mapeo de requisitos a KPIs

## 📊 Pestañas del dashboard

1. **KPIs** — Tarjetas con métricas críticas y gráficos históricos
2. **Política** — Texto de la política SGIA y responsables
3. **Plan de Implementación** — Fases F1–F4 con entregables
4. **Operación / Pipelines** — Status de pipelines MLOps
5. **Matriz RACI** — Roles y responsabilidades
6. **Evidencias** — Lista de entregables y documentos

## 📖 Documentación

Consulta la documentación completa en:
- **Guía de uso:** [`sgia-dashboard/README.md`](sgia-dashboard/README.md)
- **Diseño funcional:** [`sgia-dashboard/docs/SGIA_dashboard_design.md`](sgia-dashboard/docs/SGIA_dashboard_design.md)

## 🔧 Próximos pasos

1. Personalizar `data/table1.csv` con fechas y responsables reales
2. Conectar fuentes de datos reales (DB/API) en `app.py`
3. Añadir autenticación (Streamlit Auth / OAuth)
4. Configurar alertas automáticas para KPIs críticos
5. Preparar exportación de evidencias para auditorías

## 📝 Licencia

Proyecto académico — 2025