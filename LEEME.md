# CALKALORIAS: calculadora de kcal para el móvil

App web instalable (PWA). No depende de Claude ni de ninguna suscripción. Tu diario se guarda en el propio móvil.

## Qué hace

- **Bienvenida:** la primera vez pregunta sexo, edad, peso, altura, ejercicio semanal y objetivo (déficit, mantener o superávit) y recomienda kcal y macros. Se puede recalcular en Ajustes.
- **Objetivo editable:** kcal, proteínas, hidratos y grasas diarios.
- **Micronutrientes (desplegable):** fibra, azúcares, grasa saturada, sal, calcio, hierro, potasio, magnesio y vitaminas C, D y B12.

- **Producto envasado:** escaneas el código de barras (o lo escribes) y saca kcal, macros, Nutri-Score y grado de procesado de Open Food Facts, una base de datos abierta y gratuita. Necesita internet.
- **Plato casero:** metes los ingredientes con sus pesos y las raciones; calcula con la tabla interna de ~110 alimentos. Funciona sin conexión.
- **A mano:** un alimento de la tabla o los datos de una etiqueta.
- **Modo claro, oscuro o automático** (botón de la luna arriba o en Ajustes).
- **Pros y contras** de cada cosa, diario por comidas, objetivo diario y gráfico de 7 días.
- **Opcional:** foto de un plato o descripción libre con Google Gemini, usando tu propia clave gratuita (en Ajustes, apagado por defecto).

## Publicarla gratis en GitHub Pages (una sola vez, ~10 minutos)

1. Crea una cuenta gratuita en github.com (si no tienes).
2. Pulsa **New repository** → nombre `calkalorias` → **Public** → **Create repository**.
3. En el repositorio: **Add file → Upload files** → arrastra **todos los archivos de esta carpeta** (no la carpeta) → **Commit changes**.
4. **Settings → Pages** → en *Source* elige **Deploy from a branch**, rama **main** y carpeta **/ (root)** → **Save**.
5. En un par de minutos estará en `https://TU-USUARIO.github.io/calkalorias/`.

## Instalarla en el móvil

- **Android (Chrome):** abre la dirección → menú ⋮ → «Instalar aplicación» / «Añadir a pantalla de inicio».
- **iPhone (Safari):** abre la dirección → Compartir → «Añadir a pantalla de inicio».

## Notas

- **Copia de seguridad:** el diario vive solo en ese móvil. Usa Ajustes → Copia de seguridad de vez en cuando.
- **Actualizar la app:** en el repositorio, Add file → Upload files, arrastra los archivos nuevos (sustituyen a los antiguos) y Commit changes. Sube la cifra de `VERSION` en `sw.js` en cada actualización.
- **IA opcional:** con el plan gratuito de Gemini, Google puede usar lo que envíes para mejorar sus productos, y el cupo diario es limitado.
- **Cifras orientativas:** no sustituyen a un profesional de la nutrición.

## Archivos

`index.html` (la app entera) · `manifest.webmanifest` · `sw.js` (funcionamiento sin conexión) · `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`
