# UAPPA · Alianza del Humea

Aplicación local de agenda con inicio de sesión por correo o teléfono, permisos en el backend y diseño basado en la referencia suministrada. Backend Node.js + Express, frontend React + Vite + TypeScript y base SQLite compatible con una futura migración a Cloudflare D1.

## Ejecutar en local

Necesitas **Node.js 24 o superior**. No necesitas Docker, instalar SQLite ni configurar una cuenta de nube.

Descomprime, abre la carpeta descomprimida en Visual Studio Code y ejecuta desde esa carpeta:

```sh
npm.cmd install
npm.cmd run dev
```

Abre **http://localhost:5173**. La API se ejecuta en http://localhost:3001. Deja la terminal abierta. Detén con Ctrl+C.

Esta entrega conserva las cuentas y contraseñas de la base que suministraste. Inicia sesión con tus credenciales actuales. Si eliminas la base o ejecutas con una base vacía, aparecerá «Crear cuenta inicial» para definir el primer coordinador; no hay contraseñas públicas predeterminadas.

## Accesos actualizados

| Rol           | Identificador                   | Alcance                                           |
| ------------- | ------------------------------- | ------------------------------------------------- |
| Coordinador   | diruaapa@alhumea.com            | Todas las tareas, asignación y gestión de cuentas |
| Gerencia      | Correo configurado desde Equipo | Todas las tareas, asignación y gestión de cuentas |
| Administrador | adminuaapa@alhumea.com          | Solo sus propias tareas                           |
| Analista      | tecnicouaapa@alhumea.com        | Solo sus propias tareas                           |
| Técnico       | +57 320 4997877                 | Solo sus propias tareas                           |

Las contraseñas actuales se conservan. El técnico figura como perfil; si aún aparece «Sin acceso configurado», coordinación o gerencia debe habilitar su contraseña desde Equipo. Gerencia conserva acceso a todas las tareas. Los teléfonos se aceptan con o sin +57 y con espacios.

## Actualizar una instalación que ya usas

1. Detén ambos servidores con Ctrl+C.
2. Haz una copia de seguridad de TODA tu carpeta anterior, especialmente `apps/api/data/` y el archivo `.env` si existe.
3. Descomprime esta entrega en una carpeta nueva. No reemplaces tu carpeta anterior directamente.
4. Si desde el envío del ZIP creaste o modificaste información, copia tu carpeta anterior `apps/api/data/` completa a la carpeta nueva antes de arrancar, reemplazando la base incluida. Copia también tu `.env` si personalizaste la configuración.
5. Ejecuta `npm.cmd install` y `npm.cmd run dev` desde la raíz nueva. Las migraciones se aplican automáticamente; no modifican las contraseñas ni borran tareas.

La migración mueve los identificadores de los perfiles iniciales de coordinación y análisis a los correos confirmados. Si uno de esos correos ya pertenece a una cuenta adicional, la actualización se detiene y revierte la migración; resuelve primero esa duplicidad en la versión anterior. No edites migraciones ya aplicadas.

## Nuevo estado y evidencias

Selecciona **No se puede realizar** al crear o editar una tarea. Aparece un panel de evidencias y se exige al menos un archivo para guardar. La API aplica la misma regla aunque se envíe una solicitud sin usar el formulario.

- Formatos: PDF, Word (`.doc`, `.docx`), PNG, JPG/JPEG, WEBP, Excel (`.xls`, `.xlsx`) y TXT.
- Máximo: 5 archivos por tarea, 10 MB por archivo.
- Se puede descargar, quitar o reemplazar un adjunto. La tarea no puede quedarse sin archivos mientras conserve ese estado.
- Cambiar a otro estado conserva las evidencias para consulta.
- Solo las personas autorizadas para ver la tarea pueden descargar sus archivos.
- Los archivos se guardan en `evidence/` junto al archivo SQLite, normalmente `apps/api/data/evidence/`. Respalda siempre TODA la carpeta `data/`, no solo SQLite.
- El guardado de la tarea y sus metadatos es transaccional. Las cargas rechazadas se limpian. No hay análisis antivirus en esta versión local.

El campo **Lugar o destino de la actividad** identifica dónde se va a realizar: plantación, lote, oficina o sala. También admite un enlace de reunión virtual.

El diseño incorpora tarjetas y eventos con colores por estado, un indicador rosa para las actividades no realizables y modales con encabezados y formularios más coloridos. Se mantiene la pantalla completa y la adaptación a móvil.

## Pantalla completa

