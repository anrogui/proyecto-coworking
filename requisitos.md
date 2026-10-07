# Requisitos del Producto - LifeOS

## 1. Extracción de Necesidades (Paso 1)
* **N1 → Organizar tareas:** Espacio centralizado para registrar, modificar, actualizar y eliminar tareas cotidianas.
* **N2 → Priorizar tareas:** Distinguir qué tareas son más urgentes o importantes para enfocar el esfuerzo.
* **N3 → Trabajar con objetivos:** Definir metas a mayor escala y conectar el trabajo diario con ellas.
* **N4 → Visualizar tareas pendientes:** Consultar de forma clara qué hay pendiente para cada momento.
* **N5 → Consultar el progreso:** Medir la evolución y ver de un vistazo el porcentaje de objetivos y tareas completadas.
* **N6 → No perder la información:** Asegurar que los datos y el progreso de los usuarios persistan correctamente.

## 2. Identificación de Funcionalidades (Paso 2)

* **N1 → Organizar tareas**
  * Crear tarea
  * Editar tarea
  * Eliminar tarea
  * Completar tarea

* **N2 → Priorizar tareas**
  * Asignar prioridad (Alta, Media, Baja)
  * Ordenar por prioridad

* **N3 → Trabajar con objetivos**
  * Crear objetivo
  * Editar objetivo
  * Asociar tareas a objetivos
  * Consultar progreso del objetivo

* **N4 → Visualizar tareas pendientes**
  * Filtrar tareas por estado
  * Ver listado diario de tareas

* **N5 → Consultar el progreso**
  * Mostrar indicador de progreso general
  * Estadísticas de tareas completadas

* **N6 → No perder la información**
  * Persistencia de datos en base de datos o almacenamiento local


  ## 3. Análisis de Requisitos con IA (Paso 3)

Como analistas de requisitos de **LifeOS**, desglosamos el análisis detallado para cada una de las necesidades identificadas:

### N1. Organizar tareas
1. **Problema que intenta resolver:** La desorganización personal y el riesgo de olvidar tareas o compromisos cotidianos.
2. **Funcionalidades propuestas:** Crear tarea, editar tarea, eliminar tarea y completar tarea.
3. **Usuarios implicados:** Usuario final / planificador individual.
4. **Ambigüedades / Información que falta:** ¿Se pueden agrupar las tareas en categorías, proyectos o etiquetas adicionales además de los objetivos? *(Pregunta abierta al usuario)*.
5. **Requisitos funcionales:** 
   * El sistema debe permitir registrar una tarea con un título obligatorio.
   * El sistema debe permitir modificar el estado de una tarea entre pendiente y completada.
6. **Requisitos no funcionales:** 
   * La interfaz de creación y tachado de tareas debe ser rápida y fluida para no generar fricción en el uso diario.

### N2. Priorizar tareas
1. **Problema que intenta resolver:** La saturación mental al no saber qué tarea abordar primero y perder el foco en lo verdaderamente importante.
2. **Funcionalidades propuestas:** Asignar nivel de prioridad y ordenar por prioridad.
3. **Usuarios implicados:** Usuario final.
4.**Requisitos funcionales:**
   * El usuario debe poder seleccionar un nivel de prioridad al crear o editar una tarea.
   * El listado de tareas debe poder reordenarse según la prioridad asignada.

### N3. Trabajar con objetivos
1. **Problema que intenta resolver:** La falta de dirección a largo plazo; las tareas sueltas no se conectan con metas de vida o proyectos personales más amplios.
2. **Funcionalidades propuestas:** Crear objetivo, editar objetivo, asociar tareas a objetivos y consultar progreso.
3. **Usuarios implicados:** Usuario final.
4. **Requisitos funcionales:**
   * El sistema debe permitir vincular una o varias tareas existentes a un objetivo específico.
   * El sistema debe calcular de forma automática el avance del objetivo en función de las tareas asociadas completadas.

### N4 & N5. Visualizar tareas y consultar el progreso
1. **Problema que intenta resolver:** La falta de visibilidad del avance real, lo que desmotiva al usuario por no ver su evolución.
2. **Funcionalidades propuestas:** Filtrar tareas por estado, ver listado diario y mostrar indicador de progreso.
3. **Usuarios implicados:** Usuario final.
4. **Requisitos funcionales:**
   * El usuario debe poder alternar fácilmente entre la vista de tareas pendientes y tareas completadas.
   * El panel principal debe reflejar un resumen visual del progreso de los objetivos activos.

### N6. No perder la información
1. **Problema que intenta resolver:** La frustración de perder los datos introducidos si se recarga la página o se cierra el navegador.
2. **Funcionalidades propuestas:** Persistencia de datos.
3. **Usuarios implicados:** Usuario final.
4. **Requisitos no funcionales:**
   * La información de tareas y objetivos del usuario debe persistir de manera segura (mediante almacenamiento local o base de datos) ante cierres de sesión o recargas del sistema. 

## 4. Auditoría del Análisis de Requisitos (Paso 4)

Como analistas revisores de **LifeOS**, hemos auditado el análisis previo para detectar posibles fallos, incoherencias o carencias antes de pasar a la construcción del backlog. A continuación se detallan las conclusiones:

### 1. Necesidades sin funcionalidad asociada
* **Evaluación:** Las necesidades extraídas (N1 a N6) están correctamente cubiertas por sus respectivas funcionalidades (crear, editar, priorizar, asociar objetivos, filtrar y persistir). No se han detectado necesidades huérfanas.

