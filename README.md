# COSAM · Versión 4 — correcciones del video / calendario coherente

Prototipo **académico y de demostración** de la Plataforma de monitoreo y seguimiento clínico (La Reina). Implementación en **HTML + CSS + JavaScript puro**, sin Node, Vite, servidor de aplicaciones ni base de datos. Maquetación conservada de las 13 láminas entregadas; tipografía **Fira Sans** enlazada en cada HTML desde Google Fonts (con reserva tipográfica si se abre sin conexión).

## Qué cambia en esta versión

**Una sola fuente de datos.** `datos.js` define los 128 pacientes ficticios, sus códigos, edades, días de espera, fechas de derivación, CESFAM, estado, equipo asignado, dispositivos, alertas y notificaciones. Las fichas y los listados consultan esos mismos objetos. P-024 siempre es el mismo paciente en Pacientes, Resumen, Evolución, Alertas y Calendario. Lo mismo ocurre con P-081, P-051 y los demás. Ninguna información clínica publicada identifica personas reales.

**Totales coherentes.** 128 pacientes en lista de espera, 96 con seguimiento, 10 asignados, 3 dispositivos desconectados, 3 notificaciones y 3 alertas. Los listados contienen todos los registros que anuncian sus contadores (no sólo dos pacientes repetidos).

**Calendario con actividad diaria.** El archivo `datos.js` genera un historial distinto por paciente, mes y fecha durante los 12 meses de 2026. Es seudoaleatorio **con semilla determinista**: al volver a abrir un paciente, el mismo día mantiene sus crisis y horarios, y no se mezclan los registros de otra persona.

- Cada mes tiene entre **12 y 18 días naranjas** por paciente.
- Un día **naranja tiene entre 5 y 7 crisis**; ninguno tiene menos de cinco.
- Los días restantes tienen **0, 1 o 2 crisis**; todos pueden abrirse y muestran un resultado, incluso si no hubo ninguna.
- Al seleccionar cualquier día aparece **“Actividad durante el día”**, el número de crisis y la lista `Crisis 1 · Hora`, `Crisis 2 · Hora`, etc.
- El calendario tiene todos los días del mes correcto, incluye febrero de 28 días y muestra el día seleccionado.
- P-024 y P-081 tienen distribuciones distintas; todos los demás también. Los datos simulados no cambian al recargar el sitio.
- Los registros de Evolución se calculan desde esta misma fuente; las alertas de ejemplo enlazan a la ficha correspondiente. Dos fechas especiales del prototipo están garantizadas: P-024 el 26/11 y P-083 el 29/11.

**Botones y recorridos.** Portada → Acceso (demostrativo) → Panel; Panel → Pacientes, Notificaciones, Dispositivos desconectados; Pacientes → Ficha → Resumen / Evolución / Alertas → Calendario; Alertas → detalles y MARCAR RECIBIDO; Lista de espera → ficha administrativa del paciente elegido. El registro «Recibido» se mantiene sólo durante la sesión del navegador.

## Archivo por archivo

- `index.html` — inicio con video azul-turquesa en bucle.
- `login.html` — ingreso de demostración (no autentica realmente).
- `panel.html` — indicadores y accesos.
- `pacientes.html` — diez pacientes asignados, buscador, orden, estado.
- `ficha.html` — ficha de un paciente mediante `?id=P-024`, con tres pestañas.
- `dispositivos.html` — calendario individual: `?id=P-081&month=12&day=15`.
- `notificaciones.html` — tres notificaciones con filtros.
- `desconectados.html` — P-070, P-034 y P-08; estados únicos de dispositivos.
- `alertas.html` — tres alertas y marcación «recibido».
- `lista-espera.html` — 128 fichas de lista de espera y 96 con seguimiento.
- `espera-ficha.html` — ficha administrativa del `id` elegido, con derivación y tiempo que coinciden.
- `datos.js` — **fuente única y generador de crisis**; editar aquí sólo si cambias datos de muestra.
- `app.js` — vistas, enlaces y controles interactivos.
- `styles.css` — todos los estilos, incluida la tipografía Fira Sans.
- `aurora.mp4`, `aurora-poster.jpg`, `imagen-acceso.png`, `logo-la-reina.png` — medios locales.

**Hay 19 archivos en total, incluido este README.** Déjalos todos directamente en el mismo nivel del repositorio de GitHub. No hace falta una subcarpeta `assets`.

## Publicar en GitHub Pages sin mezclar versiones

Recomendación: conservar el repositorio anterior intacto y crear uno nuevo (por ejemplo, `cosam-corre4`). En GitHub: **New repository → Public → Create → Add file → Upload files**. Descomprime el ZIP, abre la carpeta, selecciona **los 19 archivos que contiene** y arrástralos, no arrastres el ZIP ni la carpeta que los contiene. Confirma con **Commit changes**. En **Settings → Pages**: `Deploy from a branch`, rama `main`, carpeta `/(root)`, guarda. Cuando finalice la publicación abre **Visit site**.

No se necesita `npm`, `npm install`, React ni otras dependencias de compilación.

Para probar localmente también puedes abrir `index.html` o ejecutar `python -m http.server 8000` desde la carpeta y visitar `http://localhost:8000`.

## Verificación realizada

1. Se inspeccionaron los fotogramas del video `corre4.mp4` a intervalos y se utilizaron sus correcciones textuales aportadas en la conversación. El audio hablado **no pudo transcribirse de modo verificable**.
2. Se validó la sintaxis de `app.js` y `datos.js` con Node.js.
3. Se renderizaron las 11 pantallas en Chromium mediante inserción local de HTML/CSS/JS (la navegación HTTP local estaba bloqueada por el entorno).
4. Se comprobó que todas las rutas `href` internas apuntaran a archivos existentes; se corrigió `espera-ficha.html`.
5. Se probaron calendario (31 y 30 días, febrero de 28), apertura de cada día, estados naranja/blanco, cambio de mes, filtros, búsqueda, orden, pestañas, tendencias y marcas de recepción de alertas.
6. Auditoría de **46.720 días** (128 pacientes × todos los días de 2026): cero incumplimientos de las cantidades 0–2 / 5–7, cero días sin objeto diario, cero discrepancias entre fecha de derivación y días en espera.
7. Se comprobó la disposición móvil a 390 px cuando la página se abre inicialmente con ese ancho, sin desbordamiento horizontal en las pantallas principales.

## Privacidad y alcance

Todo el contenido de pacientes y episodios es **inventado para simular el funcionamiento de la interfaz**. El calendario de diciembre de 2026 está lleno de ejemplos hipotéticos, **no de episodios médicos futuros conocidos**. No utilizar este proyecto para atención de pacientes, monitoreo real, registro de urgencias ni acceso institucional. GitHub Pages aloja contenido estático público: el formulario de acceso **no valida credenciales** y la acción «Marcar recibido» no comunica nada a un servicio médico. Si se quiere convertir en sistema real harán falta backend, gestión de identidad, autorización por roles, almacenamiento seguro, auditoría y una revisión rigurosa de privacidad y seguridad clínica.
