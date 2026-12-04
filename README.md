# BuscaDOCs 3.4 — Documentos emitidos al Ministerio

## Despliegue
Descomprime el ZIP y sube su contenido a GitHub. Importa el repositorio en Netlify. El archivo netlify.toml configura `npm run build`, `dist`, `netlify/functions` y Node 22. No arrastres el código fuente a Netlify Drop: necesita compilación y funciones.
En Netlify, Project configuration → Environment variables → Add a variable, crea `ADMIN_PASSWORD` con una contraseña privada de al menos 12 caracteres, disponible para Functions (o todos los ámbitos). No pongas la contraseña en GitHub ni en el código. Despliega nuevamente. No necesitas Identity. En el pie de la web, abre Área de administración e introduce la contraseña. La sesión dura ocho horas; cambiar la contraseña invalida sesiones anteriores. Cerrar sesión elimina la cookie del navegador. El límite de intentos por IP es básico, no garantiza protección ante ataques distribuidos.

## Datos
Sube un archivo XLSX y selecciona la hoja. Encabezados: CODIGO, FECHA DE EMISIÓN, DOCUMENTO, ASUNTO (primeras 30 filas). Corrige filas observadas antes de publicar. La clave es HT + documento. Por defecto se actualizan y agregan registros; puedes elegir reemplazo completo. Se mantiene una copia anterior. Límite de carga: Excel 10 MB, JSON 4 MB, 20.000 filas. El almacén `mesadoc` se conserva para mantener datos de la versión previa si se despliega en el mismo sitio. En otro sitio debes cargar el Excel nuevamente. La consulta es pública por defecto; no subir información confidencial. Opcionalmente PRIVATE_SEARCH=true restringe consultas al administrador también. Usar un sitio separado para pruebas; no admite actualizaciones concurrentes.

## Impresión
Cada ticket incluye el escudo institucional original. Imprimir selecciona un único ticket; Imprimir página incluye los resultados de la página actual (hasta 20). El navegador permite guardar como PDF. El encabezado, buscador y botones se ocultan al imprimir.

Puedes marcar tickets en varias páginas de la misma búsqueda y pulsar Imprimir selección. Una búsqueda nueva o cambio de filtro de año o modalidad limpia la selección. Limpiar selección desmarca todos.

## Verificación
`npm install`, `npm test`, `npm run build`. Ejecutar las pruebas de búsqueda, actualización y autenticación con npm test. La compilación e integración Netlify no pudieron verificarse porque el entorno no resolvió registry.npmjs.org. No incluye XLS antiguo, PWA ni modo oscuro.

## Destinatario y tickets V3
El destinatario se lee siempre de la columna K (11), independientemente de su encabezado. Los registros antiguos o sin valor muestran «No registrado». Al agregar/actualizar, un destinatario vacío conserva el dato anterior; el reemplazo completo utiliza solo el Excel nuevo. Para incorporar destinatarios históricos, vuelve a cargar el Excel completo con dicha columna. Los comprobantes alargados muestran escudo, HT, fecha, documento, destinatario y asunto; la impresión conserva esos campos y oculta acciones. Son consultas informativas, no cargos de recepción.

## Versión 3.3
Recarga el Excel original y selecciona la hoja correcta. Comprueba la muestra de destinatarios de K. Si hay fórmulas, recalcula y guarda el Excel. Los destinatarios vacíos generan un aviso, pero no bloquean la publicación. En reemplazo completo se muestran como «No registrado». En actualización incremental se conserva el destinatario anterior si existe. El panel muestra los conteos guardados. Los registros históricos no incluidos en el Excel pueden seguir sin destinatario.

## Versión 3.4
Se permite publicar y reemplazar el Excel con destinatarios vacíos. La comprobación posterior compara los datos efectivamente esperados tras la actualización, incluyendo los destinatarios históricos conservados.