El login y la aplicación ocupan todo el ancho y el alto disponible de la ventana del navegador, sin la tarjeta exterior centrada ni los márgenes grandes. El calendario ajusta su alto al tamaño de la ventana. El formulario mantiene un ancho cómodo de lectura dentro del panel derecho y, en móvil, pasa a una sola columna. No requiere activar F11 ni conceder permisos del navegador.

## Crear los accesos del equipo

1. Inicia sesión como coordinador o gerente.
2. Entra a **Equipo**.
3. Usa **Agregar integrante**, o **Configurar acceso** sobre uno de los integrantes iniciales.
4. Define nombre, correo o teléfono, rol y contraseña inicial. Puedes dejar o desactivar la cuenta.
5. Cada persona inicia sesión con su correo o teléfono y contraseña; puede cambiar su contraseña desde el menú de usuario.

Para gerencia crea un integrante con el rol **Gerencia**. Las cuatro categorías anteriores se conservan y se añade este quinto rol.

## Permisos

| Función                                           | Coordinador / Gerencia | Administrador / Analista / Técnico |
| ------------------------------------------------- | ---------------------- | ---------------------------------- |
| Ver y gestionar todas las tareas                  | Sí                     | No; solo las propias               |
| Asignar tareas al equipo                          | Sí                     | No                                 |
| Consultar el equipo completo                      | Sí                     | No; solo su perfil                 |
| Descargar evidencias                              | Todas                  | Solo las de sus tareas             |
| Gestionar cuentas, roles y contraseñas del equipo | Sí                     | No                                 |
| Cambiar contraseña propia                         | Sí                     | Sí                                 |

Los permisos se verifican en la API, también para descargar evidencias.

## Diseño

- Marca Alianza del Humea / UAPPA, verdes, crema, lima y detalles naranja.
- Login en dos paneles con la frase «Conectamos equipos. Cultivamos resultados.».
- Vista mensual inicial; también hay vistas de semana y día.
- Tarjetas de actividades, pendientes, en progreso y completadas.
- Calendario a la izquierda; próximas actividades y resumen del equipo a la derecha.
- Menú de usuario, cierre de sesión y cambio de contraseña.
- Avatares con iniciales reales de cada nombre; no se inventan fotografías de los usuarios.
- Tipografías incluidas como dependencias y servidas desde la aplicación; no necesita Google Fonts en ejecución.

Los números y las actividades corresponden a la base de datos: no se generan tareas falsas para rellenar el diseño. La campana muestra próximas actividades, no notificaciones por correo.

## Contraseñas y sesiones

Las contraseñas se guardan con scrypt, sal aleatoria y parámetros de costo. Las sesiones se almacenan en SQLite con el token hasheado y una cookie HttpOnly y SameSite=Lax. Las escrituras requieren un token CSRF de la sesión. Ni contraseñas ni tokens de sesión se guardan en localStorage.

Sin Recordarme: cookie de sesión, con validez máxima de 8 horas en el servidor. Con Recordarme: 14 días. Cerrar sesión revoca el token en el servidor. Desactivar una cuenta, cambiar su rol o restablecer su contraseña cierra sus sesiones. No se permite desactivar o quitar el rol al último coordinador o usuario de gerencia activo.

**¿Olvidaste tu contraseña?** permite solicitar recuperación. Coordinación gestiona las solicitudes desde Equipo y autoriza un enlace temporal al contacto registrado. Los envíos reales requieren configurar SMTP y/o SMS, según se explica en `docs/NOTIFICACIONES.md`.

El servidor se enlaza a 127.0.0.1 para pruebas locales. Antes de publicar se debe configurar HTTPS, cookies seguras, orígenes permitidos y la conexión remota a D1. Esta entrega sigue siendo local.

## Datos y actualización desde la versión anterior

La base se crea automáticamente en **`apps/api/data/uappa.sqlite`**. Reiniciar no borra las tareas. Las migraciones se aplican al arrancar y mantienen checksum.

Si ya creaste tareas con la versión anterior:

1. Detén la aplicación anterior.
2. Extrae esta versión en otra carpeta.
3. Copia la carpeta completa `apps/api/data` anterior al mismo lugar de esta versión, antes de arrancar.
4. Ejecuta `npm install` y `npm run dev`.
5. Crea el primer coordinador y configura acceso a los integrantes existentes desde Equipo.

La migración conserva tareas, responsables e historial. La cuenta inicial se asocia al perfil de coordinador existente, si lo hay. Los otros integrantes anteriores conservan sus tareas y no pueden iniciar sesión hasta que coordinación o gerencia configure su correo o teléfono y contraseña.

Para exportar SQL:

```sh
npm run db:export
```