### 2. Funcionalidades que no responden a ninguna necesidad
* **Evaluación:** Todas las funcionalidades listadas (gestión de tareas, prioridades, objetivos, filtros y persistencia) se alinean directamente con los bloques de necesidades definidos. No hay funcionalidades "de relleno" o gratuitas.

### 3. Funcionalidades demasiado grandes
* **Evaluación:** La funcionalidad de **"Asociar tareas a objetivos"** (dentro de N3) y **"Consultar el progreso"** (dentro de N5) pueden volverse complejas si se intenta implementar todo de golpe en el MVP. 
  * *Sugerencia:* Se recomienda fraccionarlas al crear las historias de usuario (por ejemplo, primero asociar la tarea de forma estática y en un incremento posterior calcular la barra de progreso dinámica).

### 4. Funcionalidades duplicadas
* **Evaluación:** No se aprecian duplicidades directas. La edición y eliminación están separadas lógicamente por entidad (tareas por un lado, objetivos por otro), lo cual es correcto.

### 5. Funcionalidades ambiguas
* **Evaluación:** 
  * La funcionalidad `└── Ordenar por prioridad` dentro de N2 es ambigua en cuanto al criterio visual (¿se ordena automáticamente de Alta a Baja o el usuario puede arrastrar y soltar?). Debe aclararse en el diseño de interfaz.
  * El cálculo del progreso en `└── Consultar progreso del objetivo` no especifica si depende del número total de tareas o de su peso/importancia. *(Se deduce del briefing que será un porcentaje basado en tareas completadas sobre el total asociadas).*

### 6. Información que deberíamos aclarar con el usuario/cliente
* ¿Los objetivos tienen fecha límite obligatoria para calcular si se cumplen a tiempo, o son completamente abiertos?
* ¿Se requiere algún tipo de sistema de autenticación de usuarios (login/password) desde el inicio, o el MVP funcionará de manera local para un único usuario anónimo en el navegador?

### 7. Posibles requisitos que hayamos olvidado
* **Filtro de búsqueda o etiquetas:** Aunque tenemos la opción de organizar por objetivos, falta una funcionalidad básica para buscar tareas por texto libre si el listado crece demasiado.
* **Confirmación de borrado:** No se ha mencionado en las funcionalidades la necesidad de un aviso o confirmación antes de eliminar una tarea u objetivo crítico por error.

## 5. Primeras Historias de Usuario (Paso 5)

A partir de las funcionalidades validadas de **LifeOS**, estructuramos las primeras historias de usuario para el Product Backlog:

### Historia 1: Creación de tareas
* **Como** usuario de LifeOS,
* **quiero** poder crear una nueva tarea indicando un título,
* **para** registrar mis obligaciones diarias y evitar que se me olviden.
* **¿Es demasiado grande?:** No, es una tarea de tamaño estándar adecuada para un incremento inicial.
* **Criterios de aceptación:**
  1. El usuario puede introducir un texto descriptivo para el título de la tarea.
  2. Al guardar, la tarea aparece de forma inmediata en el listado de pendientes.
  3. Si el título está vacío, el sistema muestra un aviso de error y no permite crearla.
  4. La tarea se crea por defecto con un estado pendiente.

### Historia 2: Asignación de prioridades
* **Como** usuario de LifeOS,
* **quiero** asignar un nivel de prioridad (Alta, Media, Baja) a mis tareas,
* **para** saber qué debo hacer primero y enfocar mi esfuerzo en lo más importante.
* **¿Es demasiado grande?:** No.
* **Criterios de aceptación:**
  1. Al crear o editar una tarea, el usuario dispone de un selector de prioridad.
  2. Los niveles disponibles son: Alta, Media y Baja.
  3. En el listado general, cada tarea muestra visualmente su nivel de prioridad mediante una etiqueta o color diferenciado.

### Historia 3: Creación de objetivos personales
* **Como** usuario de LifeOS,
* **quiero** crear un objetivo personal definiendo su nombre,
* **para** establecer metas a mayor escala hacia las que orientar mis acciones.
* **¿Es demasiado grande?:** No, es la base del módulo de objetivos.
* **Criterios de aceptación:**
  1. El usuario puede introducir un título para el objetivo.
  2. Al guardar, el objetivo se añade a la vista general de metas.
  3. Si el campo está vacío, el sistema impide el registro.

### Historia 4: Asociación de tareas a objetivos
* **Como** usuario de LifeOS,
* **quiero** asociar una tarea concreta a uno de mis objetivos personales,
* **para** ver de forma clara qué acciones diarias contribuyen a mis metas a largo plazo.
* **¿Es demasiado grande?:** No, siempre que los objetivos ya estén creados previamente.
* **Criterios de aceptación:**
  1. Al crear o editar una tarea, aparece un selector opcional con los objetivos existentes.
  2. Al seleccionar uno y guardar, la tarea queda vinculada a dicho objetivo.
  3. El usuario puede consultar qué tareas pertenecen a un objetivo desde el detalle del mismo.

### Historia 5: Filtrado de tareas por estado
* **Como** usuario de LifeOS,
* **quiero** filtrar las tareas entre pendientes y completadas,
* **para** centrarme únicamente en lo que me queda por hacer sin saturarme con lo ya finalizado.
* **¿Es demasiado grande?:** No.
* **Criterios de aceptación:**
  1. La interfaz ofrece opciones claras para alternar entre la vista de tareas pendientes y completadas.
  2. Al marcar una tarea como completada, esta se traslada de la lista activa a la vista de completadas.
  3. El sistema actualiza