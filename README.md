# COSAM · Prototipo académico · La Reina

## Versión reconstruida con base en Certamen02labWEB, 13 láminas, y el recorrido visual del video de correcciones

**Tecnologías:** HTML, CSS, JavaScript puro (sin React ni Vite). **Tipografía:** Fira Sans, cargada desde Google Fonts (requiere conexión para la fuente; existe una tipografía de reserva). **Visuales:** fondo azul obtenido del PDF, video local animado en bucle de 8 segundos, imagen azul/verde y logotipo extraídos del PDF.

Esta entrega fue maquetada tomando como referencia la posición, colores, tipografía, tamaños relativos, jerarquía e interacciones visibles. No es una copia de código del video. **No se pudo transcribir de forma verificable el audio hablado**, así que cualquier corrección exclusivamente oral que no aparezca visualmente deberá contrastarse con una transcripción.

## Cómo probar en tu computador

Descomprime el ZIP y abre `index.html`. Todos los archivos están juntos: **no muevas las imágenes ni el video a otra carpeta**, porque las rutas ya apuntan a esta estructura.

Para una vista más realista en VS Code usa la extensión Live Server o ejecuta en esta carpeta `python -m http.server 8000` y abre `http://localhost:8000/`.

## Publicar en GitHub Pages (sin borrar tu repositorio antiguo)

La forma más segura para no mezclar archivos de versiones previas es crear un repositorio **nuevo** llamado, por ejemplo, `cosam-diseno-fira`, y subir únicamente todos los archivos de esta carpeta, no la carpeta ni el ZIP. Esto también te deja conservar una copia intacta de la web anterior.

En GitHub: **Add file → Upload files**, suelta todos los archivos directamente en la raíz y confirma. Después **Settings → Pages → Deploy from a branch → main → /(root) → Save**. La web se publica en `https://TU-USUARIO.github.io/cosam-diseno-fira/`.

Si prefieres mantener el repositorio anterior, puedes subir los archivos del ZIP en la raíz y **reemplazar aquellos con el mismo nombre**. Los archivos viejos que no forman parte de esta entrega no se usan, pero pueden confundir al editarlos; por eso se recomienda un repositorio limpio.

## Pantallas

- `index.html`: portada original; video azul/turquesa en bucle y botón ingresar.
- `login.html`: Bienvenido/a, correo, contraseña, Recordarme, ¿Olvidaste tu contraseña?, Registrarse.
- `panel.html`: Panel general, 128 pacientes en espera, alertas recientes y métricas 10/03/03.
- `pacientes.html`: pacientes asignados, buscador y filtros.
- `ficha.html`: ficha y pestañas Resumen / Evolución / Alertas.
- `dispositivos.html`: estado Pulsera / Compañero y calendario mensual.
- `notificaciones.html`: alertas recientes de pacientes por clasificación.
- `desconectados.html`: lista de dispositivos desconectados.
- `alertas.html`: alertas urgentes/prioritarias; ver detalles / marcar recibido (local al navegador).
- `lista-espera.html`: registro, indicadores 128/96, buscador y filtros.
- `espera-ficha.html`: ficha administrativa de paciente en lista de espera.

## Personalización

- **Textos y navegación:** `app.js`, cerca de cada función `render...()`.
- **Colores, tamaño y márgenes:** `styles.css`.
- **Tipografía:** `Fira Sans` en `styles.css` y enlace a Google Fonts en los HTML.
- **Fondo animado:** `aurora.mp4` y `aurora-poster.jpg`.
- **Imagen de acceso:** `imagen-acceso.png`.
- **Logo:** `logo-la-reina.png`.

## Aviso sobre seguridad y privacidad

Este es un **prototipo académico visual**: el botón de la pantalla de acceso va al panel sin autenticar, las estadísticas y registros son ficticios y los controles no se conectan a una base de datos. La gestión de alertas cambia solamente la pantalla actual. Para evitar divulgar datos personales en GitHub Pages público, los nombres y números de identidad visibles en el PDF se han sustituido por valores de demostración. No utilices esta versión con datos reales de pacientes ni claves institucionales. Se requeriría autenticación, autorización, registro de auditoría, cifrado y una infraestructura clínica segura antes de cualquier uso real.

## Verificaciones realizadas

- Las 11 rutas se renderizaron a 1280 × 720 y 390 × 844 mediante Chromium.
- Cero errores de ejecución JS en esas pruebas; sin desbordamiento horizontal.
- Se probaron pestañas, buscador, modales, marcado de recibido y calendario.
- La estructura y las rutas de los recursos locales se revisaron.
- El MP4 fue codificado en H.264 a 960 × 540, 24 fps, 8 s, sin audio; usa la imagen de respaldo si el video no carga.
- Para verificar la tipografía exacta conviene abrir la web publicada con conexión a internet: los ensayos en el entorno se realizaron con la fuente de reserva, porque la navegación a URLs está restringida.


## Ajustes de la revisión corre3

- Calendario de los meses octubre, noviembre y diciembre de 2026 con días correctos, selección y episodios de ejemplo claramente identificados.
- Rangos de **10, 30 y 90 días** en Evolución y Alertas; el gráfico es ilustrativo y cambia al seleccionar otro rango.
- Pantalla de dispositivos desconectados: «Ver últimos registros» abre una ventana explicativa, y la flecha lleva al calendario. Los estados desconectados se muestran fielmente para P-070, P-034 y P-08.
- Marcar recibido actualiza el contador y mantiene el estado durante la sesión del navegador (solo datos de muestra).
- La ficha administrativa usa el código del paciente que se selecciona desde la lista.
- Se comprueba que el formulario de demostración no avance con los campos vacíos.
- Fira Sans permanece enlazada con Google Fonts, con sans-serif del sistema como alternativa.

**Limitación importante:** el video muestra el recorrido en pantalla, pero no se obtuvo una transcripción fiable del audio. Los ajustes verificables visualmente se incluyen aquí; las solicitudes narradas exclusivamente por voz todavía requieren verificación humana.
