# CALKALORIAS: contexto del proyecto para Claude Code

Este archivo resume todo lo hecho en el chat donde nació la app (de la v1 a la v16). Léelo entero antes de tocar nada.

## 1. Qué es
- **CALKALORIAS** (antes «Bocado») es una app web instalable (PWA) para el móvil del usuario. Calcula kcal y macros aproximados de lo que come y da pros y contras de cada alimento.
  - Formas de apuntar: escribiendo, por voz, foto del plato, código de barras, etiqueta o plato casero por ingredientes.
- Objetivo actual: **superar a Fitia sin suscripción**, por diversión. Puede que algún día se publique, así que el diseño, los nombres y la lógica tienen que ser **propios**: inspirarse en funciones está bien, copiar su diseño o textos no.
- Publicada en GitHub Pages: https://roxakaxo.github.io/CALKALORIAS/ (repo `roxakaxo/CALKALORIAS`, rama `main`, archivos en la raíz).
- La versión más reciente es la **v17** (`sw.js` → `const VERSION = 'calkalorias-v17'`). **Lo primero es comprobar que el repo tiene la v17.** Si no la tiene, el usuario sube el contenido del último `CALKALORIAS-app.zip` que le pasaron.

## 2. Reglas que no se rompen
1. **Gratis del todo.** Sin servidores propios, sin cuentas, sin APIs de pago y sin depender de Claude ni de ninguna suscripción. Solo GitHub Pages y servicios gratuitos que no requieren clave: Open Food Facts, ZXing por CDN, Google Fonts y el dictado del navegador.
2. **IA opcional**, con la clave gratuita de Google Gemini que el propio usuario pone en Ajustes. Se guarda en su móvil (kv `gkey`; modelo en `gmodel`, por defecto `gemini-3.8-flash`) y se llama directamente a `generativelanguage.googleapis.com/v1beta`. La app tiene que funcionar entera sin IA.
3. **Los datos viven en el móvil** (IndexedDB). Funciona sin conexión salvo lo que necesita internet: Open Food Facts, Gemini, el dictado y cargar ZXing la primera vez.
4. **Español de España** en toda la interfaz. Textos cortos y claros. Las kcal se presentan siempre como **estimación**.
5. **No romper lo que ya funciona.** Tras cada cambio: pruebas, capturas y subir la versión del service worker.

