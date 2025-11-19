# CChIA - El Desafío IA

<div align="center">

![CChIA Logo](src/img/logo%20cchia.png)

**Una experiencia gamificada interactiva para educar sobre IA y calificar leads**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

</div>

---

## Descripción

**El Desafío IA** es una aplicación web gamificada diseñada para eventos y ferias tecnológicas. A través de 7 mini-juegos interactivos, los participantes aprenden conceptos clave de Inteligencia Artificial mientras la plataforma recopila datos valiosos para la calificación de leads.

### Características Principales

- **7 Mini-juegos Educativos**: Cada juego enseña un concepto diferente de IA
- **Sistema de Puntuación**: Ranking en tiempo real con persistencia local
- **3 Niveles de Dificultad**: Fácil, Medio y Difícil
- **Integración con Gemini AI**: Generación de contenido personalizado
- **Lead Scoring Oculto**: Sistema de calificación automático basado en interacciones
- **Diseño Responsivo**: Funciona en móviles, tablets y pantallas grandes
- **Sin Backend**: 100% frontend, fácil de desplegar

---

## Mini-Juegos

| # | Juego | Concepto de IA | Descripción |
|---|-------|----------------|-------------|
| 1 | **Diagnóstico de Sector** | Segmentación | Selecciona tu industria |
| 2 | **Desafíos Principales** | Pain Points | Identifica 3 problemas clave |
| 3 | **Priorizador de Impacto** | Matriz de Priorización | Drag & Drop de casos de uso |
| 4 | **Conector GenAI** | Modelos de IA | Conecta tareas con modelos |
| 5 | **Entrenando al Asistente** | NLP | Clasifica tickets de clientes |
| 6 | **Detector de Anomalías** | Computer Vision | Encuentra el elemento diferente |
| 7 | **Clasificador de Datos** | Data Quality | Identifica datos basura |

---

## Instalación

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Opcional: Servidor local para desarrollo

### Inicio Rápido

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/InformatiK-AI/cchia-desafio-ia.git
   cd cchia-desafio-ia
   ```

2. **Abre la aplicación**
   ```bash
   # Opción 1: Abrir directamente
   start src/index.html

   # Opción 2: Usar servidor local (recomendado)
   npx serve src
   ```

3. **Configura tu API Key de Gemini** (requerido para funciones de IA)

   Obtén una API key gratuita en [Google AI Studio](https://makersuite.google.com/app/apikey)

   **Opción A - Via consola del navegador:**
   ```javascript
   localStorage.setItem('GEMINI_API_KEY', 'tu-api-key-aqui')
   ```

   **Opción B - Crear archivo de configuración:**

   Crea `src/config.js` antes de `app.js` en el HTML:
   ```javascript
   window.GEMINI_API_KEY = 'tu-api-key-aqui';
   ```

---

## Arquitectura

### Estructura del Proyecto

```
cchia-desafio-ia/
├── src/
│   ├── index.html          # Estructura HTML (11 pantallas)
│   ├── styles.css          # Estilos CSS personalizados
│   ├── app.js              # Lógica de la aplicación
│   └── img/
│       └── logo cchia.png  # Logo del proyecto
├── docs/                   # Documentación adicional
├── scripts/                # Scripts de utilidad
├── netlify.toml           # Configuración de despliegue
├── CLAUDE.md              # Guía para desarrollo con IA
└── README.md              # Este archivo
```

### Flujo de Pantallas

```
┌─────────────┐     ┌──────────┐     ┌─────────────┐
│  Screen 0   │────▶│ Screen 1 │────▶│  Difficulty │
│   (Idle)    │     │(Register)│     │  Selection  │
└─────────────┘     └──────────┘     └──────┬──────┘
                                            │
              ┌─────────────────────────────┼─────────────────────────────┐
              │                             │                             │
              ▼                             ▼                             ▼
        ┌──────────┐                 ┌──────────┐                 ┌──────────┐
        │   Easy   │                 │  Medium  │                 │   Hard   │
        │ (4 games)│                 │ (8 games)│                 │ (6 games)│
        └────┬─────┘                 └────┬─────┘                 └────┬─────┘
              │                             │                             │
              └─────────────────────────────┼─────────────────────────────┘
                                            ▼
                                     ┌──────────────┐
                                     │  Roadmap +   │
                                     │  Final CTA   │
                                     └──────┬───────┘
                                            ▼
                                     ┌──────────────┐
                                     │   Ranking    │
                                     └──────────────┘
