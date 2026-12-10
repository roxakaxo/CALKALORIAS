# CALKALORIAS: calculadora de kcal para el móvil

App web instalable (PWA). No depende de Claude ni de ninguna suscripción. Tu diario se guarda en el propio móvil.

Se maneja con cuatro pestañas abajo: **Hoy** (el día, tus comidas, agua, ejercicio y qué te falta), **Añadir**, **Progreso** (semana, racha y peso) y **Ajustes**.

## Qué hace

**Apuntar comidas**
- **Código de barras:** escanéalo, haz foto del código o escribe los números. Datos de Open Food Facts (gratis, necesita internet).
- **Buscar por nombre** en Open Food Facts cuando no tienes el código a mano.
- **Foto de la tabla nutricional:** la lee el propio móvil (sin IA) y rellena los datos para que los revises.
- **Plato casero:** ingredientes en gramos o en unidades, con raciones. **Mis recetas** guarda tus platos para reutilizarlos.
- **Gramos o unidades:** para lo que se cuenta por piezas (huevos, fruta, yogures, galletas, tostadas, latas…) la app pone unidades sola y sabe cuánto pesa cada una; para lo demás (uvas, arroz, pasta…) gramos, y las **bebidas** (leche, zumo, café, cerveza, refrescos… y los envases en ml, cl o l) van en **ml**, con la opción de contarlas en vasos, latas o copas. Siempre se puede cambiar.
- **Cada cosa en su comida:** por la hora se elige sola (desayuno 6:00–10:00, media mañana 10:00–13:00, comida 13:00–16:30, merienda 16:30–20:00, cena 20:00–00:00; de madrugada, picoteo). Se puede cambiar al guardar, crear comidas propias («Pre-entreno», «Recena»…) y cambiar el horario en Ajustes.
- **Tabla interna** de unos 150 alimentos y platos españoles (paella, cocido, lentejas, bocadillos…), más **Mis alimentos**, que creas tú.
- **Lo de siempre:** favoritos (★) y comidas recientes, con un toque.
- **Editar, repetir, copiar a hoy** cualquier comida, o **copiar todo el día anterior**.
- **IA opcional** (foto de un plato o descripción libre) con tu clave gratuita de Google Gemini.

**Seguimiento**
- **Bienvenida:** la primera vez pregunta sexo, edad, peso, altura, % de grasa (opcional), embarazo o lactancia, ejercicio semanal (días, tipo y duración), día a día, objetivo y ritmo. Recomienda kcal y macros y te deja **poner tu propia cifra**: te dice qué le parece (ritmo de cambio de peso, margen de error, mínimos seguros) antes de que elijas.
- **Cálculo de kcal:** ecuaciones NASEM 2023 (agua doblemente marcada) con un nivel de actividad continuo, ajuste por masa magra si das tu % de grasa, ecuaciones de crecimiento hasta los 18 años, embarazo y lactancia. Déficit del 0,5–1 % del peso por semana y superávit del 0,25–0,5 %, con topes de seguridad. En Ajustes → «Cómo calculo tus kcal» está explicado con las fuentes.
- **Objetivo editable:** kcal, proteínas, hidratos y grasas.
- **Micronutrientes (desplegable):** fibra, azúcares, grasa saturada, sal, calcio, hierro, potasio, magnesio y vitaminas C, D y B12.
- **Qué me falta hoy:** kcal que quedan, nutrientes que faltan con ideas concretas, y avisos de sal, azúcar o grasa saturada.
- **Resumen de la semana:** totales, días en objetivo, medias y los contras que más se repiten.
- **Peso:** gráfico, tendencia y propuesta de ajuste del objetivo si no vas al ritmo esperado.
- **Ejercicio y pasos:** captura de Hevy (lee duración, volumen, series y kcal si entrenaste con reloj) o entreno a mano, y pasos del día. Las kcal son **estimaciones** con tu peso, el tiempo y la intensidad. Por defecto se suma el 75 % a tu objetivo del día (objetivo base sin entrenos + lo que gastas), o se puede dejar solo informativo en Ajustes.
- **Agua:** vasos, objetivo según tu peso y **recordatorio** (dentro de la app, notificación y avisos diarios en tu calendario).
- **Racha** de días seguidos apuntando.
- **Pros y contras** de cada cosa, **modo claro/oscuro**, **exportar a Excel (CSV)** y copia de seguridad.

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
