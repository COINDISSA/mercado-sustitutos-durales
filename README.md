# 🏥 Análisis del Mercado Mexicano de Sustitutos Durales

<div align="center">

![Estado del Proyecto](https://img.shields.io/badge/estado-completo-success)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**Sitio web interactivo presentando análisis exhaustivo del mercado mexicano de sustitutos de duramadre**

[Ver Demo](https://tu-proyecto.vercel.app) • [Reportar Bug](../../issues) • [Solicitar Feature](../../issues)

</div>

---

## 📋 Tabla de Contenidos

- [Sobre el Proyecto](#-sobre-el-proyecto)
- [Características](#-características)
- [Tecnologías](#-tecnologías-utilizadas)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Licencia](#-licencia)
- [Contacto](#-contacto)

---

## 🎯 Sobre el Proyecto

Este proyecto presenta un **análisis completo del mercado mexicano de sustitutos durales**, desarrollado en **COINDISSA** (Compañía Internacional de Distribuciones S.A. de C.V.).

### 🏢 Desarrollado para

**COINDISSA** - Compañía Internacional de Distribuciones S.A. de C.V.  
Empresa mexicana especializada en distribución de equipo médico

---

## ✨ Características

### 🎨 **Diseño y UX**
- ✅ Diseño moderno y responsivo (móvil, tablet, desktop)
- ✅ Modo oscuro con persistencia en localStorage
- ✅ Animaciones suaves con AOS (Animate On Scroll)
- ✅ Loading screen animado
- ✅ Navegación sticky con smooth scroll

### 📊 **Visualización de Datos**
- ✅ 4 gráficas interactivas con Chart.js
- ✅ Contadores animados para métricas clave
- ✅ Tablas organizadas con datos epidemiológicos
- ✅ Cards informativos con efectos hover

### 🔍 **Sistema de Referencias**
- ✅ **73 referencias académicas** completamente integradas
- ✅ Navegación bidireccional texto ↔ referencias
- ✅ Búsqueda en tiempo real de referencias
- ✅ Highlight temporal al navegar
- ✅ Organización en 6 categorías temáticas

### 📱 **Responsive Design**
- ✅ Optimizado para móviles (320px - 768px)
- ✅ Adaptado para tablets (768px - 1024px)
- ✅ Full HD y superiores (1024px+)

---

## 🛠️ Tecnologías Utilizadas

### Core
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

### Librerías (CDN)
- **Chart.js** v4.4.0 - Gráficas interactivas
- **Font Awesome** v6.4.0 - Iconografía
- **AOS** v2.3.4 - Animaciones on scroll
- **Google Fonts** - Tipografía (Inter, Poppins)

### Características Técnicas
- CSS Grid & Flexbox
- CSS Variables para theming
- ES6+ JavaScript
- Intersection Observer API
- LocalStorage API
- Smooth Scrolling

---

## 🚀 Instalación

### Uso Local Directo

```bash
# 1. Clonar el repositorio
git clone https://github.com/COINDISSA/mercado-sustitutos-durales.git

# 2. Navegar al directorio
cd mercado-sustitutos-durales

# 3. Abrir index.html en tu navegador
# En Windows:
start index.html
# En Mac:
open index.html
# En Linux:
xdg-open index.html
```

## 💻 Uso

### Navegación Básica

1. **Hero Section**: Visualiza métricas clave del mercado
2. **Resumen Ejecutivo**: Hallazgos principales en cards interactivos
3. **Análisis de Mercado**: 5 tabs dinámicos con información detallada
4. **Conclusiones**: Síntesis de hallazgos clave
5. **Referencias**: 73 fuentes académicas organizadas y buscables

### Funcionalidades Interactivas

- **Dark Mode**: Click en el botón de luna (arriba derecha)
- **Búsqueda de Referencias**: Usa el buscador en la sección de referencias
- **Navegación a Referencias**: Click en superíndices `[1]`, `[2]`, etc.
- **Gráficas**: Hover sobre gráficas para ver datos detallados
- **Back to Top**: Aparece al hacer scroll, click para volver arriba

---

## 📁 Estructura del Proyecto

```
mercado-sustitutos-durales/
│
├── index.html              # Estructura principal del sitio
├── styles.css              # Estilos completos y responsivos
├── script.js               # Funcionalidad JavaScript
├── README.md              # Este archivo
├── LICENSE                # Licencia MIT
└── .gitignore             # Archivos ignorados por Git
```

### Arquitectura del Código

```
HTML (1,858 líneas)
├── Head (Meta tags, Links a CDN)
├── Body
│   ├── Loading Screen
│   ├── Navigation
│   ├── Hero Section
│   ├── Resumen Ejecutivo
│   ├── Análisis de Mercado (5 Tabs)
│   ├── Conclusiones
│   ├── Referencias (73)
│   └── Footer
└── Scripts (Chart.js, AOS, Custom)

CSS (1,259 líneas)
├── Variables (Colores, Espaciado, etc.)
├── Reset & Base
├── Components (Navbar, Cards, Tabs, etc.)
├── Sections (Hero, Resumen, Mercado, etc.)
├── Referencias System
└── Responsive (Media Queries)

JavaScript (888 líneas)
├── Initialization (AOS, Loading)
├── Dark Mode Toggle
├── Navigation (Smooth Scroll, Mobile Menu)
├── Animated Counters
├── Tabs Functionality
├── Referencias System (Search, Navigation)
└── Charts (4 Interactive Charts)
```

---

### Versión Actual: 1.0.0 ✅
- [x] Sitio web completo y funcional
- [x] 73 referencias integradas
- [x] Sistema de búsqueda de referencias
- [x] 4 gráficas interactivas
- [x] Dark mode completo
- [x] Responsive design

---

## 📄 Licencia

Distribuido bajo la Licencia MIT. Ver `LICENSE` para más información.

Copyright © 2025 **COINDISSA** - Compañía Internacional de Distribuciones S.A. de C.V.

---

## 📧 Contacto

### Desarrollador

**Axel**  
agcorrales@coindissa.com.mx

### Empresa

**COINDISSA**  
Compañía Internacional de Distribuciones S.A. de C.V.  