## 3. Archivos del repo
| Archivo | Qué es |
|---|---|
| `index.html` | **Toda la app** en un solo archivo: HTML, CSS y JS (unos 500 KB, unas 4.000 líneas) |
| `sw.js` | Service worker. Lo propio va primero a la red (sin conexión, copia guardada). Fuentes y CDN se sirven primero de la copia guardada. Las fotos de Open Food Facts van a la caché `calkalorias-fotos`, que se conserva entre versiones. Las navegaciones con `?a=` usan `ignoreSearch` |
| `productos.txt` | Más de 28.000 productos del súper (Open Food Facts, ODbL: mantener la atribución). Separado por tabuladores; el formato está en `herramientas/crear_productos.py` |
| `manifest.webmanifest` | Nombre, colores `#0b0d10` y 4 atajos del icono: Añadir, Vaso de agua, Escanear, Mi menú |
| `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Icono: anillo lima y llama sobre fondo oscuro |
| `sc-add.png`, `sc-agua.png`, `sc-scan.png`, `sc-rec.png`, `sc-menu.png` | Iconos de los atajos (192 px) |
| `LEEME.md` | Manual para el usuario. **Mantenerlo al día** con cada función nueva |

**Carpetas que no hace falta subir:**
- `herramientas/`: de aquí salen los datos. `alimentos.txt` + `meter_alimentos.py` → bloque `MAS` de `index.html`. `cadenas.txt` + `meter_cadenas.py` → bloque `FFX`. `bajar_productos.py CARPETA` + `crear_productos.py CARPETA` → `productos.txt`. No editar esos bloques a mano.
- `capturas-vNN/`: capturas de cada entrega. `herramientas/hacer_zip.py` crea `CALKALORIAS-app.zip` con lo que hay que subir.
- `backup/`: versiones anteriores (`CALKALORIAS-v16.zip`…). No borrar ni sobrescribir.
- `tests/`: `python tests/pruebas.py [carpeta_capturas]`. Usa Edge o Chrome sin ventana y solo la biblioteca estándar de Python.

**En cada versión nueva, la anterior va a `backup/`** (lo pidió el usuario). Lo hace solo `herramientas/hacer_zip.py`: pasarlo después de subir `VERSION` y comprobar que la anterior está en `backup/`.

**En cada entrega:** subir `VERSION` en `sw.js` (`calkalorias-v17`, `v18`…) y añadir los archivos nuevos a `CORE`. Si no, el móvil sigue con la versión vieja.
- GitHub Pages deja que el navegador use su copia guardada unos 10 minutos. Para ver la versión nueva: cerrar la app del todo y volver a abrirla.
- Esto ya provocó una confusión: el usuario no veía el micrófono porque su móvil seguía con la versión anterior. Para comprobar qué versión tiene, mirar el texto del buscador: «Busca o di: 2 huevos y un café…».

## 4. Cómo está hecho `index.html`
Todo el JS va dentro de **un único bloque `{ … }`** en un `<script>`. Las funciones declaradas son visibles en todo el bloque. Para variables globales que pueden leerse antes de inicializarse (por ejemplo desde `renderAll`), usar `var`, no `let` ni `const`, para no caer en la «zona muerta» (TDZ).

### Utilidades
`$`, `$$`, `norm` (quita tildes, pasa a minúsculas y junta espacios), `fmt`, `f1`, `fq`, `esc`, `cap`, `toast(msg, botón, acción)`, `st(sel, texto, error)`, `today()`, `addD(fecha, n)`, `pd(fecha)`, `shortD`, `r1`, `newId()`, `vib()`.

### Datos
- `store` (IndexedDB `calkalorias`, almacenes `entries` y `kv`; si falla, localStorage): `get`, `set`, `put`, `del`, `all`.
- Estado global `S`:
  - Diario y día: `S.all` (todas las entradas), `S.day`, `S.loaded`.
  - Perfil y objetivos: `S.obj`, `S.perfil`, `S.act`, `S.gastoCfg`.
  - Listas del usuario: `S.favs`, `S.recetas`, `S.recFav`, `S.misAl`.
  - Peso y agua: `S.pesos`, `S.pesoObj`, `S.agua`, `S.aguaCfg`.
  - Ayuno: `S.ayuno`.
  - Comidas: `S.comH` (horarios), `S.comPers` (comidas personalizadas).
  - Menú y compra: `S.plan`, `S.menuCfg`, `S.compra`.
- **Entrada del diario:** `{id, fecha:'AAAA-MM-DD', comida, creado (ms), nombre, kcal, p, c, g, items:[…], origen, resumen, mi/mc/mn (micros), img?, emo?, plan?}`.
  - `comida` puede ser `desayuno`, `mediamanana`, `comida`, `merienda`, `cena`, `picoteo` o `x:…` (comida personalizada). Constantes y funciones: `COMK`, `MICO`, `mealLabel`, `mkey`.
  - Cada elemento de `items`: `{nombre, gramos, ml, uds, gu, un:[sing, plur], kcal, p, c, g, mi, pros, contras}`.
  - `origen` sale en la app con las etiquetas de `ORIG` (foto, etiqueta, texto, código, receta, manual, recetario, rápido, menú…).
  - `img` es la URL https de la foto de Open Food Facts. `emo` es el emoji de la receta. `plan` (`'fecha|comida'`) indica que se apuntó desde el menú.
- `load()` lee el diario y llama a `renderAll()`. `renderAll` pinta Hoy, el diario, «Lo de siempre», la semana, las medias y la tarjeta del menú, y celebra el objetivo de proteína.
- Copias: `copiaData()` y `aplicarCopia(d, reemplazar)`. Llevan perfil, diario, favoritos, recetas, pesos, agua, plan, menuCfg y compra.

### Navegación
- `go(v, {keep, push})` cambia `body[data-vista]`. Las secciones llevan `[data-vw]`: `hoy`, `add`, `rec`, `prog`, `cfg`.
- `TIT` guarda los títulos y `#vT` es el título de la cabecera.
- Barra inferior: Hoy · Menú (`data-nav=rec`) · botón lima + (Añadir) · Progreso · Ajustes (`#cfgBtn`).
- La pestaña Menú tiene tres apartados, cambiados con `segGo('menu'|'rec'|'compra')`. El apartado elegido se recuerda en localStorage `calkalorias.seg`.
- Se usa `pushState`. `popstate` cierra primero las hojas abiertas (`#rcSheet` ficha de receta, `#qrS` QR) y después cambia de vista.
- Atajos `?a=add|agua|scan|rec|menu` → `atajo()`, que después limpia la URL.

