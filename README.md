# Nginx vs Apache - Guía Definitiva

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Termux-000000?style=for-the-badge&logo=android&logoColor=white" alt="Termux">
</p>

> Landing page interactiva sobre servidores web Nginx y Apache. Una guía completa desde principiantes hasta avanzados.

## 📋 Descripción

Este proyecto es una guía completa e interactiva sobre los dos servidores web más populares del mundo: **Nginx** y **Apache**. El sitio está diseñado para ayudar a usuarios de todos los niveles, desde principiantes que están aprendiendo sobre servidores web hasta avanzados que buscan referencia rápida.

## Visita el Sitio

https://deartdev.github.io/nginx_apache/

### 🎯 Características

- **Contenido Integral**: Todo lo que necesitas saber sobre Nginx y Apache
- **Interactivo**: Acordeones, tabs, botones de copiar código
- **Responsive**: Se adapta a cualquier dispositivo
- **Estilo Terminal Hacker**: Fondo oscuro con acentos neon cyan
- **Navegación Suave**: Scroll suave entre secciones
- **Guía de Configuración**: Configuraciones listas para usar

## 🛠️ Stack Tecnológico

| Tecnología | Descripción |
|------------|-------------|
| **HTML5** | Estructura semántica del sitio |
| **CSS3** | Estilos con variables CSS, flexbox, grid |
| **JavaScript** | Interactividad vanilla (sin librerías) |
| **Termux** | Entorno de desarrollo móvil |

> **Nota**: Este proyecto fue desarrollado completamente en **Termux** (terminal de Android), demostrando que es posible crear proyectos web completos desde un dispositivo móvil.

## 📂 Estructura del Proyecto

```
nginx_apache/
├── index.html      # Estructura principal (1900+ líneas)
├── styles.css      # Estilos completos (1155 líneas)
├── script.js       # JavaScript interactivo (209 líneas)
└── README.md       # Este archivo
```

## 📑 Secciones del Sitio

1. **Inicio** - Hero con efecto typing
2. **¿Qué es Nginx?** - Definición, historia, características
3. **¿Qué es Apache?** - Definición, historia, características
4. **Comparativa** - Tabla comparativa + pros/contras
5. **Configuración** - Configs para ambos servidores (tabs)
6. **Casos de Uso** - Cuándo usar cada uno
7. **Errores Comunes** - Problemas y soluciones (acordeón)
8. **Seguridad** - Headers, rate limiting, SSL (tabs)
9. **Optimización** - Gzip, cache, tuning (tabs)
10. **Comandos** - Comandos CLI esenciales
11. **Recursos** - Docs, herramientas, libros
12. **FAQ** - Preguntas frecuentes (acordeón)

## 🚀 Cómo Usar

### Requisitos
- Navegador web moderno
- No requiere servidor backend (archivos estáticos)

### Ejecutar Localmente

```bash
# Opción 1: Abrir directamente
cd nginx_apache
# Abrir index.html en navegador

# Opción 2: Servidor Python
python3 -m http.server 8000

# Opción 3: Servidor PHP (si está disponible)
php -S localhost:8000
```

### Ver en Navegador
```
http://localhost:8000
```

## 💡 Funcionalidades Interactivas

- **Menú de Navegación**: Sticky header con scroll suave
- **Menu Mobile**: Toggle hamburguesa con animación
- **Botón To Top**: Aparece al hacer scroll (>300px)
- **Botón Refresh**: Refresca sin caché
- **Tabs**: Cambiar entre Nginx/Apache en cada sección
- **Acordeones**: Expande/collapse respuestas y errores
- **Copiar Código**: Botón en cada bloque de código

## 🎨 Estilo Visual

- **Tema**: Terminal Hacker / Cyberpunk
- **Colores**:
  - Fondo: `#0a0a0a` (negro profundo)
  - Acento: `#00ffff` (cyan neon)
  - Secundario: `#00ff00` (verde neon)
- **Tipografía**: Fira Code, Consolas, Monaco (monospace)

## 📱 Responsive

El sitio está optimizado para:
- 📱 Móviles (< 768px)
- 📊 Tablets (768px - 1024px)
- 💻 Desktop (> 1024px)

## 📄 Licencia

Este proyecto es de código abierto. Puedes usarlo, modificarlo y distribuirlo libremente.

---

<p align="center">
  <sub>Desarrollado con ❤️ en Termux</sub>
</p>
