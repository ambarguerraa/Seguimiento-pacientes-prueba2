# COSAM La Reina — Plataforma de seguimiento (maqueta web)

**Versión actualizada del prototipo visual del Certamen 02 Lab WEB (13 páginas) y recorrido del video de correcciones.**

## Para subir a tu GitHub sin complicarte

1. Descarga `COSAM_WEB_ACTUALIZADA_GITHUB.zip` y haz clic derecho → **Extraer todo**.
2. Entra a tu repositorio `Seguimiento-pacientes-prueba2`, pestaña **Code/Código**.
3. Haz clic en **Add file / Agregar archivo → Upload files / Cargar archivos**.
4. **Abre la carpeta extraída y arrastra TODO lo que hay dentro** a la raíz del repositorio. No arrastres el ZIP cerrado ni la carpeta contenedora. No hay subcarpetas en esta versión.
5. Confirma mediante **Commit changes / Confirmar cambios**. Si GitHub pide confirmar el reemplazo de archivos con el mismo nombre, acepta.
6. Comprueba en **Settings → Pages** que la fuente sea **Deploy from a branch**, rama **main**, carpeta **/(root)**.
7. Tu dirección web: https://ambarguerraa.github.io/Seguimiento-pacientes-prueba2/

**No necesitas eliminar archivos anteriores para probar esta versión.** Los archivos con nombres diferentes (`estilos (2).css`, archivos de una carpeta vieja) no interfieren con los archivos que usa el nuevo `index.html`. Podrás hacer limpieza después de comprobar la publicación.

## Qué páginas contiene

| Archivo | Pantalla | Referencia |
|---|---|---|
| `index.html` | Portada con aurora azul/turquesa en bucle | PDF 1 |
| `login.html` | Bienvenido/a y entrada demostrativa | PDF 2 |
| `panel.html` | Panel general, alertas recientes y 3 tarjetas | PDF 3 |
| `pacientes.html` | Pacientes asignados: buscar y ordenar | PDF 4 |
| `ficha.html` | Ficha, pestañas Resumen/Evolución/Alertas | PDF 5, 7 y 8 |
| `dispositivos.html` | Pulsera/Compañero, mes y calendario de crisis | PDF 6 |
| `notificaciones.html` | Últimas notificaciones y clasificación | PDF 9 |
| `desconectados.html` | Dispositivos sin conexión y últimos registros | PDF 10 |
| `alertas.html` | Alertas, Ver detalles y Marcar recibido | PDF 11 |
| `lista-espera.html` | Lista de espera, búsqueda y filtros | PDF 12 |
| `espera-ficha.html` | Ficha de paciente en lista de espera | PDF 13 |

## Editar palabras y colores

- **`textos.js`**: edita los títulos y textos principales entre comillas.
- **`styles.css`**: cambia colores en las variables `:root`, fuentes, tamaños, bordes y disposición.
- **`app.js`**: contiene las pantallas, datos de ejemplo, enlaces y comportamientos. Si cambias elementos clínicos, mantén datos sintéticos y nunca publiques información real en este repositorio público.
- **`aurora.mp4` y `aurora-poster.jpg`**: fondo animado y su imagen de respaldo.
- **`imagen-acceso.webp`**: ilustración azul/verde de la pantalla de entrada.
- **`logo-la-reina.png`**: marca de La Reina usada en la referencia.

### Probar sin publicar

Puedes abrir `index.html` directamente en tu navegador. Si el navegador bloquea alguna función del sistema de archivos local, utiliza un servidor estático (`python -m http.server 8000`) y visita http://localhost:8000.

## Limitaciones de seguridad (muy importante)

Esto es **una maqueta académica de navegación**, no una plataforma clínica de producción. **No existe un servidor, autenticación institucional, base de datos, comunicaciones de dispositivos ni envío de alertas a profesionales**. El botón de acceso lleva al panel de demostración y la confirmación de alertas solo cambia la apariencia en la sesión de ese navegador.

Los identificadores, métricas y episodios son ficticios. Los nombres y RUT de las láminas de referencia fueron sustituidos por indicaciones de demostración para no publicar datos personales en GitHub Pages. No introducir credenciales o antecedentes clínicos reales.

Para uso médico efectivo se requieren validación de identidades, permisos por rol, API y base de datos seguras, registros de auditoría, integración validada de dispositivos y protocolos clínicos reales.