### Diseño
- Tema oscuro con lima `#c6ff3d` (`--acc`), más un modo día. `data-theme` siempre está puesto (`dark`, `light` o `auto`; clave `calkalorias.tema`).
- Variables con `light-dark()`: `--bg`, `--card`, `--card2`, `--ink`, `--mut`, `--line`, `--acc`, `--acc-t` (texto en acento, legible en claro), `--acc-soft`, `--pro`, `--con`, `--cp`, `--cc`, `--cg`, `--agua`…
- Títulos en Archivo cursiva 900 en mayúsculas (`--dsp`); el resto en system-ui.
- Detalles visuales:
  - Anillo de kcal con degradado `#kGrad` y número animado (`cuentaK`, que no se anima si `navigator.webdriver`).
  - Transición al cambiar de vista (clase `vin`), confeti al llegar al objetivo de proteína y vibración (`vib()`).

### Buscador y productos del súper (v17)
- `prodLoad()` carga `productos.txt` (`PROD`, `PCOD` por código, `PMAR` marcas). `pQuery(q)` separa la tienda (`SUPW`) del resto. `prodSearch(q, n)` busca en la app y `prodNet(q, n)` en internet: `search.openfoodfacts.org` y, si no da nada, `cgi/search.pl`. Devuelve `null` si no hay red.
  - En `search.openfoodfacts.org` la tienda y la marca no entran en el texto: hay que pasarlas como `stores:"Lidl"` o `brands:"xx:lidl"`. Los filtros `*_tags` dan error 400.
- `sugRender()` pinta variantes (`data-sv`), alimentos (`data-sg`), cadenas (`data-sf`), productos (`data-sp`) y lo hallado en internet (`data-so`). Si nada encaja, busca solo a los 0,9 s (`sugNet`).
- `prodAbrir(o, gramos)` abre la ficha. `prodGuardar(o)` lo mete en `S.misAl` con `code`, `b`, `n`, `s`, `gr`, `ml`, `img` (en `FOODS` lleva `of`).
- `gotCode` usa la copia de la app si no hay red o el producto no está en internet.
- Cadenas: 8.º valor del producto = 1 → estimado, sale con «≈».

### Tabla de alimentos (1.982: 664 de `RAW` y 1.318 de `MAS`)
- `RAW`: `['nombre|alias|…', kcal, p, c, g, 'pro', 'contra']` por 100 g o 100 ml. Sin comillas simples dentro de los textos.
- Tablas de apoyo:
  - `MIC`: 11 micronutrientes por nombre (opcional).
  - `UDS0`: unidades `{'alias|alias':[g, singular, plural, d]}`.
  - `BEB`, `BEBRX` y `NOBEB`: detectan bebidas, que van en ml.
