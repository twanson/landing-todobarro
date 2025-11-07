# Toolkit de Prescripción — Todobarro (Demo)

**⚠️ Landing de demostración interna. No publicar.**

Esta es una página estática demo que simula un sistema de descarga de paquetes técnicos (DWG, pliego tipo, ficha de sostenibilidad) para profesionales de arquitectura, interiorismo e instalación.

---

## 📁 Archivos incluidos

```
.
├── index.html                  # Landing principal (estructura semántica HTML5)
├── styles.css                  # Estilos con paleta Todobarro
├── script.js                   # Validación formulario + acordeón FAQ
├── form-data-example.json      # Ejemplo de datos capturados (para testing)
└── README.md                   # Este archivo
```

---

## 🚀 Visualización local

### Opción 1: Doble clic en `index.html`
Simplemente abre el archivo `index.html` con tu navegador (Chrome, Firefox, Safari, Edge).

### Opción 2: Servidor local (recomendado)

**Con Python 3:**
```bash
python3 -m http.server 8000
```
Luego abre [http://localhost:8000](http://localhost:8000)

**Con Node.js (usando `npx`):**
```bash
npx serve .
```

**Con PHP:**
```bash
php -S localhost:8000
```

**Con VS Code:**
Instala la extensión **Live Server** y haz clic derecho en `index.html` → "Open with Live Server".

---

## 🎨 Identidad visual aplicada (mimetiza todobarro.com)

**Paleta Todobarro (extraída de web oficial):**
- **Gris oscuro botones**: `#32373c` (color oficial Todobarro)
- **Taupe acento**: `#BEAD9C` (beige cálido)
- **Terracota**: `#C1876B` (secundario)
- **Beige claro fondos**: `#F5F1ED`
- **Off-white**: `#FEFDFB`
- **Textos**: Negro `#1A1A1A`, Gris `#4A4A4A`

**Tipografía (oficial Todobarro):**
- **Nunito** (Google Fonts) — 400 (regular), 600 (semibold), 700 (bold)
- H1: 42px (x-large), H2: 36px (large), H3: 20px (medium)
- Line-height: 1.2 (títulos), 1.7 (cuerpo)

**Botones (estilo oficial):**
- Border-radius: `9999px` (pill completo)
- Background: `#32373c` (gris oscuro)
- Padding: `calc(.667em + 2px) calc(1.333em + 2px)`
- Font-size: `1.125em` (18px)

**Assets utilizados:**
- Logo: `logo-big.png` (beige original)
- Hero: `suelo2.jpg` (mosaico geométrico terracota/blanco)

**Espaciados:**
- Márgenes secciones: 60–80px
- Padding interno tarjetas: 40px
- Max-width contenedor: 1100px

---

## ✅ Funcionalidades implementadas

### 0. Header con logo
- Logo Todobarro oficial (logo-big.png)
- Badge "Demo Interna" en amarillo
- Header sticky con backdrop-filter

### 1. Hero + presentación
- H1 con badge "Demo"
- Subtítulo y descripción de 2–3 líneas
- Imagen real: suelo2.jpg (mosaico geométrico)

### 2. Bloque "Qué incluye el paquete"
- 3 tarjetas con iconos SVG inline (DWG, Pliego, Ficha sostenibilidad)

### 3. Bloque "Para quién es"
- Chips con targets: Arquitectura, Interiorismo, Instaladores, Hoteles & Restauración

### 4. Bloque "Por qué ahora"
- 3 bullets de valor con borde terracota

### 5. Formulario (validación JS nativa)
- Campos: Nombre, Apellidos, Email, Empresa, Rol, Provincia, Proyecto en curso (con fecha condicional), Intereses, Consentimiento RGPD
- Validación en tiempo real (blur + input)
- Submit: muestra `alert()` simulando descarga + mensaje de éxito
- Datos guardados en `localStorage` (solo demo local)

### 6. Timeline "Cómo trabajamos"
- 4 pasos con números circulares y microcopys

### 7. FAQ (acordeón)
- 4 preguntas con transición suave
- Accesibilidad: `aria-expanded`, `hidden`, keyboard navigation

### 8. Footer
- Aviso "No publicar" en amarillo
- Link ficticio a política de privacidad

---

## 🧪 Testing local

### Probar el formulario:
1. Abre la consola del navegador (F12 → Console)
2. Rellena el formulario manualmente o descomenta la función `window.testForm()` en `script.js` (líneas finales)
3. Haz submit → verás:
   - Alert con datos capturados
   - Formulario se oculta
   - Mensaje de éxito se muestra
   - Datos en `localStorage` (ver en DevTools → Application → Local Storage)

### Ver datos de ejemplo:
Abre `form-data-example.json` para ver el schema esperado y 4 ejemplos de submissions.

---

## 📝 TODOs antes de producción

### Contenidos:
- [ ] Reemplazar `[Familia]` con nombre real de producto (ej. "Textura Antique", "Barro Rustic")
- [x] Cambiar imagen hero placeholder por foto real → **HECHO: suelo2.jpg**
- [x] Agregar logo Todobarro en header → **HECHO: logo-big.png**
- [x] Aplicar estilo oficial botones (pill + #32373c) → **HECHO**
- [ ] Actualizar email `soporte@todobarro.com` si es distinto
- [ ] Revisar copys con equipo de marketing/contenidos
- [ ] Añadir política de privacidad real (link en formulario y footer)

### Backend:
- [ ] Implementar API para recibir datos del formulario (POST `/api/toolkit-request`)
- [ ] Validación servidor: email profesional, empresa real (opcional: verificación manual)
- [ ] Generación automática de `.zip` con:
  - DWG 2D limpio (R2018)
  - Pliego tipo (PDF/A + Word .docx)
  - Ficha sostenibilidad (PDF 1 página con KPIs)
- [ ] Sistema de links de descarga únicos con expiración (7 días recomendado)
- [ ] Email automático con link de descarga (template transaccional)
- [ ] RGPD: almacenar consentimiento, permitir descarga/borrado de datos

### Infraestructura:
- [ ] Subir a servidor/CDN
- [ ] Configurar dominio/subdomain (ej. `toolkit.todobarro.com`)
- [ ] SSL/TLS (HTTPS obligatorio)
- [ ] Analytics (Google Analytics, Plausible, etc.)
- [ ] Tag `<meta name="robots" content="noindex, nofollow">` mantener hasta lanzamiento público

### Accesibilidad:
- [ ] Test con lectores de pantalla (NVDA, VoiceOver)
- [ ] Verificar contraste AA (ya implementado, pero revisar con herramientas tipo axe DevTools)
- [ ] Navegación por teclado completa (ya implementado)

### Performance:
- [ ] Optimizar imagen hero (WebP + lazy loading si hay más imágenes abajo)
- [ ] Minificar CSS/JS en producción
- [ ] Configurar cache headers en servidor
- [ ] Lighthouse audit (target: >90 en todas las categorías)

---

## 🔒 Seguridad & RGPD

- **No incluir datos personales reales** en `form-data-example.json`
- **Almacenar consentimientos** con timestamp y versión de política de privacidad
- **Permitir descarga de datos** (solicitud via email soporte)
- **Permitir borrado de datos** (derecho al olvido)
- **Backend**: validar todos los inputs, sanitizar antes de guardar en BBDD
- **Rate limiting**: limitar submissions por IP (ej. 3 por hora)

---

## 📧 Contacto (demo)

- **Soporte técnico**: soporte@todobarro.com _(ficticio, actualizar)_
- **Web**: [todobarro.com](https://todobarro.com)

---

## 📄 Licencia

Este código es propiedad de **Todobarro**. Uso interno exclusivo.

**Generado**: 2025-10-01
**Versión**: 1.0.0 (Demo)