```

### Sistema de Lead Scoring (Oculto)

El sistema calcula un puntaje interno basado en:

| Componente | Rango | Descripción |
|------------|-------|-------------|
| `LS_Sector` | 0-50 | Valor del sector seleccionado |
| `LS_Dolor` | 0-50 | Pain points identificados |
| `LS_Alias` | 0-40 | Keywords en el alias del jugador |
| `LS_Demo` | 0-100+ | Desempeño en los juegos |

---

## Tecnologías

### Frontend
- **HTML5**: Estructura semántica
- **CSS3**: Animaciones y responsive design
- **JavaScript ES6+**: Lógica de aplicación
- **Tailwind CSS**: Framework de utilidades (CDN)
- **Google Fonts**: Tipografía Inter

### APIs
- **Google Gemini 2.0 Flash**: Generación de texto e ideas
- **Web Speech API**: Text-to-Speech nativo

### Almacenamiento
- **LocalStorage**: Persistencia del ranking y configuración

---

## Configuración Avanzada

### Variables de Dificultad

```javascript
const DIFFICULTY_SETTINGS = {
    easy:   { game3_items: 2, game5_duration: 30000, game5_tickets: 5, game6_duration: 7000,  game7_duration: 10000 },
    medium: { game3_items: 3, game5_duration: 20000, game5_tickets: 5, game6_duration: 5000,  game7_duration: 8000  },
    hard:   { game3_items: 4, game5_duration: 15000, game5_tickets: 7, game6_duration: 3500,  game7_duration: 6000  }
};
```

### Flujo de Juegos por Dificultad

```javascript
const GAME_FLOW = {
    easy:   ['screen-2', 'screen-3', 'screen-5', 'screen-9'],
    medium: ['screen-2', 'screen-3', 'screen-4', 'screen-5', 'screen-6', 'screen-7', 'screen-8', 'screen-9'],
    hard:   ['screen-2', 'screen-4', 'screen-6', 'screen-7', 'screen-8', 'screen-9']
};
```

---

## Despliegue

### Netlify (Recomendado)

1. Conecta tu repositorio a Netlify
2. Configura:
   - **Build command**: (vacío)
   - **Publish directory**: `src`
3. Despliega

### GitHub Pages

1. Ve a Settings > Pages
2. Selecciona la rama `main` y carpeta `/src`
3. Guarda y espera el despliegue

### Manual

Simplemente sube la carpeta `src` a cualquier servidor web estático.

---

## Seguridad

- **API Keys**: Nunca están hardcodeadas en el código
- **Configuración**: Se lee desde localStorage o archivo config.js externo
- **Datos**: Todo se almacena localmente en el navegador del usuario

---

## Limitaciones Conocidas

- **Sin backend**: El ranking es solo local por navegador
- **QR placeholder**: El código QR es un marcador de posición
- **Sin autenticación**: No hay sistema de usuarios

---

## Roadmap

- [ ] Implementar backend para ranking global
- [ ] Añadir más mini-juegos
- [ ] Sistema de autenticación
- [ ] Dashboard de analytics
- [ ] Modo multijugador
- [ ] Exportación de datos de leads

---

## Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

## Contacto

**CChIA - Centro Chileno de Inteligencia Artificial**

---

<div align="center">

**Hecho con pasión por la IA**

</div>