- Funciones: `FOODS` (cada alimento con `f.name`, `f.al` alias normalizados y `f.nm`), `findFood` (busca el alias más largo), `searchFoods`, `unidadDe`, `esBebida`, `esAlias`, `scaleMi`, `localSum`, `rules(kcal, p, c, g)`.
- **Tildes y mayúsculas dan igual** (todo pasa por `norm`). Los alias con «%» existen también sin «%», porque al dictar o en frases se pierde («chocolate 85%» = «chocolate 85»).
- Variantes que ya hay:
  - Chocolate al 50, 60, 70, 85, 90 y 99 %, sin azúcar y blanco.
  - Leches sin lactosa, yogures 0 % y griegos, quesos variados.
  - Panes, bollería por separado y productos «zero».

### Medidas caseras y frases libres
- `MED` (trozo, plato, ración, cucharada, cucharadita, onza, filete, lata, loncha, puñado, vaso, taza, caña…): cada medida lleva gramos por alimento (`f`), un valor por defecto (`d`) y, a veces, un alimento propio (`sol`, por ejemplo caña → cerveza).
- `MEDCOOK` pasa a la versión cocinada («un plato de lentejas» → lentejas guisadas).
- `parseMed(texto)` → `{n, unit, mult, food, hasN}`. `medG(unidad, alimento)` → gramos. Con pasta o fideos en seco y medidas de plato, divide entre 2,5.
- **`platoDe(texto)`** (v14) lee una descripción entera («fideos asiáticos en salsa de soja y teriyaki con pimiento y cebolla a la plancha y medio filete de secreto ibérico»):
  - Trocea el texto y busca el alias más largo con `alIndex()`.
  - Cantidad delante (`QPRE` + `parseMed`) o detrás («150 g»).
  - Papeles con `rolDe`: grasa, salsa, hierba, bebida, proteína, verdura o base. Con ellos pone cantidades por defecto: cucharada, ½ unidad de verdura si es acompañamiento, onzas de chocolate, 80 g en seco para pasta y arroz, 40 g de cereales…
  - Suma aceite si dice plancha, salteado o frito. Lista las palabras que no reconoce. Pone nombre al plato.
- Funciones alrededor: `multiDe`, `muOK`, `showMulti`, `sugMulti` (sugerencia «Apuntar N cosas»), `mLab`.
- **Voz:** `SpeechRecognition` en `#lMic` → `vozFin`, `lang es-ES`. El botón solo aparece si el navegador lo admite.

### Recetario y comida rápida
- `RECS`: 117 recetas propias `[nombre, cocina, tipo (desayuno|comida|snack|postre), min, raciones, emoji, vegetariano, [[ingrediente, g]], pasos]`.
  - 12 son tentempiés para media mañana y merienda, y hay desayunos veganos.
- `FFD` + `FFX`: 50 cadenas de comida rápida con menús.
- Funciones: `recAll()` (incluye las recetas del usuario), `recNut()`, `renderRecs()`, ficha `shRec(id, raciones)`, `recApuntar`, favoritas en `S.recFav`.

### Menú, compra y reparto del día (v15)
- Configuración `MCFG0`/`mcfg()`:
  - Días, comidas, estilo (`eq`, `pro`, `hc`) y tipo (`todo`, `veg`, `vegan`).
  - Lo que se evita (`EVITA`: lactosa, gluten, cerdo, pescado, frutos secos, huevo) y otras palabras libres. Tiempo máximo.
  - `sobras` (cocinar de más), `desFijo` (mismo desayuno), `auto` (cuadrar el día), personas.
- Generación:
  - `menuCrear(cfg, semilla)` con `rng`. `menuCands` y `menuPick` puntúan por kcal y macros, variedad y algo de azar.
  - `menuCuadra` ajusta raciones de ¼ en ¼ (entre 0,5 y 2) para cerrar el día.
- Uso:
  - `slotEstado` sabe si una comida ya está apuntada (por `entry.plan` o por otra entrada en esa comida).
  - `menuAjuste` cambia las raciones pendientes de hoy según lo ya comido y explica por qué.
  - `menuApuntar` («Me lo como»), `menuCambiar`, `renderMenu` y `renderMenuHoy` (tarjeta `#mnHoy` en Hoy).