Se guarda en `exports/` con esquema, datos, historial y cuentas, pero sin sesiones activas. Incluye hashes de contraseñas: conserva esa exportación de forma privada. Se probó su restauración en SQLite. La entrega incluye una copia de la base suministrada originalmente, no tus cambios locales posteriores. Conserva tu base de trabajo al actualizar. Las exportaciones se excluyen del ZIP; los datos y credenciales se excluyen de Git.

## Compilación y pruebas

```sh
npm run build
npm test
```

Para servir el frontend compilado y la API juntos:

```sh
npm start
```

Abre **http://localhost:3001**. Detén antes el proceso de desarrollo si ocupa ese puerto.

Pruebas opcionales de navegador:

```sh
npx playwright install chromium
npm run test:e2e
```

Las pruebas usan bases aisladas y no modifican tu archivo local. En `docs/VALIDACION.md` se documentan los resultados.

## Organización

| Carpeta              | Responsabilidad                                                |
| -------------------- | -------------------------------------------------------------- |
| `apps/api`           | Backend, autenticación, permisos, almacenamiento y migraciones |
| `apps/web`           | Frontend React y componentes                                   |
| `packages/contracts` | Validaciones Zod y tipos compartidos                           |
| `e2e`                | Pruebas en navegador                                           |
| `cloudflare`         | Guía de importación posterior a D1                             |
| `docs`               | Contrato API y validación                                      |

Cada aplicación tiene su propio package.json. El comando de la raíz arranca ambas por comodidad. Todavía no se ha desplegado en Cloudflare.

## Validación de esta entrega

`npm test` comprueba permisos, obligatoriedad de evidencias, descarga privada, reemplazo, conflictos de edición, migraciones, persistencia y exportación. `npm run build` compila backend y frontend. `npm run test:e2e` requiere instalar Chromium con `npx playwright install chromium`.

La exportación SQL incluye metadatos de evidencias, pero los archivos deben respaldarse y trasladarse aparte. El almacenamiento remoto en Cloudflare R2 y la conexión real a D1 se implementarán al preparar el despliegue; esta entrega funciona localmente.

## Corrección de permisos

El rol «Administrador» es un usuario operativo con tareas propias. El acceso global corresponde exclusivamente a «Coordinador» y «Gerencia». Esta regla se aplica en la API, el calendario, los adjuntos y las cuentas. Se conservan los correos, contraseñas y tareas: no se intercambian identidades ni roles.

Para comprobarlo, cierra la sesión actual e ingresa con `diruaapa@alhumea.com` y la contraseña que ya tenía coordinación. Con `adminuaapa@alhumea.com` verás únicamente sus propias tareas. Gerencia conserva acceso global y ahora también puede gestionar cuentas. En una instalación vacía la cuenta inicial es de coordinación.

## Cierre de tareas, navegación y prioridades

- El calendario conserva la fecha de navegación y la vista al alternar Calendario, Tareas y Equipo. El período consultado puede incluir días de los meses adyacentes; no se reutiliza como fecha de inicio del calendario.
- Al marcar una tarea como **Completada** se exige **Justificación de lo realizado** (de 1 a 3000 caracteres, sin contar espacios al principio o al final). Las evidencias de este estado son **opcionales** y conservan los formatos y límites del cargue existente.
- Una tarea completada queda en **solo lectura** para administrador, analista y técnico. Pueden consultarla y descargar evidencias, pero no modificar datos, estado, adjuntos ni eliminarla. La API aplica la regla dentro de la transacción de actualización o eliminación.
- **Coordinador y Gerencia** pueden editar o cambiar el estado de las tareas completadas. Si la reabren como pendiente o en progreso, su responsable vuelve a poder gestionarla. Toda nueva escritura en estado completado exige justificación, también si la realiza un usuario con acceso global.
- Las tareas completadas en versiones anteriores se conservan. La migración no inventa justificaciones; el campo queda vacío para esos registros históricos. Una edición posterior en estado completado requerirá diligenciarlo.
- El historial de cambios conserva la justificación junto con los datos de la tarea.
- **No se puede realizar** sigue exigiendo al menos una evidencia.
- El fondo de los eventos representa el estado; la marca lateral y la etiqueta representan la prioridad: **alta roja**, **media ámbar**, **baja verde azulada**. La lista de tareas incluye una columna de prioridad y el selector del modal también usa esos colores.
- Fuentes ampliadas en días, cabeceras, eventos, etiquetas y campos de los modales.