- Compra: `compraLista()` en modo «lo que falta» o «todo», por personas.
  - Secciones en `CPSEC`; básicos de despensa aparte (`BASICO`); cantidades con `cpQty`.
  - Se puede tachar, añadir a mano y compartir.

### Progreso
- Semana (`#wk`), racha y medias de 7, 30 y 90 días (`renderMedias`).
- «Tu semana» (`#semSec`, `renderSemana`): lunes a domingo. `semDatos(lunes)` saca los datos, `semJuicio(W)` da `{bien, mal, idea}` sin IA. Hoy no cuenta; con menos de 3 días no opina; los micros solo se juzgan si el 60 % de las kcal los tiene. `renderSemHoy` es el aviso de lunes y martes (localStorage `calkalorias.semvisto`).
- Ayuno (`renderAyuno`: `#ayBox` en Hoy, `#ayHist` en Progreso). kv `ayuno`: `{plan, on (ms|null), meta, hist:[{id, ini, fin, meta}], ver, ign, avi}`. `ayIni`, `ayFin`, `checkAyuno` (cada 30 s), `ayLimpia` (al cargar o restaurar). `ayPuede()` lo oculta a menores y en embarazo o lactancia: no quitarlo.
- Peso con tendencia de 28 días (`pesoTrend`), peso objetivo (`S.pesoObj`) con fecha estimada (`pesoEta`) y gráfica SVG (`drawPeso`).

### Objetivos y gasto
- Al empezar (`obOpen`) se piden los datos y se calcula la energía con las ecuaciones NASEM. El usuario puede poner sus propias kcal y macros.
- `objDia(fecha)` → `{kcal, p, c, g, …}`. Límite diario fijo, más el gasto total aparte (pasos, ejercicio manual o fotos de Hevy con IA), siempre como estimación.

### Más funciones
- Agua con recordatorio y panel de micronutrientes.
- Modo unidades (huevos, piezas) y comidas por hora: desayuno 6–10, media mañana 10–13, comida 13–16:30, merienda 16:30–20, cena 20–24, más comidas personalizadas.
- Exportar a CSV, copia de seguridad JSON y «Enviar como archivo» (Web Share).
- **Pasar datos por QR animado sin servidores:**
  - Generador de QR propio (`QR.encode`). Los datos van comprimidos con gzip (`CompressionStream`) y en base45, partidos en trozos `CK1:SID:i:n:`.
  - Se leen con `BarcodeDetector` o, si no está, con ZXing por CDN.
- **Escáner de código de barras:** Open Food Facts API v2 (`OFF_FIELDS`) más ZXing de respaldo (`loadZX`).
  - La foto del producto (`image_front_small_url`) se guarda en `entry.img` y sale en el resultado, el diario y «Lo de siempre».

### Para pruebas
Con `localStorage.ckdebug = '1'` se expone `window.__ck` con: `platoDe`, `parseMed`, `findFood`, `unidadDe`, `medG`, `searchFoods`, `ffSearch`, `menuCrear`, `recAll`, `menuAjuste`, `compraLista`, `slotEstado`, `kOf`, `menuObj` y `recById`.

## 5. Cómo probar
- Comprobar la sintaxis: extraer el último `<script>` de `index.html` a un `.js` y pasar `node --check`.
- **Playwright (Python) con Chrome sin ventana** contra `python3 -m http.server` en la carpeta del repo.
  - Bloquear las peticiones externas, salvo Google Fonts.
  - Simular `SpeechRecognition`, `BarcodeDetector`, `getUserMedia` y las respuestas de Open Food Facts.
  - Para meter datos de prueba: Ajustes → Copia → restaurar un JSON de ejemplo.