La nueva columna se agrega mediante `006_completion.sql` automáticamente al iniciar. Para actualizar sin perder lo que ya hiciste, detén la versión anterior, respalda `apps/api/data/` y copia su contenido completo a la nueva carpeta ANTES de ejecutar `npm.cmd run dev`. No reemplaces tu base de trabajo por la base incluida en el ZIP si tienes información más reciente.

## Historial y trazabilidad

Al abrir una tarea existente, despliega **Historial de la tarea**. Cada movimiento nuevo conserva:

- La persona que realmente guardó el cambio y su rol en ese momento, aunque actúe sobre una tarea de otro responsable.
- Fecha y hora, presentadas en hora de Colombia (UTC−5).
- Creación, actualización, asignación, cierre y reapertura; versión y valores anteriores/nuevos de los campos modificados.
- Justificación al completar y metadatos de los archivos cargados o retirados (nombre, identificador, tipo y tamaño).

El registro del movimiento y la escritura de la tarea se confirman en la misma transacción. Un guardado rechazado o un conflicto de versión no crea un movimiento falso. El nombre y rol de quien actuó quedan conservados aunque después cambie su perfil.

Los registros anteriores se conservan, pero **no se inventa su autor**: si la versión anterior no lo guardaba, aparece «Sin autor registrado». Para esos movimientos se muestra la información que se conservó; no se deducen cambios anteriores inexistentes. El historial es de consulta: no hay una API de edición del historial. El acceso usa los mismos permisos que la tarea. Los archivos retirados conservan su referencia histórica, pero ya no pueden descargarse.

La eliminación también deja un registro persistente en SQLite. El visor de historial se abre desde las tareas existentes; los movimientos de tareas eliminadas quedan conservados en el respaldo y la exportación SQL.

## Indicadores por persona

En la barra superior encontrarás **Indicadores**. Incluye:

1. Distribución por estado mediante gráfico circular y cifras con porcentajes.
2. Barras de cumplimiento por responsable y tabla con total, pendientes, en progreso, completadas, no realizables y abiertas vencidas.
3. Filtros Desde/Hasta (ambas fechas incluidas en la interfaz), selección de persona y atajos Este mes, Últimos 30 días y Este año. Máximo 366 días por consulta.
4. Actualización manual y automática cada 30 segundos mientras el apartado está abierto.

**Cómo se calculan:** se seleccionan las tareas cuya programación se solapa con el período. Se usan su estado y responsable ACTUALES, no la fecha de creación ni la fecha del cierre. Las tareas eliminadas no se cuentan. Cumplimiento = completadas / total × 100, redondeado a un decimal; las no realizables forman parte del total y también aparecen por separado. Una tarea reabierta vuelve a contar según su nuevo estado. Sin tareas se muestra «Sin tareas», no un porcentaje de éxito ficticio.

Una tarea abierta vencida está pendiente o en progreso y tiene una fecha de fin anterior a la hora actual. Este indicador cuenta tareas, no horas trabajadas ni dificultad de las actividades.

Coordinador y gerencia consultan el equipo completo y filtran por persona. Administrador, analista y técnico solo reciben sus propios datos desde la API, aunque intenten cambiar el identificador de persona en la URL. El mismo control protege el historial de cada tarea.

La migración `007_traceability.sql` agrega los datos de autor y cambios sin borrar el historial anterior. Para conservar tus tareas recientes, detén la aplicación anterior, respalda y copia TODA su carpeta `apps/api/data/` a esta nueva versión antes de iniciarla.

## KPI de tareas vencidas

La tarjeta **Tareas vencidas** muestra la cantidad y el porcentaje sobre el total de tareas del período. Se añade la gráfica **Tareas vencidas por persona** y la columna **% vencidas** en el detalle.

Una tarea cuenta como vencida si su fecha final ya pasó y su estado sigue siendo pendiente o en progreso. Se excluyen de ese conteo las completadas y las marcadas **No se puede realizar**, aunque tengan una fecha final pasada. Vencida es una condición calculada; no se agrega como estado editable.

Fórmula: vencidas abiertas / total de tareas seleccionadas × 100, redondeado a un decimal. El denominador es el total del período, que incluye las tareas no realizables. Sin tareas, la interfaz muestra «Sin tareas» y no divide por cero. La fecha límite se evalúa con la hora del servidor; la interfaz presenta las fechas en hora de Colombia.

Si una tarea vencida se marca como No se puede realizar (con la evidencia obligatoria), deja de contarse como vencida. Una completada que se reabra y cuya fecha final ya pasó vuelve a entrar en ese conteo. Las completadas fuera de plazo no forman parte de este KPI de vencidas abiertas.

El KPI respeta los filtros de fechas y persona y los permisos existentes: coordinador y gerencia pueden ver todo el equipo; los demás únicamente sus datos. No requiere modificar la base de datos.

## Diseño de calendario y tareas según las referencias

La aplicación usa superficies blancas, fondo crema, bordes y sombras suaves, acentos de color en iconos y eventos y una barra superior que ocupa el ancho disponible. Se conserva el uso real de los datos, sin actividades o fotografías de ejemplo para rellenar la pantalla.

- Seis KPIs: Actividades, Pendientes, En progreso, Completadas, No realizables y Vencidas. Tienen hover, foco visible y sirven como filtros. Sus cifras corresponden al período y al responsable seleccionado, no solamente a las filas de la página actual.
- Eventos con hora, icono de estado, iniciales del responsable y un punto de prioridad. Los títulos largos se resumen visualmente; su texto completo se consulta al pasar el puntero o al abrir la tarea.
- En la vista mensual se muestran todas las semanas sin un scroll vertical interno. Si un día tiene muchas tareas, «+N más» abre el listado de ese día. Semana y día conservan un área con desplazamiento para navegar por los horarios.
- Leyendas discretas debajo del calendario, próximas actividades con día/mes/hora y un resumen real de actividades programadas para la semana actual.
- Lista con responsable, fecha límite (fecha de fin), etiqueta de vencida cuando corresponda, estado, prioridad y acceso al detalle. En móvil las filas se presentan como fichas para poder leerlas sin desplazamiento horizontal de toda la página.
- Pestañas Todas, Mis tareas y Vencidas; filtros por responsable, estado y prioridad; búsqueda sin distinguir mayúsculas o tildes en título, descripción, responsable y lugar. Mis tareas limpia un responsable anterior y Vencidas limpia el filtro de estado incompatible. Volver al calendario elimina el alcance Mis tareas de la lista para evitar un filtro oculto.
- Paginación de seis tareas por página. La exportación CSV incluye todas las tareas de los filtros activos, no solo la página actual; los datos siguen limitados por los permisos de la API.
- Efectos hover en tarjetas, eventos, próximas actividades y filas; foco visible al usar teclado y reducción de animación si el sistema solicita movimiento reducido.

Esta entrega conserva las cuentas, evidencias, bloqueo de completadas, justificación obligatoria, trazabilidad e indicadores anteriores. La versión de notificaciones agrega la migración 008; ahora son ocho. Para actualizar, respalda y copia tu carpeta actual `apps/api/data/` a esta carpeta nueva ANTES de iniciar, tal como se explica arriba.

## Correo, SMS y recuperación de acceso

Consulta **docs/NOTIFICACIONES.md** para configurar los servicios. Los envíos externos vienen desactivados: no se simulan como entregados. Necesitas tu servidor SMTP y, para SMS, una cuenta propia de Twilio con un remitente autorizado. Las claves se configuran en `apps/api/.env`, nunca en el frontend ni en el chat.

Regla final de creación: cuando crea **Coordinador**, se avisa al responsable y al coordinador, deduplicando si son la misma persona. Para los demás roles se avisa únicamente al responsable. Cada cuenta recibe el aviso por su identificador de acceso: correo o SMS. Los recordatorios se dirigen al responsable, no al creador.

La aplicación conserva una cola persistente de avisos y revisa cada 30 segundos. Los enlaces abren el portal y la tarea correspondiente; el acceso sigue requiriendo inicio de sesión y permisos. Los recordatorios se programan dos horas antes del inicio, se ajustan al reprogramar/reasignar y se cancelan al completar, marcar no realizable o eliminar. Si la tarea se crea con menos de dos horas de anticipación, el aviso inicial ya informa del inicio y no se duplica con un recordatorio inmediato.

En Equipo, coordinación y gerencia pueden consultar avisos, autorizar solicitudes o abrir una cuenta y usar **Enviar enlace de restablecimiento**. La recuperación usa enlaces de 30 minutos y un solo uso; no se envían contraseñas. Cambiar la contraseña, contacto, rol o estado de la cuenta invalida los enlaces pendientes. Un restablecimiento exitoso cierra todas las sesiones de esa cuenta.

Al iniciar se genera `apps/api/data/notifications.key` para proteger los mensajes pendientes. Respalda toda la carpeta data, incluida esa clave. La exportación SQL omite sesiones, tokens, solicitudes y mensajes pendientes: para conservar la cola local se necesita la carpeta completa. El backend debe permanecer encendido y con conexión para enviar; no depende de que el navegador esté abierto. El despliegue remoto y su programador permanente siguen siendo una etapa posterior.