- `tests/pruebas.py` cubre alimentos, frases, buscador, guardar, código sin red, cadenas, resumen semanal, ayuno y arranque sin conexión (no hace falta Playwright). Faltan por cubrir:
  - Varias cosas de una vez y voz.
  - «Como ayer», medias y peso, atajos.
  - QR de ida y vuelta.
  - Frases libres, recetario y comida rápida.
  - Menú, cambiar, apuntar, reparto y compra.
  - Fotos de productos, copias, medidas caseras y comidas personalizadas.
- **Capturas tras cada cambio visible, en móvil (390×844) y ordenador (1280×880), en modo noche y en modo día.** El usuario las quiere ver siempre.

## 6. Historial
- **v1–v8:**
  - Base: foto, manual, plato casero, pros y contras, modo oscuro, renombrada a CALKALORIAS.
  - Objetivos: macros editables, micros, onboarding NASEM, 13 mejoras, agua con recordatorio.
  - Registro: ejercicio y pasos, modo unidades, comidas por hora, bebidas en ml, límite diario más gasto total.
- **v9:** más de 400 alimentos y kcal manuales.
- **v10:** rediseño deportivo (oscuro con lima) y modo día.
- **v11:** recetario (100 recetas de muchas cocinas), recetas propias, menús de 14 cadenas de comida rápida.
- **v12:** medidas caseras («un trozo de roscón») y comida navideña.
- **v13:**
  - Voz y varias cosas de una vez, «Como ayer», atajos del icono.
  - Medias de 7, 30 y 90 días, peso objetivo con fecha estimada.
  - Pasar datos por QR o archivo.
- **v14:** lectura de frases enteras (`platoDe`), búsqueda sin tildes, alimentos nuevos (verduras, Heura, naan…).
- **v15:**
  - Menú automático, lista de la compra y reparto del día.
  - Fotos de productos, pulido visual, 17 recetas nuevas, atajo «Mi menú».
  - Arreglado el cuadro invisible al crear una comida personalizada.
- **v16:**
  - 207 alimentos nuevos con variantes; cruasán, donut, magdalena y jamón ibérico con valores propios.
  - Alias sin «%» y botón «Buscar en productos del súper».
- **v17:**
  - 1.318 alimentos nuevos, 36 cadenas más (1.045 productos y 178 menús estimados) y 28.500 productos del súper.
  - Buscador: variantes, tiendas y marcas, búsqueda sola en internet y guardado automático.
  - Ayuno intermitente con historial y «Tu semana» (resumen semanal sin IA).

## 7. Pendiente e ideas

Ideas propuestas frente a Fitia que aún no se han hecho (el usuario elige cuáles):
- Medidas corporales y % de grasa estimado, con fotos de progreso guardadas solo en el móvil.
- Comparar alimentos lado a lado.
- Seguir ampliando la base de datos.
- Plan en PDF.

Límites de una app web (decírselo con claridad si lo pide):
- No hay Health Connect ni Apple Health.
- No hay widgets reales en la pantalla de inicio.
- No hay avisos con la app cerrada.
- Nada en tiempo real entre usuarios, porque haría falta un servidor.

Sin probar en un móvil real: el dictado por voz y el QR con la cámara. En iPhone, el dictado puede no ir dentro de la app instalada; la alternativa es el micrófono del teclado. Los atajos del icono solo existen en Android.

Si se publica: revisar las condiciones de Open Food Facts (licencia ODbL para los datos y licencias de las fotos).

## 8. Cómo trabajar con el usuario
- Español de España, de tú y en tono cercano (él escribe «jefe», «tío»…). Nada técnico: no maneja Git y necesitó ayuda paso a paso con GitHub. Explicar los pasos de forma sencilla.
- Proponer mejoras numeradas cuando las pida; él contesta con los números que quiere («Mejoras 1, 2 y 3»).
- Hacer el trabajo completo, probarlo y entregar con:
  - Un resumen corto de lo nuevo.
  - Capturas en móvil y ordenador.
  - Cómo actualizar: commit y push, y en el móvil cerrar y abrir la app.
  - Lo que no se ha podido comprobar.
- Las kcal son aproximadas: decirlo siempre que se den cifras nuevas.
