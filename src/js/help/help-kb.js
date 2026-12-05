/**
 * =========================================================================
 * SCITIC S.A.S. — BIBLIOTECA COMPLETA DEL CHATBOT DE AYUDA (LAZY LOAD)
 * =========================================================================
 * Este archivo SOLO se descarga y ejecuta cuando el usuario pulsa el botón
 * del chat para no consumir recursos ni rendimiento al navegar el sitio.
 * Contiene +85 entradas detalladas sobre todos los módulos, columnas de
 * tablas, ejemplos, errores frecuentes y glosario técnico para principiantes.
 */
(function (window) {
    'use strict';

    window.SCITIC_HELP_CHAT_TOPICS = [
        { label: '⏱️ Horas', query: 'como registrar horas' },
        { label: '💵 Gastos', query: 'como liquidar gastos y viaticos' },
        { label: '🔧 Tubos RITEL', query: 'que es pau acumulado seti sets' },
        { label: '📡 TDT Coaxial', query: 'rango 47 70 dbuv perdidas tdt' },
        { label: '💡 Fibra Óptica', query: 'que es caja nap y potencia rx' },
        { label: '📋 Obra TDT', query: 'como clonar pisos en informes de obra' },
        { label: '📘 Norma RITEL', query: 'que dimensiones exige un piso de 8 paus en el gabinete' },
        { label: '📖 Glosario', query: 'que significa ritel pau seti sets' },
        { label: '🔐 Roles y Acceso', query: 'diferencia entre administrador moderador colaborador' }
    ];

    window.SCITIC_HELP_KB = [
        // =================================================================
        // 1. PRIMEROS PASOS, ACCESO, ROLES Y AUDITORÍA (10 entradas)
        // =================================================================
        {
            id: 'auth-roles',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Qué diferencia hay entre Administrador, Moderador y Colaborador?',
            preguntas: [
                'cuales son los roles',
                'diferencia entre administrador moderador colaborador',
                'que puede hacer cada rol',
                'por que no veo costos o auditoria'
            ],
            keywords: 'rol roles permisos administrador moderador colaborador financiero costos auditoria seguridad',
            respuesta: 'En SCITIC existen 3 niveles de acceso:<br>• <b>Colaborador:</b> registra sus propias horas y gastos, consulta su historial y usa todas las calculadoras e informes de obra.<br>• <b>Moderador:</b> supervisa registros del equipo y puede gestionar liquidaciones de gastos sin ver costos confidenciales reservados a gerencia.<br>• <b>Administrador:</b> acceso total a costos por hora, presupuestos, alertas de exceso, edición/eliminación global, autores de proyectos y modal de Auditoría.',
            links: [{ label: 'Ver guía Primeros Pasos', url: '/help/primeros-pasos' }],
            sugerencias: ['¿Cómo funciona la tabla de Auditoría?', '¿Cómo cambio a modo claro u oscuro?']
        },
        {
            id: 'auth-login-error',
            categoria: 'Primeros Pasos y Roles',
            titulo: 'No puedo iniciar sesión o dice credenciales incorrectas',
            preguntas: [
                'no me deja entrar',
                'error usuario o contraseña incorrectos',
                'olvide mi clave',
                'no puedo iniciar sesion'
            ],
            keywords: 'login entrar clave password usuario incorrecto acceso bloqueado',
            respuesta: 'Verifica que no tengas <b>Bloq Mayús</b> activado ni espacios en blanco al principio o al final al copiar tu usuario o contraseña. Si el problema persiste, solicita a un Administrador que restablezca o confirme tus credenciales.',
            links: [{ label: 'Guía Primeros Pasos', url: '/help/primeros-pasos' }],
            sugerencias: ['¿Qué puede hacer cada rol?', '¿Cómo regreso al menú de módulos?']
        },
        {
            id: 'ui-hub-nav',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Cómo navego entre Horas, Gastos y Herramientas?',
            preguntas: [
                'como volver al inicio',
                'donde estan los modulos',
                'como ir al selector de modulos',
                'cambiar de modulo'
            ],
            keywords: 'hub selector modulos menu principal navegar volver inicio rutas',
            respuesta: 'Al entrar ves el <b>Selector de Módulos</b> con tarjetas para Horas (<code>/horas</code>), Gastos (<code>/gastos</code>), Herramientas (<code>/herramientas</code>), Sitios de Interés (<code>/sitios</code>) y Centro de Ayuda (<code>/help</code>). Desde cualquier módulo puedes regresar usando el botón superior <b>Volver al Selector de Módulos</b> o haciendo clic en el logo de SCITIC.',
            links: [{ label: 'Ir al Selector de Módulos', url: '/' }],
            sugerencias: ['¿Cómo cambio entre modo oscuro y claro?', '¿Qué hay en Sitios de Interés?']
        },
        {
            id: 'ui-theme-toggle',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Cómo cambiar entre Modo Oscuro y Modo Claro?',
            preguntas: [
                'como pongo modo claro',
                'cambiar tema oscuro blanco',
                'no veo bien la pantalla al sol'
            ],
            keywords: 'tema oscuro claro dark light sol luna contraste brillo',
            respuesta: 'En la esquina superior derecha de todas las pantallas hay un botón con icono de <b>Sol / Luna</b>. Al pulsarlo, toda la plataforma y las calculadoras cambian al instante entre modo oscuro y modo claro, y tu preferencia queda guardada automáticamente en el navegador.',
            links: [{ label: 'Guía Primeros Pasos', url: '/help/primeros-pasos' }],
            sugerencias: ['¿Qué es la tabla de Auditoría?']
        },
        {
            id: 'audit-modal',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Qué muestra la tabla de Auditoría / Trazabilidad?',
            preguntas: [
                'que es la auditoria',
                'para que sirve trazabilidad',
                'ver quien borro o edito un registro'
            ],
            keywords: 'auditoria trazabilidad historial cambios fecha hora usuario rol accion detalle',
            respuesta: 'La tabla de Auditoría (visible para Administradores) guarda automáticamente cada movimiento importante del sistema con 5 columnas: <b>Fecha / Hora</b> (hora exacta Colombia), <b>Usuario</b> responsable, <b>Rol</b> activo, <b>Acción</b> (CREAR, EDITAR, ELIMINAR, LIQUIDAR) y <b>Detalle de Trazabilidad</b> con los valores afectados.',
            links: [{ label: 'Ver desglose en Primeros Pasos', url: '/help/primeros-pasos' }],
            sugerencias: ['¿Qué diferencia hay entre los roles?', '¿Cómo edito un registro de horas?']
        },
        {
            id: 'cloud-save',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Cómo funcionan "Guardar en Servidor" y "Abrir del Servidor" en las herramientas?',
            preguntas: [
                'como guardo mi proyecto en la nube',
                'abrir proyecto guardado en otro pc',
                'se pierde mi trabajo si cierro'
            ],
            keywords: 'guardar servidor nube supabase abrir proyecto autor historial calculadoras',
            respuesta: 'Todas las calculadoras y el registro de obra permiten guardar tu trabajo en la nube mediante el botón <b>Guardar en Servidor</b>. Así puedes abrirlo después desde otro computador con <b>Abrir / Proyectos en Servidor</b> sin perder datos. Los administradores además ven la columna <b>Autor</b> en el listado de proyectos.',
            links: [{ label: 'Ver Herramientas', url: '/herramientas' }],
            sugerencias: ['¿Cómo exporto a Excel o PDF?']
        },

        // =================================================================
        // 2. MÓDULO DE HORAS (14 entradas)
        // =================================================================
        {
            id: 'horas-como-registrar',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo registrar horas trabajadas paso a paso?',
            preguntas: [
                'como registrar horas',
                'como cargo mi jornada diaria',
                'nuevo registro de horas'
            ],
            keywords: 'horas registrar nuevo registro laboral trabajador proyecto cliente fecha actividad guardar',
            respuesta: '1) Entra a <code>/horas</code>.<br>2) Asegúrate de estar en modo <b>Registro Laboral</b>.<br>3) Elige Trabajador, Proyecto y Cliente (si el proyecto ya existe, el cliente se autocompleta).<br>4) Pon la Fecha y las Horas (ej. <code>4:30</code> o <code>4.5</code>).<br>5) Selecciona la Actividad (Diseño, Instalación, etc.) y pulsa <b>Guardar</b>.',
            links: [
                { label: 'Guía Módulo de Horas', url: '/help/horas' },
                { label: 'Abrir Módulo de Horas', url: '/horas' }
            ],
            sugerencias: ['¿Cómo escribo horas con minutos (1:30)?', '¿Cómo registro vacaciones o incapacidades?']
        },
        {
            id: 'horas-formato-reloj',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo ingresar horas con minutos (formato reloj 1:30 vs decimal 1.5)?',
            preguntas: [
                'como pongo 1 hora y 30 minutos',
                'formato reloj o decimal en horas',
                'cuanto es 45 minutos en horas'
            ],
            keywords: 'formato reloj decimal minutos 1:30 1.5 3:45 vista previa convertir horas',
            respuesta: 'No tienes que hacer cuentas mentales: el campo <b>Horas</b> acepta tanto formato reloj (<code>1:30</code>, <code>3:45</code>) como formato decimal (<code>1.5</code>, <code>3.75</code>). Mientras escribes, justo arriba del campo verás una vista previa en tiempo real confirmando el decimal equivalente.',
            links: [{ label: 'Ver ejemplos en Módulo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Cómo edito un registro de horas equivocado?', '¿Qué significa Avance Histórico?']
        },
        {
            id: 'horas-novedades-rango',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo registrar vacaciones, incapacidades, permisos o festivos (Novedades)?',
            preguntas: [
                'como registro vacaciones',
                'como cargo una incapacidad o permiso',
                'que es modo novedad',
                'como funciona omitir domingos'
            ],
            keywords: 'novedad vacaciones incapacidad permiso festivo rango dias omitir domingos lote',
            respuesta: 'En el formulario de Horas cambia el selector a <b>Novedad</b>, elige el tipo (Vacaciones, Incapacidad, Permiso o Festivo) y selecciona <b>Rango de días</b> si cubre varios días seguidos. Si dejas marcada la opción <b>Omitir domingos</b>, el sistema crea automáticamente un registro por cada día del rango saltándose los domingos.',
            links: [{ label: 'Ver ejemplo de Novedades', url: '/help/horas' }],
            sugerencias: ['¿Cómo exporto mis horas a Excel?', '¿Cómo edito o borro un registro?']
        },
        {
            id: 'horas-tabla-columnas',
            categoria: 'Módulo de Horas',
            titulo: 'Explicación de todas las columnas de la tabla de Horas',
            preguntas: [
                'que significan las columnas de la tabla de horas',
                'que es avance historico en horas',
                'que es costo y ajustes en horas'
            ],
            keywords: 'tabla horas columnas fecha proyecto personal horas costo avance historico actividad ajustes',
            respuesta: 'La tabla de Horas tiene 8 columnas:<br>• <b>Fecha:</b> día de la jornada.<br>• <b>Proyecto:</b> obra y cliente asociado.<br>• <b>Personal:</b> trabajador que realizó la labor.<br>• <b>Horas:</b> tiempo en formato decimal (ej. 8.50 h = 8 h 30 min).<br>• <b>Costo (Admin):</b> Horas × tarifa/hora.<br>• <b>Avance Histórico (Admin):</b> % consumido frente al presupuesto de horas.<br>• <b>Actividad:</b> tarea o novedad.<br>• <b>Ajustes:</b> botones ✏️ Editar y 🗑️ Eliminar.',
            links: [{ label: 'Ver desglose completo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Por qué sale alerta roja de exceso de horas?', '¿Por qué mi Excel no trae todos los datos?']
        },
        {
            id: 'horas-alerta-presupuesto',
            categoria: 'Módulo de Horas',
            titulo: '¿Por qué aparece una alerta de exceso de horas presupuestadas?',
            preguntas: [
                'alerta roja de horas presupuestadas',
                'avance historico mayor a 100',
                'que significa h presup'
            ],
            keywords: 'alerta exceso presupuesto horas presupuestadas 100% rojo avance historico',
            respuesta: 'Cuando la suma de horas registradas en un proyecto alcanza o supera el 100% de las <b>Horas Presupuestadas</b> configuradas por administración, la columna <b>Avance Histórico</b> y el panel de alertas se marcan en rojo/amarillo para avisar que el proyecto consumió más tiempo del vendido.',
            links: [{ label: 'Guía Módulo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Cómo filtro por proyecto o mes?', '¿Cómo exporto a Excel?']
        },
        {
            id: 'horas-exportar-excel',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo exportar reportes de Horas a Excel y por qué faltan filas?',
            preguntas: [
                'como descargo excel de horas',
                'el excel de horas sale incompleto',
                'exportar reporte horas contabilidad'
            ],
            keywords: 'excel exportar descargar filtros activos mes cliente trabajador proyecto reporte',
            respuesta: 'Pulsa el botón <b>Exportar Excel</b> en la barra superior de la tabla. Importante: el archivo descargado <b>respeta los filtros activos en pantalla</b>. Si quieres exportar todo el historial completo, limpia primero los filtros de Mes, Cliente, Trabajador y búsqueda antes de exportar.',
            links: [{ label: 'Guía Módulo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Cómo edito un registro guardado?']
        },
        {
            id: 'horas-editar-borrar',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo corregir o eliminar un registro de horas ya guardado?',
            preguntas: [
                'me equivoque en un registro de horas',
                'como editar horas guardadas',
                'como borrar una fila de horas'
            ],
            keywords: 'editar corregir borrar eliminar lapiz papelera ajustes cancelar edicion',
            respuesta: 'En la columna derecha <b>Ajustes</b> de la tabla pulsa el icono de <b>Editar (✏️)</b>. Los datos se cargarán en el formulario izquierdo; corrige lo necesario y guarda (o pulsa <b>Cancelar Edición</b> para salir sin cambios). El icono de papelera elimina la fila si tienes permiso.',
            links: [{ label: 'Abrir Módulo de Horas', url: '/horas' }],
            sugerencias: ['¿Qué es la tabla de Auditoría?']
        },

        // =================================================================
        // 3. MÓDULO DE GASTOS Y LIQUIDACIONES (11 entradas)
        // =================================================================
        {
            id: 'gastos-como-registrar',
            categoria: 'Módulo de Gastos',
            titulo: '¿Cómo registrar un gasto o viático (Día Único vs. Rango)?',
            preguntas: [
                'como registrar gastos o viaticos',
                'como cargar almuerzos de varios dias',
                'diferencia dia unico y rango de dias en gastos'
            ],
            keywords: 'gastos viaticos registrar dia unico rango dias alimentacion transporte cantidad valor unitario',
            respuesta: 'En <code>/gastos</code> elige <b>Día Único</b> (un gasto puntual) o <b>Rango de Días</b> (por ejemplo 4 días de almuerzos diarios). Selecciona Personal, Proyecto, Ítem, Cantidad y <b>V. Unitario</b> (el precio de UNA unidad; el sistema multiplica automáticamente). Si usas Rango, creará una fila por cada fecha.',
            links: [
                { label: 'Guía Módulo de Gastos', url: '/help/gastos' },
                { label: 'Abrir Módulo de Gastos', url: '/gastos' }
            ],
            sugerencias: ['¿Cómo liquidar gastos pendientes?', '¿Qué es Saldo a Favor?']
        },
        {
            id: 'gastos-tabla-columnas',
            categoria: 'Módulo de Gastos',
            titulo: 'Desglose de todas las columnas de la tabla de Gastos',
            preguntas: [
                'que significan las columnas de gastos',
                'que es v unitario estado observaciones en gastos',
                'que significa pendiente y pagado'
            ],
            keywords: 'tabla gastos columnas seleccion fecha personal proyecto item cant v unitario total estado pendiente pagado observaciones accion',
            respuesta: 'Las columnas de Gastos son:<br>• <b>Casilla (☐):</b> selecciona filas pendientes para pagar juntas.<br>• <b>Fecha, Personal y Proyecto:</b> cuándo, quién y en qué obra se gastó.<br>• <b>Ítem:</b> concepto (Alimentación, Transporte, etc.).<br>• <b>Cant. y V. Unitario:</b> unidades y precio individual.<br>• <b>Total:</b> Cant. × V. Unitario.<br>• <b>Estado:</b> <code>PENDIENTE</code> (por pagar) o <code>PAGADO</code>.<br>• <b>Observaciones:</b> soporte o número de factura.<br>• <b>Acción:</b> editar, eliminar o ver comprobante.',
            links: [{ label: 'Ver desglose completo de Gastos', url: '/help/gastos' }],
            sugerencias: ['¿Cómo liquidar varios gastos juntos?', '¿El total me dio el doble o triple de lo esperado?']
        },
        {
            id: 'gastos-liquidar-comprobante',
            categoria: 'Módulo de Gastos',
            titulo: '¿Cómo liquidar gastos y generar el comprobante de pago?',
            preguntas: [
                'como pagar o liquidar gastos',
                'como saco el recibo o comprobante de gastos',
                'no me deja seleccionar las casillas de gastos'
            ],
            keywords: 'liquidar pagar seleccion comprobante recibo pdf imprimir pendiente moderador administrador',
            respuesta: 'Con rol <b>Moderador o Administrador</b>: filtra por trabajador y estado <code>PENDIENTE</code>, marca las casillas de los ítems a pagar, pulsa <b>Liquidar Selección</b>, confirma el método de pago (y aplica saldo a favor si aplica) y descarga/imprime el comprobante. Todos los ítems seleccionados pasarán automáticamente a <code>PAGADO</code>.',
            links: [{ label: 'Guía Módulo de Gastos', url: '/help/gastos' }],
            sugerencias: ['¿Cómo funciona el Saldo a Favor?', '¿Cómo registro viáticos por rango de días?']
        },
        {
            id: 'gastos-saldo-favor',
            categoria: 'Módulo de Gastos',
            titulo: '¿Qué es y cómo se aplica el Saldo a Favor en Gastos?',
            preguntas: [
                'que es saldo a favor',
                'como descontar un anticipo en gastos',
                'manejar plata entregada por adelantado'
            ],
            keywords: 'saldo a favor anticipo abono cruce cuentas liquidacion descuento',
            respuesta: 'El <b>Saldo a Favor</b> representa dinero entregado por adelantado (anticipo) a un trabajador. Al momento de usar <b>Liquidar Selección</b>, el sistema te muestra su saldo a favor disponible para descontarlo del total a pagar, actualizando automáticamente cuánto queda pendiente o a favor.',
            links: [{ label: 'Ver ejemplo en Módulo de Gastos', url: '/help/gastos' }],
            sugerencias: ['¿Cómo genero el comprobante de pago?']
        },
        {
            id: 'gastos-total-mal',
            categoria: 'Módulo de Gastos',
            titulo: 'El Total del gasto me salió multiplicado de más',
            preguntas: [
                'el total de gasto salio muy alto',
                'puse el valor total en valor unitario',
                'error cantidad por valor unitario'
            ],
            keywords: 'total incorrecto cantidad v unitario multiplicado doble triple corregir',
            respuesta: 'El sistema siempre calcula <code>Total = Cantidad × V. Unitario</code>. Si compraste 3 almuerzos de $20.000, pon <b>Cant.: 3</b> y <b>V. Unitario: 20000</b> (no 60000), para que el total sea $60.000 y no $180.000. Pulsa Editar (✏️) en la fila para corregirlo.',
            links: [{ label: 'Abrir Módulo de Gastos', url: '/gastos' }],
            sugerencias: ['¿Cómo registro varios días de viáticos?']
        },

        // =================================================================
        // 4. CALCULADORA DE TUBOS Y BANDEJAS RITEL (18 entradas)
        // =================================================================
        {
            id: 'tubos-modos',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué modos tiene la Calculadora de Tubos (Estándar, Atípica, Parcelaciones)?',
            preguntas: [
                'como funciona la calculadora de tubos',
                'diferencia torre estandar atipica y parcelaciones',
                'donde calculo bandejas portacables'
            ],
            keywords: 'calculadora tubos ritel estandar atipica parcelaciones setu bandeja portacables',
            respuesta: 'Tiene dos grandes pestañas:<br>1) <b>Edificios / Torres (SETI-SETS):</b> con modo <i>Estándar</i> (pisos seguidos) y <i>Torre Atípica</i> (pisos saltados o sótanos). Además incluye el botón <b>Vista (Tubería/Bandeja)</b> para calcular bandejas portacables.<br>2) <b>Parcelaciones (SETU):</b> para conjuntos horizontales de casas con ductos subterráneos entre cámaras.',
            links: [
                { label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' },
                { label: 'Abrir Calculadora', url: '/herramientas/calculadora-tubos' }
            ],
            sugerencias: ['¿Cómo escribo la secuencia en Torre Atípica?', '¿Qué significa Tramo Extra SETI?']
        },
        {
            id: 'tubos-secuencia-atipica',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Cómo escribir la secuencia de pisos en Torre Atípica?',
            preguntas: [
                'como escribo torre atipica',
                'como poner sotanos y saltos de piso',
                'los pisos me salieron al reves en atipica'
            ],
            keywords: 'secuencia atipica guion coma sotano s1 s2 saltos arriba hacia abajo orden',
            respuesta: 'Escríbela siempre <b>de arriba hacia abajo</b> usando guion (<code>-</code>) para rangos seguidos y coma (<code>,</code>) para saltos o niveles especiales. Ejemplo: <code>15-10, 8, 5-1, S1, S2</code> crea del 15 al 10, salta al 8, baja del 5 al 1 y termina en Sótano 1 y Sótano 2.',
            links: [{ label: 'Ver ejemplo Torre Atípica', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué significa Directo SETI?', '¿Qué es Tramo Extra SETI (Fuera de Vertical)?']
        },
        {
            id: 'tubos-tramo-extra-seti',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Para qué sirve "Tramo Extra SETI (Fuera de Vertical)"?',
            preguntas: [
                'que es tramo extra seti',
                'cuando marcar fuera de vertical',
                'por que sale una fila dorada al final'
            ],
            keywords: 'tramo extra seti fuera de vertical fila dorada ambar horizontal pau total',
            respuesta: 'Activa <b>Tramo Extra SETI (Fuera de Vertical)</b> cuando el salón técnico SETI no queda justo debajo de la bajante vertical sino apartado en otro cuarto o sótano. Agrega una fila resaltada en dorado al final que suma el 100% de los PAUs del edificio solo hacia SETI (SETS = 0) para dimensionar esa canalización horizontal.',
            links: [{ label: 'Ver guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué es la casilla Directo SETI?', '¿Qué es PAU Acumulado?']
        },
        {
            id: 'tubos-directo-seti',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué hace la casilla "Directo SETI" en la tabla?',
            preguntas: [
                'que es directo seti',
                'cuando marco directo seti',
                'por que directo seti suma en sets pero no en seti'
            ],
            keywords: 'directo seti checkbox piso punto fijo no suma tubos verticales',
            respuesta: 'Marca <b>Directo SETI</b> en el piso donde los apartamentos están al lado del salón SETI y sus cables entran directo sin bajar por el buitrón vertical. Esos PAUs <b>no suman tubos</b> en la columna vertical SETI, pero <b>sí se cuentan hacia arriba (SETS)</b> porque igual necesitan señal de antena TDT desde cubierta.',
            links: [{ label: 'Ver tabla de Torres', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué es PAU Nivel y PAU Acumulado?', '¿Qué significan Calc. y Físicos?']
        },
        {
            id: 'tubos-pau-acumulado',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué significan PAUs Nivel y PAU Acumulado (SETI / SETS)?',
            preguntas: [
                'que es pau nivel y pau acumulado',
                'diferencia entre pau seti y pau sets',
                'como se acumulan los paus'
            ],
            keywords: 'pau nivel acumulado seti sets apartamentos viviendas puntos acceso usuario',
            respuesta: '• <b>PAUs Nivel:</b> cantidad de apartamentos/viviendas que hay únicamente en ese piso.<br>• <b>PAU Acumulado SETI:</b> suma de todos los apartamentos cuyos cables bajan por ese tramo hacia el salón inferior SETI.<br>• <b>PAU Acumulado SETS:</b> suma de todos los apartamentos cuyos cables suben por ese tramo hacia la terraza SETS.',
            links: [{ label: 'Ver desglose completo de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué es Área (AT) y CNC Cables?', '¿Qué son Curvas (>60°)?']
        },
        {
            id: 'tubos-area-cnc-curvas',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué son Área (AT), Curvas (>60°) y CNC Cables (mm²)?',
            preguntas: [
                'que es area at',
                'que es cnc cables mm2',
                'como afectan las curvas mayores a 60 grados'
            ],
            keywords: 'area at cnc cables mm2 curvas 60 grados llenado tubo sch40 pvc emt',
            respuesta: '• <b>Área (AT):</b> espacio interior útil disponible dentro de UN tubo del material y diámetro elegidos (en mm²).<br>• <b>Curvas (>60°):</b> número de codos cerrados en el tramo; cada curva reduce el espacio útil normativo porque dificulta halar los cables.<br>• <b>CNC Cables (mm²):</b> espacio total que ocupan todos los cables acumulados en ese tramo. Cuando CNC supera el Área (AT), se necesita más de 1 tubo.',
            links: [{ label: 'Ver tabla de Tuberías', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué diferencia hay entre Calc. y Físicos?', '¿Cómo reducir la cantidad de tubos?']
        },
        {
            id: 'tubos-calc-fisicos-total',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué diferencia hay entre Calc., Físicos y TOTAL TUBOS?',
            preguntas: [
                'diferencia entre calc y fisicos',
                'que es total tubos',
                'por que calc dice 1.1 y fisicos 2'
            ],
            keywords: 'calc fisicos total tubos redondeo seti sets cuantos tubos comprar',
            respuesta: '<b>Calc.</b> es la división matemática exacta (ej. <code>1.15</code> tubos). Como no puedes instalar 1.15 tubos en obra, <b>Físicos</b> redondea hacia arriba al entero real necesario (<code>2</code> tubos). <b>TOTAL TUBOS</b> suma los Tubos Físicos de SETI + los Tubos Físicos de SETS en ese tramo.',
            links: [{ label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Me salen demasiados tubos físicos, cómo bajarlos?', '¿Cómo calculo Bandejas Portacables?']
        },
        {
            id: 'tubos-reducir-cantidad',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: 'Me salen muchos tubos físicos, ¿cómo optimizo el resultado?',
            preguntas: [
                'me salen muchos tubos en un piso',
                'como reducir numero de tubos',
                'salen 4 o 5 tubos que hago'
            ],
            keywords: 'muchos tubos reducir optimizar diametro pulgadas sch40 curvas bandejas',
            respuesta: 'Prueba dos ajustes en esa fila:<br>1) Aumenta el <b>Diámetro</b> del tubo (por ejemplo de <code>1 1/2"</code> a <code>2"</code> o <code>2 1/2"</code>).<br>2) Revisa si pusiste más <b>Curvas (>60°)</b> de las reales.<br>Si el proyecto tiene muchos apartamentos y exige demasiados tubos, cambia a <b>Vista Bandeja</b> para usar bandeja portacables.',
            links: [{ label: 'Abrir Calculadora de Tubos', url: '/herramientas/calculadora-tubos' }],
            sugerencias: ['¿Cómo funciona la tabla de Bandejas Portacables?']
        },
        {
            id: 'tubos-bandejas',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Cómo leer la tabla de Bandejas Portacables y Bandeja Comercial?',
            preguntas: [
                'como funciona vista bandeja',
                'que es alto bandeja y bandeja comercial recomendada',
                'como leer ancho bandeja seti y sets'
            ],
            keywords: 'bandeja portacables alto ancho seti sets comercial recomendada mm',
            respuesta: 'En <b>Vista (Tubería/Bandeja)</b> ingresas el <b>Alto Bandeja (mm)</b> (ej. 80 mm). La tabla calcula el espacio requerido para SETI y SETS, te muestra el <b>Ancho Bandeja SETI / SETS</b> en mm, su suma en <b>Total Bandejas Portacable (mm)</b> y finalmente en <b>Bandeja Comercial Recomendada (mm)</b> te da la medida estándar de catálogo que debes comprar (100, 150, 200, 300 mm, etc.).',
            links: [{ label: 'Ver Tabla de Bandejas', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Cómo funcionan las Parcelaciones (SETU)?']
        },
        {
            id: 'tubos-parcelaciones',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Cómo usar la pestaña Parcelaciones (SETU) para casas o lotes?',
            preguntas: [
                'como calcular tubos en parcelaciones',
                'que es tramo desde hasta y paus tu',
                'parcelaciones setu'
            ],
            keywords: 'parcelaciones setu desde hasta camaras tu unidades inmobiliarias subterraneo',
            respuesta: 'En la pestaña <b>Parcelaciones (SETU)</b> cada fila representa un tramo subterráneo entre dos puntos (<b>Desde</b> y <b>Hasta</b>, ej. <i>SETU → Cámara 1</i>). En <b>PAUs / TU</b> escribes cuántas casas o lotes pasan por ese ducto, ajustas Material, Diámetro y Curvas, y obtienes los tubos físicos de SETI, SETS y TOTAL TUBOS.',
            links: [{ label: 'Ver Tabla de Parcelaciones', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué significa Tramo (Piso X) en amarillo?']
        },
        {
            id: 'tubos-piso-ref',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué significa el texto amarillo "(Piso X)" en la columna Tramo?',
            preguntas: [
                'que significa piso en amarillo en tramo',
                'como leer piso 4 a piso 3 (piso 3)'
            ],
            keywords: 'tramo amarillo parentesis piso referencia fila',
            respuesta: 'Cuando ves <code>Piso 4 a Piso 3 (Piso 3)</code>, el texto en amarillo entre paréntesis te indica exactamente a qué piso corresponden los PAUs y configuraciones editables de esa fila, para que nunca te confundas al mirar un tramo entre dos niveles.',
            links: [{ label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Cómo agrego un tramo manual en la tabla?']
        },

        // =================================================================
        // 5. CALCULADORA DE PÉRDIDAS TDT COAXIAL (15 entradas)
        // =================================================================
        {
            id: 'tdt-ventana-47-70',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Cuál es el rango válido de señal TDT y qué significan los colores?',
            preguntas: [
                'cual es el rango permitido de tdt',
                'por que sale rojo o verde en nivel de senal',
                'que pasa si tengo mas de 70 dbuv o menos de 47'
            ],
            keywords: '47 70 dbuv rango conforme verde rojo amarillo saturacion pixelacion crc 5405',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 32 (Numeral 2.4.1.4)',
            respuesta: 'Según la norma RITEL (Res. CRC 7930 de 2025, <b>pág. 32</b>), el televisor debe recibir entre <b>47 y 70 dBµV</b> (tanto en 470 MHz como en 698 MHz).<br>• <b>Verde:</b> dentro de norma (conforme).<br>• <b>Rojo < 47 dBµV:</b> señal muy débil (se pixela).<br>• <b>Rojo > 70 dBµV:</b> señal muy fuerte (satura el TV).',
            links: [
                { label: '📄 Ver Pág. 32 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=32' },
                { label: 'Ver detalles en Guía TDT', url: '/help/loss-gen-app' },
                { label: 'Abrir Calculadora TDT', url: '/herramientas/loss-gen-app' }
            ],
            sugerencias: ['Me sale >70 dBµV en pisos altos, ¿qué hago?', '¿Por qué falla en 698 MHz pero no en 470 MHz?']
        },
        {
            id: 'tdt-470-698',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Por qué la tabla calcula 470 MHz (Baja) y 698 MHz (Alta)?',
            preguntas: [
                'que es 470 mhz y 698 mhz',
                'por que hay columna baja y alta',
                'cual es la diferencia entre baja y alta'
            ],
            keywords: '470 698 mhz baja alta frecuencia uhf atenuacion cable',
            respuesta: 'La TV digital (TDT) transmite en la banda UHF entre 470 y 698 MHz. Como el cable coaxial pierde más señal en frecuencias altas (698 MHz) que en bajas (470 MHz), evaluamos ambos extremos para garantizar que todos los canales se vean bien en el televisor.',
            links: [{ label: 'Ver Tabla de Resultados TDT', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Cómo corrijo si falla solo en 698 MHz?', '¿Qué diferencia hay entre RG-11 y RG-6?']
        },
        {
            id: 'tdt-pisos-altos-rojo',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: 'Solución cuando pisos altos superan los 70 dBµV (saturación)',
            preguntas: [
                'pisos superiores me dan mas de 70 dbuv',
                'senal muy alta en ultimos pisos',
                'como bajo el nivel en pisos de arriba'
            ],
            keywords: 'mas 70 dbuv exceso saturacion rojo pisos altos derivador 24 26 db cabecera',
            respuesta: 'Los pisos cercanos a la terraza reciben la señal casi sin pérdidas de cable. Para bajarlos debajo de 70 dBµV: <b>aumenta el valor del Derivador (dB)</b> en esos pisos altos (ej. usa <code>24 dB</code> o <code>26 dB</code>) o baja unos dBµV el <b>Nivel de Salida</b> en cabecera.',
            links: [{ label: 'Ver ejemplo en TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué hago si los pisos bajos caen debajo de 47 dBµV?']
        },
        {
            id: 'tdt-pisos-bajos-rojo',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: 'Solución cuando pisos bajos caen debajo de 47 dBµV (señal débil)',
            preguntas: [
                'pisos de abajo menores a 47 dbuv',
                'no llega suficiente senal al piso 1',
                'como subo la senal en pisos inferiores'
            ],
            keywords: 'menor 47 dbuv debil falta senal pisos bajos rg11 cadena amplificador intermedio',
            respuesta: 'Tienes 4 soluciones prácticas:<br>1) Usa <b>Derivadores</b> más pequeños abajo (ej. <code>12 dB</code> o terminal).<br>2) Reduce <b>Pisos por Cadena</b> (divide la torre en varias bajantes más cortas).<br>3) Usa cable <b>RG-11</b> en el tramo troncal.<br>4) Activa el <b>Amplificador Intermedio</b> para re-inyectar ganancia al bloque inferior.',
            links: [{ label: 'Guía Calculadora TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué es Pisos por Cadena?', '¿Qué es Derivación vs Paso (dB)?']
        },
        {
            id: 'tdt-derivacion-vs-paso',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué significan Derivación (dB) y Paso (dB) en Config. Pisos?',
            preguntas: [
                'que es derivacion y paso en db',
                'diferencia entre derivacion y paso',
                'que pongo en paso si es el ultimo piso de la cadena'
            ],
            keywords: 'derivacion paso db tap derivador terminal 0 db config pisos',
            respuesta: '• <b>Derivación (dB):</b> es la pérdida que sufre la señal que sale hacia el pasillo/apartamentos de ESE piso (valores altos arriba como 24 dB, bajos abajo como 12 dB).<br>• <b>Paso (dB):</b> es la pequeña pérdida (ej. 1.5 a 2.5 dB) al atravesar el derivador para seguir bajando al piso siguiente. En el último piso terminal suele ser 0 (o usar carga terminal).',
            links: [{ label: 'Ver tabla Config. Pisos', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué son Splitter Torre y Splitter Apto?', '¿Qué es Bifurcación?']
        },
        {
            id: 'tdt-splitters-torre-apto',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué son Splitter Torre (dB), Splitter Apto (dB) y Toma (dB)?',
            preguntas: [
                'que es splitter torre y splitter apto',
                'que pongo en toma db',
                'que es columna repartidor en resultados'
            ],
            keywords: 'splitter torre apto repartidor toma db 4 8 salida atenuacion',
            respuesta: '• <b>Splitter Torre (dB):</b> pérdida del repartidor en el pasillo que divide la salida del derivador hacia los apartamentos del piso (ej. ~8 dB para 4 salidas).<br>• <b>Splitter Apto (dB):</b> pérdida del repartidor interno dentro del apartamento hacia sus televisores (ej. ~4 dB para 2 tomas).<br>• <b>Toma (dB):</b> pérdida propia de la toma de pared del usuario (~0.5 a 1.0 dB).<br>En Resultados, <b>Repartidor (dB)</b> suma Splitter Torre + Splitter Apto (+ Bifurcación si aplica).',
            links: [{ label: 'Ver Tabla de Resultados TDT', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Cómo funcionan las pestañas de Verticales?', '¿Qué es RG-11 vs RG-6?']
        },
        {
            id: 'tdt-verticales-tabs',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Cómo funcionan las pestañas de Verticales y Pisos por Cadena?',
            preguntas: [
                'para que sirven las pestanas de verticales',
                'como agrego otra torre en loss gen app',
                'que es pisos por cadena'
            ],
            keywords: 'verticales pestanas tabs clonar pisos por cadena torre bloque multi hoja excel',
            respuesta: 'Las <b>pestañas de Verticales</b> arriba te permiten diseñar varias torres o bajantes independientes dentro de un mismo archivo (incluso clonando una vertical base). Por otro lado, <b>Pisos por Cadena</b> divide una vertical alta en bajantes de X pisos cada una. Al exportar a Excel se crea una hoja por vertical.',
            links: [{ label: 'Abrir Calculadora TDT Coaxial', url: '/herramientas/loss-gen-app' }],
            sugerencias: ['¿Cómo funciona el Amplificador Intermedio?']
        },
        {
            id: 'tdt-parametros-base',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué significan Dist. Troncal, Dist. Distr. Base, Salto Piso y Conectores Base?',
            preguntas: [
                'que es dist distr base',
                'que es salto piso a piso',
                'que pongo en conectores base y dist troncal'
            ],
            keywords: 'dist troncal distr base salto piso a piso conectores base metros cable',
            respuesta: '• <b>Dist. Troncal (m):</b> metros de RG-11 desde la antena hasta el inicio de la bajante.<br>• <b>Dist. Distr. Base (m):</b> metros iniciales de RG-6 hasta el primer piso atendido.<br>• <b>Salto Piso a Piso (m):</b> altura entre pisos consecutivos (típicamente 3.0 a 3.5 m) que se va sumando piso a piso.<br>• <b>Conectores Base:</b> conectores F mínimos iniciales del tramo.',
            links: [{ label: 'Guía Calculadora TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué es Derivación y Paso?']
        },

        // =================================================================
        // 6. CALCULADORA DE PÉRDIDAS FIBRA ÓPTICA (15 entradas)
        // =================================================================
        {
            id: 'fibra-rango-micronodo',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué es la Potencia Rx (dBm) y cuál es el rango válido del Micro-Nodo?',
            preguntas: [
                'cual es el rango valido en fibra optica',
                'que significa potencia rx dbm',
                'como leer numeros negativos en dbm'
            ],
            keywords: 'potencia rx dbm rango operativo -15 +4 micro nodo tv margen conforme',
            respuesta: '<b>Potencia Rx (dBm)</b> es la fuerza de luz que llega al receptor (Micro-Nodo) dentro de cada casa. El rango saludable por defecto es <b>-15.0 a +4.0 dBm</b>.<br>⚠️ Ojo con los signos negativos: <code>-6 dBm</code> es una señal MÁS fuerte que <code>-14 dBm</code>. La columna <b>Margen (dB)</b> te dice qué tan lejos estás de fallar.',
            links: [
                { label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' },
                { label: 'Abrir Calculadora Fibra', url: '/herramientas/loss-fiber-app' }
            ],
            sugerencias: ['Potencia Rx me sale mayor a +4 dBm (rojo)', 'Potencia Rx me sale menor a -15 dBm']
        },
        {
            id: 'fibra-exceso-o-falta',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué hacer si una casa sale Fuera de Rango (> +4 dBm o < -15 dBm)?',
            preguntas: [
                'como corrijo fuera de rango en fibra',
                'potencia rx menor a -15 dbm',
                'potencia rx mayor a +4 dbm'
            ],
            keywords: 'fuera de rango rojo saturacion -15 +4 splitter potencia tx atenuador edfa',
            respuesta: '• Si es <b>mayor a +4 dBm (saturación):</b> llega demasiada luz; reduce la Potencia Tx del sector o usa un splitter con más salidas.<br>• Si es <b>menor a -15 dBm (luz débil):</b> sube la Potencia Tx / divide en más sectores, cambia splitters 1x16 por 1x8 o reduce conectores mecánicos.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué es Desbalance en el resumen de sectores?']
        },
        {
            id: 'fibra-sectores-tx',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Para qué sirven los Sectores / Transmisores y el Splitter Cabecera?',
            preguntas: [
                'que es un sector o transmisor en fibra',
                'como duplicar un sector',
                'que es splitter cabecera odf'
            ],
            keywords: 'sector transmisor tx dbm edfa splitter cabecera odf duplicar urbanizacion',
            respuesta: 'Cada <b>Sector / Transmisor</b> representa una salida óptica independiente (por ejemplo, un puerto de un amplificador EDFA o un transmisor óptico) con su propia <b>Potencia Tx (dBm)</b> y su <b>Splitter de Cabecera / ODF</b>. Puedes crear varios sectores o duplicar uno existente para urbanizaciones grandes.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué es una Caja NAP y cómo pongo las casas?', '¿Qué significan 1550 nm, Troncal 12H y Drop 2H?']
        },
        {
            id: 'fibra-nap-tabla',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: 'Explicación de todas las columnas de la tabla de Cajas NAP',
            preguntas: [
                'que significan las columnas de cajas nap',
                'como pongo la secuencia de casas en nap',
                'que es drop min y drop max'
            ],
            keywords: 'caja nap ramal hilo dist troncal splitter nap casas lotes secuencia drop min max fusiones conectores',
            respuesta: '• <b>Caja NAP / Bloque:</b> código de la caja óptica.<br>• <b>Ramal / Fibras e Hilo:</b> cable troncal e hilo de fibra asignado.<br>• <b>Dist. Troncal (m):</b> metros desde cabecera hasta la NAP.<br>• <b>Splitter NAP:</b> divisor interno (ej. 1x4, 1x8).<br>• <b>Casas / Lotes (Secuencia):</b> rango con guion o coma (ej. <code>1-8</code> o <code>1-4, 9</code>).<br>• <b>Drop Mín / Máx (m):</b> acometida hasta la casa más cercana y más lejana de esa NAP.<br>• <b>Fusiones / Conectores:</b> empalmes en esa ruta.',
            links: [{ label: 'Ver desglose completo de Fibra', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Cómo se interpreta la tabla Resultados casa por casa?']
        },
        {
            id: 'fibra-resultados-desbalance',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué es el Resumen Global de Sectores y qué significa Desbalance?',
            preguntas: [
                'que es desbalance en fibra optica',
                'resumen global consolidado de sectores',
                'que es rx min y rx max'
            ],
            keywords: 'desbalance resumen global sectores casas atendidas metros drop perdida max rx min rx max estado sector',
            respuesta: 'El <b>Resumen Global</b> consolida todos tus sectores mostrando: Casas Atendidas, Metros totales de Drop, Pérdida Máxima, Rx Mínima, Rx Máxima y <b>Desbalance</b>. El Desbalance es la diferencia en dB entre la casa que recibe más luz y la que recibe menos; entre menor sea, más equilibrada está toda la urbanización.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Por qué se usa 1550 nm en fibra TDT?']
        },
        {
            id: 'fibra-1550-g657',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Por qué se usa 1550 nm y qué son Troncal 12H y Drop 2H G.657?',
            preguntas: [
                'que es longitud de onda 1550 nm',
                'diferencia cable troncal 12 hilos y drop 2 hilos g657',
                'que pierde mas en fibra el cable o los splitters'
            ],
            keywords: '1550 nm troncal 12h drop 2h g657 fusion conector mecanico atenuacion db/km',
            respuesta: 'En TV/TDT por fibra se usa <b>1550 nm</b> porque tiene menor atenuación (~0.22–0.25 dB/km) y es compatible con amplificadores EDFA. El <b>Troncal 12H</b> va de cabecera a las Cajas NAP; el <b>Drop 2H G.657</b> es flexible para entrar de la NAP a cada casa. En fibra, la mayor pérdida la producen los <b>Splitters</b> y conectores mecánicos, mucho más que la distancia del cable.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué es un Micro-Nodo TV?']
        },

        // =================================================================
        // 7. REGISTRO DE INSTALACIÓN TDT EN OBRA (12 entradas)
        // =================================================================
        {
            id: 'obra-pestanas-flujo',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Cuáles son las 5 pestañas de Registro de Obra y en qué orden se llenan?',
            preguntas: [
                'como usar informes de obra tdt',
                'para que sirve cada pestana de informes obra',
                'flujo de registro de instalacion tdt'
            ],
            keywords: 'informes obra configuracion sets vertical dispersion red interior informe desglose flujo',
            respuesta: 'Se llena de izquierda a derecha:<br>1) <b>Configuración:</b> nombre, torre, rango de pisos, sufijos de aptos (ej. <code>01, 02</code>) y espacios (Sala, Alcobas).<br>2) <b>SETS & Vertical:</b> equipos en cabecera y bajante por piso.<br>3) <b>Dispersión:</b> acometida por cada apartamento.<br>4) <b>Red Interior:</b> repartidor, cable y tomas dentro de cada espacio.<br>5) <b>Informe:</b> totales consolidados de material y avance para Excel/PDF.',
            links: [
                { label: 'Guía Registro de Obra TDT', url: '/help/informes-obra' },
                { label: 'Abrir Registro de Obra', url: '/herramientas/informes-obra' }
            ],
            sugerencias: ['¿Cómo clonar pisos en Dispersión o Red Interior?', '¿Para qué sirve el estado "No Aplica"?']
        },
        {
            id: 'obra-clonar-pisos',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Cómo clonar un piso modelo a otros pisos sin dañar el Estado?',
            preguntas: [
                'como clonar pisos en informes de obra',
                'copiar medidas de un piso a muchos pisos',
                'clonar sin cambiar el estado a instalado'
            ],
            keywords: 'clonar rango pisos plantilla origen desde hasta copiar todo estado pendiente dispersion internas',
            respuesta: 'Tanto en <b>Dispersión</b> como en <b>Red Interior</b> tienes un panel de <b>Clonar a Rango de Pisos</b> (y el botón rápido <b>📋 Clonar este piso</b> en el encabezado de cada piso). Elige Piso Origen, Desde y Hasta Piso Destino. Si solo quieres copiar medidas y dejar pendiente la instalación, <b>desmarca la casilla "Estado"</b> antes de pulsar Clonar.',
            links: [{ label: 'Ver ejemplo de clonación', url: '/help/informes-obra' }],
            sugerencias: ['¿Para qué sirve el estado No Aplica?', '¿Qué son Cargas y Etiquetas?']
        },
        {
            id: 'obra-no-aplica',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Para qué sirve el estado "No Aplica" en obra?',
            preguntas: [
                'que hace el estado no aplica',
                'mi avance no llega al 100%',
                'como excluyo un apartamento o cuarto que no existe'
            ],
            keywords: 'no aplica avance 100% excluir apartamento espacio pendiente porcentaje',
            respuesta: 'Si un apartamento no lleva cierta toma (por ejemplo un estudio sin Alcoba 2) o un piso no tiene apartamentos, selecciona el estado <b>No Aplica</b>. El sistema excluye automáticamente ese punto del cálculo de avance para que tu proyecto pueda llegar limpio al 100%.',
            links: [{ label: 'Guía Registro de Obra TDT', url: '/help/informes-obra' }],
            sugerencias: ['¿Cómo veo los totales de material en Informe?']
        },
        {
            id: 'obra-columnas-tabla',
            categoria: 'Registro de Obra TDT',
            titulo: 'Significado de las columnas: Referencia, Cable, Conectores, Cargas y Etiquetas',
            preguntas: [
                'que son cargas en informes de obra',
                'que va en referencia valor db y etiquetas',
                'que muestra la tabla consolidada de informe'
            ],
            keywords: 'referencia valor db cable tipo metros conectores cargas 75 ohm etiquetas observaciones total general',
            respuesta: '• <b>Equipo/Ítem y Referencia/Valor (dB):</b> dispositivo montado y su valor en dB.<br>• <b>Cable Tipo y Cable (m):</b> RG-6/RG-11 y metros reales tendidos.<br>• <b>Conectores:</b> conectores F colocados.<br>• <b>Cargas:</b> tapones terminales de 75Ω en salidas libres para evitar rebotes.<br>• <b>Etiquetas:</b> marquillas de identificación.<br>• En la pestaña <b>Informe</b> se suman todos por etapa (SETS, Vertical, Dispersión, Interior) y se muestra el <b>TOTAL GENERAL</b>.',
            links: [{ label: 'Ver desglose completo de Obra', url: '/help/informes-obra' }],
            sugerencias: ['¿Cómo exporto el informe de obra a Excel o PDF?']
        },

        // =================================================================
        // 8. GLOSARIO TÉCNICO Y SITIOS DE INTERÉS (14 entradas)
        // =================================================================
        {
            id: 'glosario-ritel-crc',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué es la norma RITEL 2025 y dónde la descargo?',
            preguntas: [
                'que es ritel',
                'donde descargo la norma ritel 2025',
                'resoluciones crc 6771 5993'
            ],
            keywords: 'ritel 2025 norma reglamento crc 6771 5993 pdf sitios de interes',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 1–38 | Res. CRC 6771 de 2022',
            respuesta: '<b>RITEL</b> es el Reglamento Interno de Telecomunicaciones en Colombia que regula los ductos y redes de TV/Internet en edificios y conjuntos nuevos. Puedes abrir los PDFs oficiales directamente desde aquí o en <b>Sitios de Interés</b> (<code>/sitios</code>).',
            links: [
                { label: '📄 Abrir PDF RITEL 2025', url: '/resolucion-crc-7930-de-2025.pdf#page=1' },
                { label: '📄 Abrir PDF Res. 6771/2022', url: '/resolucion-crc-6771-de-2022.pdf#page=1' },
                { label: 'Ver Guía RITEL y Sitios', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué significan PAU, SETI, SETS y SETU?', '¿Dónde consulto cobertura TDT y catálogos?']
        },
        {
            id: 'glosario-pau-seti-sets-setu',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué significan PAU, SETI, SETS y SETU en lenguaje simple?',
            preguntas: [
                'que es pau',
                'diferencia entre seti sets y setu',
                'que significan las siglas seti sets'
            ],
            keywords: 'pau seti sets setu punto acceso usuario salon inferior superior unico',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 9–11 (Numeral 1.4 Definiciones)',
            respuesta: '• <b>PAU:</b> cada apartamento, casa o local que recibe el servicio (<b>pág. 9</b>).<br>• <b>SETI:</b> Salón Inferior (abajo en el edificio) donde llegan los operadores de internet y telefonía (<b>pág. 10</b>).<br>• <b>SETS:</b> Salón Superior (terraza/cubierta) donde van los equipos de la antena TDT (<b>pág. 10</b>).<br>• <b>SETU:</b> Salón Único usado en urbanizaciones o parcelaciones de casas (<b>pág. 11</b>).',
            links: [
                { label: '📄 Ver Págs. 9–11 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=9' },
                { label: 'Ver detalles en Glosario', url: '/help/glosario' }
            ],
            sugerencias: ['¿Qué es dBµV vs dBm?', '¿Qué es un Derivador vs un Splitter?']
        },
        {
            id: 'glosario-dbuv-vs-dbm',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué diferencia hay entre dB, dBµV y dBm?',
            preguntas: [
                'diferencia entre dbuv y dbm',
                'que significa db',
                'por que coaxial usa dbuv y fibra dbm'
            ],
            keywords: 'db dbuv dbm unidades senal coaxial fibra optica diferencia',
            respuesta: '• <b>dB (Decibelio):</b> mide cuánto se gana (amplifica) o se pierde (atenúa) una señal en el camino.<br>• <b>dBµV:</b> mide el nivel de señal eléctrica en <b>cable coaxial TDT</b> (meta saludable: <code>47 a 70 dBµV</code>).<br>• <b>dBm:</b> mide la potencia de luz en <b>fibra óptica</b> (meta saludable del Micro-Nodo: <code>-15 a +4 dBm</code>).',
            links: [{ label: 'Ver Glosario Completo', url: '/help/glosario' }],
            sugerencias: ['¿Qué es un Micro-Nodo y una Caja NAP?', '¿Qué es RG-11 vs RG-6?']
        },
        {
            id: 'glosario-derivador-splitter-carga',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué es un Derivador, un Splitter y una Carga Terminal de 75Ω?',
            preguntas: [
                'diferencia entre derivador y splitter',
                'para que sirve la carga terminal 75 ohm',
                'que es un repartidor'
            ],
            keywords: 'derivador tap splitter repartidor carga terminal 75 ohm salidas libres rebote',
            respuesta: '• <b>Derivador (Tap):</b> saca una fracción de señal hacia un piso y deja pasar la línea principal hacia abajo.<br>• <b>Splitter (Repartidor):</b> divide la señal en partes iguales hacia varias salidas (2, 4 u 8).<br>• <b>Carga Terminal 75Ω:</b> tapón resistivo que se enrosca en salidas libres sin usar para evitar rebotes e interferencias en los televisores.',
            links: [{ label: 'Ver Glosario Completo', url: '/help/glosario' }],
            sugerencias: ['¿Qué es RG-11 vs RG-6?', '¿Qué es PAU y SETI/SETS?']
        },
        {
            id: 'glosario-sitios-interes',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué herramientas externas encuentro en Sitios de Interés (/sitios)?',
            preguntas: [
                'que hay en sitios de interes',
                'donde veo cobertura tdt para todos',
                'catalogos televes johansson tecnesya riverline'
            ],
            keywords: 'sitios interes enlaces tdt para todos cobertura tecnesya riverline johansson televes catalogos',
            respuesta: 'En <code>/sitios</code> tienes enlaces directos verificados a:<br>• <b>Normatividad:</b> Norma RITEL 2025, CRC 6771 y CRC 5993.<br>• <b>TDT Para Todos:</b> mapa oficial de cobertura por municipio para orientar antenas.<br>• <b>Fabricantes:</b> catálogos oficiales de Tecnesya, Riverline, Johansson y Televés para consultar pérdidas reales de equipos.',
            links: [
                { label: 'Abrir Sitios de Interés', url: '/sitios' },
                { label: 'Ver Glosario Completo', url: '/help/glosario' }
            ],
            sugerencias: ['¿Cómo uso las hojas técnicas en la Calculadora TDT?']
        },

        // =================================================================
        // 9. DESGLOSE DETALLADO POR COLUMNA Y DUDAS ESPECÍFICAS (+52 entradas)
        // =================================================================
        {
            id: 'col-horas-fecha',
            categoria: 'Módulo de Horas',
            titulo: 'Columna Fecha en Horas: ¿qué día debo seleccionar?',
            preguntas: ['que pongo en fecha en horas', 'zona horaria bogota colombia horas'],
            keywords: 'fecha dia calendario bogota colombia horas',
            respuesta: 'La columna <b>Fecha</b> indica el día exacto en que realizaste el trabajo (en zona horaria de Bogotá, Colombia). Si estás registrando una jornada de ayer, cambia la fecha antes de guardar.',
            links: [{ label: 'Guía Módulo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Cómo registro varios días de vacaciones?']
        },
        {
            id: 'col-horas-proyecto-cliente',
            categoria: 'Módulo de Horas',
            titulo: 'Columnas Proyecto y Cliente en Horas: autocompletado',
            preguntas: ['por que se llena solo el cliente en horas', 'como crear un proyecto nuevo en horas'],
            keywords: 'proyecto cliente autocompletar lista desplegable duplicado horas',
            respuesta: 'Al elegir un <b>Proyecto</b> existente de la lista, el sistema rellena automáticamente el <b>Cliente</b> y sus horas presupuestadas. Si es un proyecto nuevo, escríbelo en mayúsculas y sin espacios extra para evitar duplicados.',
            links: [{ label: 'Guía Módulo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Qué significa Avance Histórico?']
        },
        {
            id: 'col-horas-actividad',
            categoria: 'Módulo de Horas',
            titulo: 'Columna Actividad en Horas: ¿qué opción elegir?',
            preguntas: ['que actividades hay en horas', 'que es columna actividad en horas'],
            keywords: 'actividad diseno instalacion revision documentacion mantenimiento novedad horas',
            respuesta: 'La columna <b>Actividad</b> clasifica en qué se invirtió el tiempo (por ejemplo: Diseño, Instalación, Revisión, Documentación o el tipo de Novedad). Sirve para analizar en qué etapa gasta más horas cada proyecto.',
            links: [{ label: 'Guía Módulo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Cómo filtro por proyecto o trabajador?']
        },
        {
            id: 'horas-graficos-filtros',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo usar los filtros y gráficos del panel de Horas?',
            preguntas: ['como filtro horas por mes o persona', 'para que sirven los graficos de horas'],
            keywords: 'filtros mes cliente trabajador proyecto buscar graficos distribucion carga',
            respuesta: 'Arriba de la tabla tienes filtros por <b>Mes, Cliente, Trabajador, Proyecto</b> y buscador rápido. Al cambiar cualquier filtro, tanto la tabla como las tarjetas resumen y los gráficos de carga se recalculan en tiempo real.',
            links: [{ label: 'Abrir Módulo de Horas', url: '/horas' }],
            sugerencias: ['¿Cómo exporto a Excel lo filtrado?']
        },
        {
            id: 'horas-personal-faltante',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo funciona el reporte o alerta de personal faltante en Horas?',
            preguntas: ['quien no ha registrado horas hoy', 'alerta personal faltante horas'],
            keywords: 'personal faltante reporte sin registro diario administracion',
            respuesta: 'En el panel administrativo de Horas el sistema compara los días hábiles contra los registros ingresados para identificar qué colaboradores aún no han reportado jornada.',
            links: [{ label: 'Guía Módulo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Cómo funciona el presupuesto de horas?']
        },
        {
            id: 'col-gastos-item',
            categoria: 'Módulo de Gastos',
            titulo: 'Columna Ítem en Gastos: qué escribir para mayor claridad',
            preguntas: ['que escribo en item en gastos', 'ejemplos de concepto o item en gastos'],
            keywords: 'item concepto almuerzo desayuno transporte peaje taxi material menor gastos',
            respuesta: 'En <b>Ítem</b> escribe de forma corta y clara en qué se usó el dinero (ej. <i>Almuerzo</i>, <i>Transporte</i>, <i>Peaje</i>, <i>Tornillería</i>). Si necesitas dar más detalle o número de factura, usa la columna <b>Observaciones</b>.',
            links: [{ label: 'Guía Módulo de Gastos', url: '/help/gastos' }],
            sugerencias: ['¿Qué significa V. Unitario y Cant.?']
        },
        {
            id: 'col-gastos-observaciones',
            categoria: 'Módulo de Gastos',
            titulo: 'Columna Observaciones en Gastos: ¿es obligatoria?',
            preguntas: ['que pongo en observaciones en gastos', 'es obligatorio observaciones'],
            keywords: 'observaciones factura soporte placa nota gastos',
            respuesta: 'No es obligatoria para gastos simples, pero es muy recomendable para anotar el <b>número de factura</b>, placa del vehículo, ruta del viaje o el motivo de un gasto extraordinario.',
            links: [{ label: 'Guía Módulo de Gastos', url: '/help/gastos' }],
            sugerencias: ['¿Cómo exporto los gastos a Excel?']
        },
        {
            id: 'gastos-exportar-excel',
            categoria: 'Módulo de Gastos',
            titulo: '¿Cómo exportar los Gastos a Excel para contabilidad?',
            preguntas: ['descargar excel de gastos', 'exportar viaticos a excel'],
            keywords: 'excel exportar gastos contabilidad filtros',
            respuesta: 'Aplica los filtros deseados (por ejemplo Mes, Trabajador o Estado PENDIENTE/PAGADO) y pulsa el botón <b>Exportar Excel</b>. El archivo descargará exactamente las filas visibles.',
            links: [{ label: 'Abrir Módulo de Gastos', url: '/gastos' }],
            sugerencias: ['¿Cómo liquido gastos pendientes?']
        },
        {
            id: 'gastos-abono-parcial',
            categoria: 'Módulo de Gastos',
            titulo: '¿Puedo liquidar solo algunos gastos de un trabajador y dejar otros pendientes?',
            preguntas: ['pagar solo algunos gastos', 'seleccionar gastos especificos para liquidar'],
            keywords: 'parcial liquidar seleccion casillas pendientes pagados',
            respuesta: 'Sí. En la columna izquierda de casillas marca únicamente los ítems que vas a pagar hoy y pulsa <b>Liquidar Selección</b>. Solo los marcados pasarán a <code>PAGADO</code>; los demás seguirán en <code>PENDIENTE</code>.',
            links: [{ label: 'Guía Módulo de Gastos', url: '/help/gastos' }],
            sugerencias: ['¿Cómo se usa el Saldo a Favor?']
        },
        {
            id: 'tubos-estandar-campos',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué significan Piso más alto, Piso del SETI y Aptos/Piso en Torre Estándar?',
            preguntas: ['como lleno torre estandar en calculadora de tubos', 'que pongo en piso del seti base'],
            keywords: 'torre estandar piso mas alto piso del seti base aptos por piso',
            respuesta: 'En <b>Torre Estándar</b> indicas:<br>• <b>Piso más alto:</b> último piso con apartamentos (ej. 12).<br>• <b>Piso del SETI (Base):</b> nivel donde inicia la torre y está el cuarto SETI (ej. 1, o S1 si hay sótanos).<br>• <b>Aptos/Piso:</b> cuántos apartamentos tiene cada piso típico.',
            links: [{ label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Cómo hago si algunos pisos tienen menos apartamentos?']
        },
        {
            id: 'tubos-editar-paus-piso',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Puedo cambiar los PAUs de un solo piso sin regenerar toda la torre?',
            preguntas: ['un piso tiene menos apartamentos', 'penthouse con menos paus', 'editar paus nivel'],
            keywords: 'paus nivel editar cambiar piso penthouse local comercial recalcular',
            respuesta: 'Sí. Una vez generada la tabla, haz clic directamente en la casilla numérica de <b>PAUs Nivel</b> del piso diferente (por ejemplo un penthouse de 2 aptos o un piso técnico con 0) y cambia el número: toda la columna de PAU Acumulado y Tubos se recalcula al instante.',
            links: [{ label: 'Abrir Calculadora de Tubos', url: '/herramientas/calculadora-tubos' }],
            sugerencias: ['¿Cómo agrego o elimino una fila manualmente?']
        },
        {
            id: 'tubos-materiales',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué materiales de tubería soporta la Calculadora (SCH40, PVC, EMT)?',
            preguntas: ['diferencia entre sch40 pvc y emt', 'que material de tubo elegir'],
            keywords: 'sch40 pvc emt material diametro interno area util at',
            respuesta: 'Puedes elegir entre <b>SCH40</b>, <b>PVC</b> o <b>EMT</b> por cada fila o de manera general. Como cada material tiene distinto espesor de pared, su diámetro interno real cambia, ajustando automáticamente el <b>Área (AT)</b> disponible.',
            links: [{ label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué es Área (AT) y CNC Cables?']
        },
        {
            id: 'tubos-diametros',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué diámetros de tubería están disponibles en la Calculadora?',
            preguntas: ['que diametros hay en calculadora de tubos', 'pulgadas disponibles tubos'],
            keywords: 'diametro pulgadas 1/2 3/4 1 1 1/4 1 1/2 2 2 1/2 3 4',
            respuesta: 'Incluye los diámetros comerciales normativos en pulgadas (desde 3/4" y 1" hasta 1 1/2", 2", 2 1/2", 3" y 4"). Si un tramo requiere muchos tubos de 1 1/2", prueba subir a 2" para reducir la cantidad física de ductos.',
            links: [{ label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Cómo cambio a Vista Bandejas?']
        },
        {
            id: 'tubos-agregar-eliminar-fila',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Para qué sirve la columna Acción (+ y papelera) en Calculadora de Tubos?',
            preguntas: ['como agrego un tramo manual en tubos', 'como borro una fila en calculadora de tubos'],
            keywords: 'accion agregar eliminar fila tramo manual boton mas basura',
            respuesta: 'Los botones de la columna <b>Acción</b> permiten insertar una fila personalizada en cualquier punto (por ejemplo un paso horizontal especial) o eliminar un tramo que no aplique en tu edificio.',
            links: [{ label: 'Abrir Calculadora de Tubos', url: '/herramientas/calculadora-tubos' }],
            sugerencias: ['¿Cómo exporto la tabla de tubos a Excel o PDF?']
        },
        {
            id: 'tubos-export-excel-pdf',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Cómo exportar el cálculo de Tubos o Bandejas a Excel y PDF?',
            preguntas: ['exportar tubos a pdf', 'descargar excel calculadora de tubos'],
            keywords: 'exportar excel pdf informe tubos bandejas parcelaciones',
            respuesta: 'Arriba de la tabla tienes los botones de <b>Exportar Excel</b> y <b>Exportar PDF</b>. Si estás viendo la tabla de Tubería, exporta el reporte de Tubería; si activaste Vista Bandeja, exporta automáticamente el cuadro de Bandejas Portacables.',
            links: [{ label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Cómo guardo el proyecto en el servidor?']
        },
        {
            id: 'tubos-total-paus-edificio',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Qué muestra el indicador "Total PAUs Edificio"?',
            preguntas: ['que es total paus edificio', 'por que el total de paus no coincide'],
            keywords: 'total paus edificio suma apartamentos viviendas',
            respuesta: 'Es la suma total de apartamentos/viviendas de todos los niveles de tu tabla. Úsalo para verificar rápidamente que coincide con el total de unidades del proyecto arquitectónico.',
            links: [{ label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué significa Directo SETI?']
        },
        {
            id: 'tdt-nivel-salida',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué valor debo poner en Nivel Salida (dBµV) en cabecera?',
            preguntas: ['que nivel de salida pongo en tdt', 'cuantos dbuv entrega una central programable'],
            keywords: 'nivel salida cabecera dbuv 108 110 112 115 central programable amplificador',
            respuesta: 'Por lo general una central programable o amplificador de cabecera en SETS entrega entre <b>108 y 115 dBµV</b> (consulta la hoja técnica del fabricante en <code>/sitios</code>). Ese número es tu punto de partida antes de restar pérdidas.',
            links: [{ label: 'Guía TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué pasa si supero 70 dBµV en los pisos altos?']
        },
        {
            id: 'tdt-conector-toma',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué significan Tipo Conector y Tipo Toma en Pérdidas TDT?',
            preguntas: ['cuanto pierde un conector f o una toma tdt', 'que selecciono en tipo conector y tipo toma'],
            keywords: 'tipo conector f compresion tipo toma pared perdida insercion db',
            respuesta: '• <b>Tipo Conector:</b> pérdida aproximada por cada conector tipo F de compresión (usualmente <code>0.1 a 0.2 dB</code> por conector).<br>• <b>Tipo Toma:</b> pérdida de inserción/paso de la toma final de TV en la pared del apartamento (usualmente <code>0.5 a 1.0 dB</code>).',
            links: [{ label: 'Guía TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué significan las columnas Derivador y Repartidor en Resultados?']
        },
        {
            id: 'tdt-bifurcacion',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Cuándo activar la opción de Bifurcación en Pérdidas TDT?',
            preguntas: ['que es bifurcacion en tdt', 'para que sirve el check de bifurcacion'],
            keywords: 'bifurcacion splitter troncal acoplador cadenas divisor cabecera',
            respuesta: 'Actívala cuando desde la cabecera usas un splitter o acoplador para dividir la señal hacia varias bajantes/cadenas. Te permite sumar esa pérdida extra de bifurcación solo en las cadenas que pasen por ese divisor.',
            links: [{ label: 'Guía TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué es Amplificador Intermedio?']
        },
        {
            id: 'tdt-amplificador-intermedio',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Para qué sirve el Amplificador Intermedio en torres altas?',
            preguntas: ['cuando usar amplificador intermedio en tdt', 'que hace la columna amplif db'],
            keywords: 'amplificador intermedio ganancia db bloque pisos torre alta resta perdidas',
            respuesta: 'En torres muy altas (ej. 25–35 pisos) la señal llega muy débil abajo aunque uses RG-11. Al activar <b>Amplificador Intermedio</b> inyectas ganancia (dB) a un bloque de pisos; en la tabla de resultados la columna <b>Amplif. (dB)</b> se resta de la pérdida total para devolver la señal al rango 47–70 dBµV.',
            links: [{ label: 'Guía TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Cuál es el rango válido de señal TDT?']
        },
        {
            id: 'tdt-col-derivador-resultados',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Por qué la columna Derivador (dB) en Resultados es mayor que el valor de un solo piso?',
            preguntas: ['por que en resultados el derivador da mas db que en config pisos', 'como suma derivador y paso'],
            keywords: 'derivador db resultados paso acumulado pisos superiores',
            respuesta: 'Porque en la tabla de Resultados la columna <b>Derivador (dB)</b> suma las <b>pérdidas de paso</b> de todos los derivadores superiores que la señal tuvo que atravesar antes de llegar a ese piso + la derivación propia de ese piso.',
            links: [{ label: 'Ver Tabla Resultados TDT', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué es Pérdida Total Baja y Alta?']
        },
        {
            id: 'tdt-col-repartidor-resultados',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué suma la columna Repartidor (dB) en la tabla de Resultados TDT?',
            preguntas: ['que incluye la columna repartidor db', 'por que repartidor da 12 db'],
            keywords: 'repartidor db splitter torre splitter apto bifurcacion resultados',
            respuesta: 'La columna <b>Repartidor (dB)</b> agrupa la pérdida del <b>Splitter de Torre</b> (pasillo) + el <b>Splitter de Apartamento</b> (+ la pérdida de bifurcación troncal si está activada para esa cadena).',
            links: [{ label: 'Ver Tabla Resultados TDT', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Cómo bajo las pérdidas si falla un piso?']
        },
        {
            id: 'tdt-resumen-torre',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué muestra la tabla Resumen al final de Calculadora TDT?',
            preguntas: ['que es la tabla resumen en loss gen app', 'nivel baja y nivel alta en resumen'],
            keywords: 'resumen torre peor caso nivel baja nivel alta descripcion',
            respuesta: 'Muestra de un solo vistazo los extremos y valores clave de cada vertical/torre (Pérdida Baja/Alta y Nivel Baja/Alta en dBµV) para confirmar rápidamente el cumplimiento global sin revisar fila por fila.',
            links: [{ label: 'Abrir Calculadora TDT', url: '/herramientas/loss-gen-app' }],
            sugerencias: ['¿Cómo exporto a Excel con múltiples hojas?']
        },
        {
            id: 'tdt-segunda-troncal',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Para qué sirve habilitar una segunda columna de cable troncal (RG11)?',
            preguntas: ['para que sirve la columna rg11 dist troncal', 'habilitar cable troncal en tdt'],
            keywords: 'cable troncal rg11 checkbox dist troncal metros grandes distancias exteriores',
            respuesta: 'Activa esa casilla cuando tu cabecera está lejos de la bajante (por ejemplo en otra torre o azotea contigua) y tiendes un tramo en cable grueso <b>RG-11</b> antes de entrar al buitrón RG-6.',
            links: [{ label: 'Guía TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué diferencia hay entre RG-11 y RG-6?']
        },
        {
            id: 'fibra-casas-sector-auto',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Cómo distribuyo automáticamente una secuencia de casas entre varias Cajas NAP?',
            preguntas: ['como repartir casas del sector entre cajas nap', 'secuencia global casas del sector'],
            keywords: 'casas del sector secuencia rango distribuir automaticamente cajas nap',
            respuesta: 'En el encabezado de cada sector tienes el campo <b>Casas del Sector (Secuencia / Rango)</b> (ej. <code>1-48</code> o <code>1-20, 25-52</code>). Al usar la distribución automática, el sistema reparte ese listado equitativamente entre las Cajas NAP configuradas en ese sector.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Cómo escribo rangos con saltos en una NAP?']
        },
        {
            id: 'fibra-secuencia-nap',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Cómo escribir rangos y saltos en "Casas / Lotes (Secuencia)" de una NAP?',
            preguntas: ['como escribo casas en una caja nap', 'saltos con coma en fibra'],
            keywords: 'secuencia casas lotes guion coma 1-8 1-4 8 12-15 nap',
            respuesta: 'Usa guiones para consecutivos (ej. <code>1-8</code>), comas para números sueltos (ej. <code>1, 3, 5</code>) o combínalos (ej. <code>1-4, 8, 12-15</code>). El sistema creará una fila de evaluación para cada número de casa listado.',
            links: [{ label: 'Ver Tabla Cajas NAP', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué es Drop Mín y Drop Máx?']
        },
        {
            id: 'fibra-drop-min-max',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Cómo calcula la herramienta la distancia Drop de cada casa entre Drop Mín y Drop Máx?',
            preguntas: ['para que pide drop min y drop max', 'distancia drop por casa'],
            keywords: 'drop min max interpolacion metros acometida g657',
            respuesta: 'Indicas la distancia de cable Drop desde la NAP hasta la casa más cercana (<b>Drop Mín</b>) y hasta la más lejana (<b>Drop Máx</b>). La calculadora asigna distancias progresivas entre ese mínimo y máximo para evaluar desde el mejor hasta el peor caso del bloque.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué es Margen (dB) en Resultados?']
        },
        {
            id: 'fibra-fusiones-vs-conectores',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Cuánto atenúa una fusión vs un conector mecánico en Fibra Óptica?',
            preguntas: ['cuanto pierde una fusion y un conector en fibra', 'diferencia fusion y conector mecanico'],
            keywords: 'fusion 0.10 conector mecanico 1.00 db empalme sc apc',
            respuesta: 'Por defecto la herramienta usa <b>0.10 dB por Fusión</b> (empalme térmico, muy baja pérdida) y <b>1.00 dB por Conector Mecánico</b> (o SC/APC rápido). Puedes ajustar ambos valores en la configuración del sector si usas conectores pre-pulidos de menor pérdida.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué pasa si la Potencia Rx queda fuera de rango?']
        },
        {
            id: 'fibra-margen-db',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué significa la columna Margen (dB) en Resultados de Fibra?',
            preguntas: ['que es margen db en fibra', 'cuanto margen es recomendable en fibra'],
            keywords: 'margen db sensibilidad -15 +4 micro nodo estabilidad',
            respuesta: 'El <b>Margen (dB)</b> indica cuántos decibeles de holgura hay antes de salirse del rango operativo del Micro-Nodo (por ejemplo, si el mínimo es -15 dBm y recibes -10 dBm, tienes +5 dB de margen). Se recomienda mantener al menos 2–3 dB de margen positivo.',
            links: [{ label: 'Ver Resultados Fibra', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué es Desbalance en el resumen?']
        },
        {
            id: 'fibra-rx-min-max',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué significan Potencia Rx Mín y Potencia Rx Máx en el Resumen de Sectores?',
            preguntas: ['que es potencia rx min y rx max', 'por que se comparan rx min y rx max'],
            keywords: 'rx min rx max casa mas lejana mas cercana desbalance sector',
            respuesta: '<b>Rx Mín</b> es la casa que recibe menos luz en ese sector (la más lejana o con más pérdidas) y <b>Rx Máx</b> es la que recibe más luz (la más cercana). Restando ambas se obtiene el <b>Desbalance</b> del sector.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Cómo exporto el proyecto de fibra a Excel o PDF?']
        },
        {
            id: 'obra-sufijos-aptos',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Cómo se escriben los "Sufijos de Apartamentos" en Configuración de Obra?',
            preguntas: ['como pongo sufijos de apartamentos', 'como genera 101 102 201 202'],
            keywords: 'sufijos apartamentos coma 01 02 03 04 configuracion pisos',
            respuesta: 'Escríbelos separados por comas, por ejemplo: <code>01, 02, 03, 04</code>. Al combinarlos con el rango de pisos (ej. Piso 1 al 5), el sistema crea automáticamente 101–104, 201–204, ..., 501–504.',
            links: [{ label: 'Guía Registro de Obra TDT', url: '/help/informes-obra' }],
            sugerencias: ['¿Cómo configuro los espacios interiores (Sala, Alcobas)?']
        },
        {
            id: 'obra-espacios-interiores',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Cómo defino los espacios interiores de cada apartamento (Sala, Alcobas)?',
            preguntas: ['como agrego sala y alcobas en red interior', 'espacios interiores en informes obra'],
            keywords: 'espacios interiores sala alcoba 1 alcoba 2 estudio red interior',
            respuesta: 'En la pestaña <b>Configuración</b> listas los espacios separados por coma (ej. <code>Sala, Alcoba 1, Alcoba 2</code>). Luego en <b>Red Interior</b> cada apartamento tendrá una fila por cada espacio para marcar su toma TDT, cable y estado. Si un apto tiene menos alcobas, márcale <b>No Aplica</b>.',
            links: [{ label: 'Guía Registro de Obra TDT', url: '/help/informes-obra' }],
            sugerencias: ['¿Cómo clono la Red Interior a otros pisos?']
        },
        {
            id: 'obra-sets-vertical',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Qué se registra en la pestaña SETS & Vertical?',
            preguntas: ['que pongo en sets y vertical', 'equipos de cabecera en informes de obra'],
            keywords: 'sets vertical antena mastil central programable derivador caja paso',
            respuesta: 'Tiene dos tablas: arriba (<b>SETS</b>) registras los equipos instalados en cubierta (Antena UHF, Mástil, Central Programable, Gabinete, cable bajante inicial). Abajo (<b>Vertical</b>) registras piso a piso los derivadores, cajas de paso, cable vertical, conectores y cargas de 75Ω.',
            links: [{ label: 'Guía Registro de Obra TDT', url: '/help/informes-obra' }],
            sugerencias: ['¿Qué es la pestaña Dispersión?']
        },
        {
            id: 'obra-dispersion-vs-interior',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Qué diferencia hay entre Dispersión y Red Interior en Obra?',
            preguntas: ['diferencia entre dispersion y red interior', 'que va en dispersion'],
            keywords: 'dispersion red interior acometida pasillo paau repartidor tomas tdt',
            respuesta: '• <b>Dispersión:</b> es el cable que va desde el derivador del pasillo/buitrón hasta el punto de entrada (PAU) de cada apartamento.<br>• <b>Red Interior:</b> es el repartidor dentro del apartamento y los cables que salen desde allí hacia cada toma TDT (Sala, Alcoba 1, Alcoba 2).',
            links: [{ label: 'Guía Registro de Obra TDT', url: '/help/informes-obra' }],
            sugerencias: ['¿Cómo funciona el botón rápido 📋 Clonar este piso?']
        },
        {
            id: 'obra-boton-clonar-rapido',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Para qué sirve el botón "📋 Clonar este piso" en Dispersión?',
            preguntas: ['para que sirve boton clonar este piso', 'atajo clonar piso dispersion'],
            keywords: 'clonar este piso boton atajo encabezado dispersion',
            respuesta: 'Al pulsar <b>📋 Clonar este piso</b> en el encabezado de un piso, el sistema selecciona automáticamente ese piso como "Piso Origen (Plantilla)" en el panel de clonación y te lleva directo ahí para que solo elijas el rango destino.',
            links: [{ label: 'Abrir Registro de Obra TDT', url: '/herramientas/informes-obra' }],
            sugerencias: ['¿Qué incluye la pestaña Informe (Desglose)?']
        },
        {
            id: 'obra-informe-exportar',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Qué contiene la pestaña Informe (Desglose) y cómo se exporta?',
            preguntas: ['como saco el informe final de obra', 'que muestra la tabla detalle de informe obra'],
            keywords: 'informe desglose consolidado origen piso apto espacio metros conectores etiquetas excel pdf',
            respuesta: 'La pestaña <b>Informe</b> muestra primero una tabla consolidada de totales por etapa (SETS, Vertical, Dispersión, Interior y TOTAL GENERAL) y debajo el desglose detallado fila por fila con Origen, Piso, Apto, Espacio, Equipo, Metros, Conectores y Etiquetas. Desde ahí exportas directo a <b>Excel</b> o <b>PDF</b>.',
            links: [{ label: 'Guía Registro de Obra TDT', url: '/help/informes-obra' }],
            sugerencias: ['¿Cómo guardo el avance diario en la nube?']
        },
        {
            id: 'glosario-rg11-rg6',
            categoria: 'Glosario y Sitios',
            titulo: '¿Cuál es la diferencia práctica entre cable RG-11 y RG-6?',
            preguntas: ['diferencia entre rg11 y rg6', 'cuando uso rg11 y cuando rg6'],
            keywords: 'rg11 rg6 coaxial grueso delgado atenuacion perdidas troncal',
            respuesta: '• <b>RG-11:</b> cable coaxial más grueso y rígido, pierde muy poca señal por metro. Se usa en tramos largos o troncales desde cubierta.<br>• <b>RG-6:</b> más delgado y fácil de doblar en ductos, con algo más de pérdida por metro. Se usa en bajantes cortas, dispersión y dentro de apartamentos.',
            links: [{ label: 'Ver Glosario Completo', url: '/help/glosario' }],
            sugerencias: ['¿Qué es dBµV vs dBm?', '¿Qué es una Carga Terminal de 75Ω?']
        },
        {
            id: 'glosario-micronodo',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué es un Micro-Nodo TV en fibra óptica?',
            preguntas: ['que es un micro nodo', 'para que sirve el micronodo en las casas'],
            keywords: 'micro nodo micronodo receptor optico fibra a coaxial casa tdt',
            respuesta: 'Un <b>Micro-Nodo</b> es un pequeño receptor óptico que se instala dentro de cada vivienda (o en el PAU): recibe la señal de TV que viene en luz por el cable Drop de fibra óptica y la convierte nuevamente a señal eléctrica coaxial para conectar los televisores de la casa.',
            links: [{ label: 'Ver Glosario Completo', url: '/help/glosario' }],
            sugerencias: ['¿Qué es una Caja NAP y un ODF?', '¿Cuál es el rango válido del Micro-Nodo?']
        },
        {
            id: 'glosario-odf-edfa',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué significan ODF y EDFA en redes de fibra óptica?',
            preguntas: ['que es odf', 'que es edfa en fibra optica'],
            keywords: 'odf distribuidor optico edfa amplificador fibra cabecera',
            respuesta: '• <b>ODF:</b> bandeja u organizador en la cabecera donde llegan los cables troncales de fibra y se conectan los pigtails y splitters.<br>• <b>EDFA:</b> amplificador óptico de alta potencia (usualmente con múltiples puertos de salida en dBm) para alimentar urbanizaciones grandes.',
            links: [{ label: 'Ver Glosario Completo', url: '/help/glosario' }],
            sugerencias: ['¿Qué es Cable Drop G.657?']
        },
        {
            id: 'glosario-buitron',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué es el buitrón o vertical de telecomunicaciones?',
            preguntas: ['que es un buitron', 'que es la vertical en un edificio'],
            keywords: 'buitron ducto vertical subida bajante pisos ritel',
            respuesta: 'El <b>buitrón</b> (o canalización principal vertical) es el espacio o ducto continuo que atraviesa verticalmente todos los pisos de un edificio desde los sótanos/SETI hasta la cubierta/SETS, por donde suben y bajan los tubos o bandejas de telecomunicaciones.',
            links: [{ label: 'Ver Glosario y Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué es Tramo Extra SETI (Fuera de Vertical)?']
        },
        {
            id: 'glosario-curvas-60',
            categoria: 'Glosario y Sitios',
            titulo: '¿Por qué la norma RITEL penaliza las curvas mayores a 60°?',
            preguntas: ['por que importan las curvas mayores a 60 grados', 'que pasa si pongo curvas en calculadora'],
            keywords: 'curvas 60 grados codos friccion halado cable reduccion area',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 8 (Gráfica 2) y Pág. 23',
            respuesta: 'Cada curva cerrada mayor a 60° (ver Gráfica 2, <b>pág. 8</b>) aumenta la fricción al halar cables dentro del tubo y puede dañar la fibra o el coaxial. Por eso RITEL descuenta un 15% por curva en la fórmula (<b>pág. 23</b>), lo que puede requerir un diámetro mayor o un tubo adicional.',
            links: [
                { label: '📄 Ver Pág. 8 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=8' },
                { label: 'Ver detalles en Calculadora', url: '/help/calculadora-tubos' }
            ],
            sugerencias: ['¿Qué es Área (AT) y CNC?']
        },
        {
            id: 'ayuda-buscador-chat',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Cómo usar este Centro de Ayuda y el Asistente SCITIC?',
            preguntas: ['como funciona la ayuda', 'como busco una columna de una tabla', 'como uso el chatbot'],
            keywords: 'ayuda wiki buscar chatbot asistente guias como usar',
            respuesta: 'En <code>/help</code> tienes 8 guías completas con explicación de cada botón y columna. Puedes filtrar por categoría o buscar por palabra clave. Y cuando tengas una duda puntual, pulsa el botón del <b>Asistente SCITIC</b>: funciona al instante sin internet externo y solo carga recursos cuando lo abres.',
            links: [{ label: 'Ver Índice de Ayuda', url: '/help' }],
            sugerencias: ['¿Qué significa PAU y SETI?', '¿Cómo registro horas en formato reloj?']
        },
        {
            id: 'horas-buscador-rapido',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo buscar rápido por texto en Horas?',
            preguntas: ['como busco una palabra en la tabla de horas', 'filtrar actividades por texto en horas'],
            keywords: 'buscar texto rapido tabla horas filtro palabra',
            respuesta: 'Usa el campo de <b>Búsqueda rápida</b> encima de la tabla de Horas para escribir cualquier parte del nombre del proyecto, cliente, trabajador o actividad y filtrar al instante.',
            links: [{ label: 'Abrir Módulo de Horas', url: '/horas' }],
            sugerencias: ['¿Cómo exporto a Excel?']
        },
        {
            id: 'horas-limpiar-cancelar',
            categoria: 'Módulo de Horas',
            titulo: '¿Para qué sirven los botones Limpiar y Cancelar Edición en Horas?',
            preguntas: ['diferencia entre limpiar y cancelar edicion', 'salir de modo edicion en horas'],
            keywords: 'limpiar cancelar edicion formulario horas reset',
            respuesta: '<b>Limpiar</b> borra los campos actuales del formulario para empezar un registro desde cero. <b>Cancelar Edición</b> aparece solo cuando estás modificando un registro existente y permite salir de esa edición sin alterar la fila original.',
            links: [{ label: 'Guía Módulo de Horas', url: '/help/horas' }],
            sugerencias: ['¿Cómo edito un registro guardado?']
        },
        {
            id: 'gastos-modo-rango-fechas',
            categoria: 'Módulo de Gastos',
            titulo: '¿Cuántas filas se crean al usar Rango de Días en Gastos?',
            preguntas: ['como crea filas rango de dias en gastos', 'gastos por rango fechas diarias'],
            keywords: 'rango dias fechas filas diarias multiplicar gastos',
            respuesta: 'Se crea una fila independiente por cada fecha entre el día inicial y el día final (ambos inclusive), cada una con el valor unitario × cantidad que ingresaste. Así puedes marcar o liquidar días específicos si hizo falta.',
            links: [{ label: 'Guía Módulo de Gastos', url: '/help/gastos' }],
            sugerencias: ['¿Cómo liquido gastos pendientes?']
        },
        {
            id: 'gastos-autorizar-ver-recibo',
            categoria: 'Módulo de Gastos',
            titulo: '¿Cómo volver a ver o imprimir un comprobante de un gasto ya PAGADO?',
            preguntas: ['ver recibo de gasto ya pagado', 'reimprimir comprobante de liquidacion'],
            keywords: 'reimprimir recibo comprobante pagado accion gastos pdf',
            respuesta: 'En la columna derecha <b>Acción</b> de cualquier fila en estado <code>PAGADO</code> puedes abrir el detalle o comprobante de la liquidación asociada para revisarlo o volverlo a imprimir.',
            links: [{ label: 'Abrir Módulo de Gastos', url: '/gastos' }],
            sugerencias: ['¿Qué es Saldo a Favor?']
        },
        {
            id: 'tubos-buro-piso-especial',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Cómo manejo un piso de parqueaderos o terraza sin apartamentos en Tubos?',
            preguntas: ['piso de parqueaderos con 0 apartamentos', 'piso tecnico sin paus en tubos'],
            keywords: '0 paus parqueadero local terraza piso sin apartamentos tubos',
            respuesta: 'Genera la torre incluyendo ese nivel (por ejemplo <code>S1</code> o <code>Piso 1</code>) y en la columna <b>PAUs Nivel</b> escribe <code>0</code>. Así la tubería igual contempla el paso físico de cables a través de ese piso sin sumar apartamentos inexistentes.',
            links: [{ label: 'Guía Calculadora de Tubos', url: '/help/calculadora-tubos' }],
            sugerencias: ['¿Qué es Directo SETI?']
        },
        {
            id: 'tubos-ejemplo-proyecto',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Puedo cargar un proyecto de ejemplo en Calculadora de Tubos?',
            preguntas: ['hay ejemplo precargado en tubos', 'como probar la calculadora de tubos'],
            keywords: 'ejemplo backup ritel probar calculadora tubos',
            respuesta: 'Sí, la calculadora permite generar una torre estándar o atípica en segundos: por ejemplo ingresa Piso más alto <code>10</code>, Piso SETI <code>1</code> y Aptos/Piso <code>4</code> y pulsa <b>Generar Infraestructura</b> para ver todas las columnas calculadas al instante.',
            links: [{ label: 'Abrir Calculadora de Tubos', url: '/herramientas/calculadora-tubos' }],
            sugerencias: ['¿Qué significa Tramo Extra SETI?']
        },
        {
            id: 'tdt-conectores-resultados',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué muestran las columnas Conectores (Cant. y dB) en Resultados TDT?',
            preguntas: ['que es conectores cant y db en tdt', 'cuantos conectores cuenta la tabla tdt'],
            keywords: 'conectores cant un db resultados perdidas tdt',
            respuesta: '<b>Cant. (un)</b> muestra el total acumulado de conectores F que atraviesa la señal hasta esa toma, y <b>dB</b> es la multiplicación de esa cantidad por la pérdida unitaria del conector elegido arriba.',
            links: [{ label: 'Guía TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Qué es Derivación vs Paso (dB)?']
        },
        {
            id: 'tdt-toma-resultados',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué significa la columna Toma (dB) en Resultados TDT?',
            preguntas: ['que es columna toma db en resultados tdt', 'perdida toma usuario final'],
            keywords: 'toma db pared usuario final perdida insercion tdt',
            respuesta: 'Representa la pérdida de señal (en dB) de la toma coaxial instalada en la pared del apartamento antes de conectar el cable hacia el televisor (típicamente entre <code>0.5 y 1.0 dB</code>).',
            links: [{ label: 'Guía TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Cuál es el rango válido de señal TDT?']
        },
        {
            id: 'tdt-n-torres-aptos-tomas',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué definen N° Torres, N° Pisos, Aptos/Piso y Tomas/Apto en TDT?',
            preguntas: ['que pongo en n torres n pisos aptos piso y tomas apto', 'estructura torre tdt'],
            keywords: 'n torres n pisos aptos piso tomas apto configuracion inicial tdt',
            respuesta: 'Son las dimensiones básicas de la vertical actual: cuántos pisos habitables tiene, cuántos apartamentos hay por nivel y cuántas tomas de TV lleva cada apartamento (ej. Sala + 2 alcobas = 3 tomas). A partir de esto se genera la tabla Config. Pisos.',
            links: [{ label: 'Guía TDT Coaxial', url: '/help/loss-gen-app' }],
            sugerencias: ['¿Para qué sirven las pestañas de Verticales?']
        },
        {
            id: 'fibra-perdida-fibra-vs-total',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué diferencia hay entre Pérd. Fibra (dB) y Pérdida Total (dB)?',
            preguntas: ['diferencia perdida fibra y perdida total', 'por que perdida fibra es tan bajita'],
            keywords: 'perdida fibra db perdida total db vidrio splitters fusiones conectores',
            respuesta: '<b>Pérd. Fibra (dB)</b> mide únicamente lo que atenúa el vidrio del cable según sus metros (aprox. 0.25 dB por cada 1.000 metros, por eso suele ser pequeña). <b>Pérdida Total (dB)</b> suma Pérd. Fibra + Fusiones + Conectores + Splitters de Cabecera y NAP.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué es Potencia Rx (dBm)?']
        },
        {
            id: 'fibra-ramal-hilo',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué pongo en las columnas Ramal / Fibras e Hilo de la tabla de Cajas NAP?',
            preguntas: ['que significa ramal fibras e hilo en caja nap', 'como numero los hilos de fibra'],
            keywords: 'ramal fibras hilo 12h caja nap identificacion troncales',
            respuesta: 'Sirven para documentar el orden físico del tendido: en <b>Ramal / Fibras</b> indicas la ruta o cable troncal (ej. <i>Ramal Sur 12H</i>) y en <b>Hilo</b> el número o color de fibra óptica que ilumina esa Caja NAP (ej. <i>Hilo 1 - Azul</i>).',
            links: [{ label: 'Ver Tabla Cajas NAP', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Qué es el Resumen Global de Sectores?']
        },
        {
            id: 'fibra-estado-sector',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué indica la columna Estado Sector en el Resumen Global de Fibra?',
            preguntas: ['que significa estado sector en fibra', 'cuando falla el estado de un sector'],
            keywords: 'estado sector conforme fuera rango resumen global fibra',
            respuesta: 'Evalúa si <b>todas</b> las casas atendidas por ese sector cumplen con la ventana operativa del Micro-Nodo. Si al menos una casa queda por debajo o por encima del rango, el sector muestra alerta para que lo ajustes.',
            links: [{ label: 'Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Cómo corrijo una casa Fuera de Rango?']
        },
        {
            id: 'obra-proyecto-cliente-torre',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Qué datos debo llenar primero en Configuración de Obra TDT?',
            preguntas: ['como empiezo un informe de obra nuevo', 'campos de configuracion en informes obra'],
            keywords: 'nombre proyecto cliente constructora torre bloque piso inicial piso final configuracion',
            respuesta: 'Llena <b>Nombre del Proyecto</b>, <b>Cliente / Constructora</b>, <b>Torre / Bloque</b>, <b>Piso Inicial</b>, <b>Piso Final</b>, <b>Sufijos de Apartamentos</b> (ej. <code>01, 02, 03, 04</code>) y <b>Espacios Interiores</b> (ej. <code>Sala, Alcoba 1, Alcoba 2</code>). Esos datos arman todas las tablas de Dispersión e Interior.',
            links: [{ label: 'Guía Registro de Obra TDT', url: '/help/informes-obra' }],
            sugerencias: ['¿Cómo clono un piso a un rango de pisos?']
        },
        {
            id: 'obra-piso-negativo-sotano',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Puedo agregar ítems extras en la pestaña SETS & Vertical?',
            preguntas: ['como agrego otro derivador o fila en vertical', 'agregar equipo adicional en sets'],
            keywords: 'agregar fila item vertical sets informe obra derivador adicional',
            respuesta: 'Sí, la tabla de <b>Vertical</b> permite añadir o ajustar filas por piso para registrar derivadores, cajas de paso o tramos adicionales con su referencia, tipo de cable, metros, conectores, cargas y estado.',
            links: [{ label: 'Abrir Registro de Obra TDT', url: '/herramientas/informes-obra' }],
            sugerencias: ['¿Para qué sirve el estado No Aplica?']
        },
        {
            id: 'glosario-caja-paso-etiquetas',
            categoria: 'Glosario y Sitios',
            titulo: '¿Por qué es obligatorio marcar o etiquetar los cables en RITEL?',
            preguntas: ['para que sirven las etiquetas o marquillas en ritel', 'por que contar etiquetas en obra'],
            keywords: 'etiquetas marquillas identificacion ritel cableado vertical dispersion',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 33 (Numeral 2.4.2 c-d y 3.1.7)',
            respuesta: 'La norma RITEL (<b>pág. 33</b>) exige identificar cada cable coaxial o de fibra con marquillas de larga duración en salidas de derivadores, cajas de paso, PAU y cajas de toma de usuario. Llevar el conteo en <b>Etiquetas</b> asegura el cumplimiento en la entrega e interventoría.',
            links: [
                { label: '📄 Ver Pág. 33 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=33' },
                { label: 'Ver detalles en Obra TDT', url: '/help/informes-obra' }
            ],
            sugerencias: ['¿Qué es una Carga Terminal de 75Ω?']
        },
        {
            id: 'glosario-crc-resoluciones',
            categoria: 'Glosario y Sitios',
            titulo: '¿Qué son las Resoluciones CRC 5405, 5993, 6771 y 7930?',
            preguntas: ['que es crc 5405 5993 6771 7930', 'resoluciones ritel colombia'],
            keywords: 'crc 5405 5993 6771 7930 comision regulacion comunicaciones ritel colombia',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 1–3 y 38 | Res. CRC 6771 de 2022',
            respuesta: 'Son las resoluciones oficiales de la <b>Comisión de Regulación de Comunicaciones (CRC)</b> de Colombia que expiden y actualizan el reglamento técnico RITEL para redes internas de telecomunicaciones y TDT (<b>págs. 1–3</b>). Puedes abrir los PDFs directamente desde este proyecto o en <code>/sitios</code>.',
            links: [
                { label: '📄 PDF Res. 7930 de 2025', url: '/resolucion-crc-7930-de-2025.pdf#page=1' },
                { label: '📄 PDF Res. 6771 de 2022', url: '/resolucion-crc-6771-de-2022.pdf#page=1' },
                { label: 'Abrir Sitios de Interés', url: '/sitios' }
            ],
            sugerencias: ['¿Qué es la norma RITEL 2025?']
        },
        {
            id: 'soporte-tecnico-contacto',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Qué hago si encuentro un error técnico o necesito soporte?',
            preguntas: ['tengo un error en la app', 'a quien pido ayuda si algo falla', 'no carga mi proyecto del servidor'],
            keywords: 'error fallo soporte ayuda administrador no carga bug problema',
            respuesta: '1) Verifica tu conexión a internet y recarga la página (<code>Ctrl + F5</code>).<br>2) Si es un problema de permisos o credenciales, contacta al Administrador de SCITIC.<br>3) Si un cálculo arroja alerta roja, revisa la sección <b>Problemas Frecuentes</b> dentro de la guía de esa herramienta en <code>/help</code>.',
            links: [{ label: 'Volver al Centro de Ayuda', url: '/help' }],
            sugerencias: ['¿Cómo funciona Guardar en Servidor?', '¿Cómo uso el Centro de Ayuda?']
        },

        // =================================================================
        // 10. GUÍA COMPLETA NORMA RITEL 2025 (RES. CRC 7930 / 6771)
        // =================================================================
        {
            id: 'ritel-que-es-pau-caja',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué es un PAU / Caja de PAU y qué dimensiones exige?',
            preguntas: [
                'que es un pau',
                'que es pau',
                'que es una caja pau',
                'que es un pau y caja de pau',
                'medidas minimas de la caja de pau',
                'a que altura se instala la caja de pau'
            ],
            keywords: 'pau caja pau punto acceso usuario que es medidas dimensiones 300x300x60 300x500x60 altura 200 2300 mm tomacorriente 500 mm 100 m2',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 9, 25 y 26 (Numeral 2.2.9)',
            respuesta: 'El <b>PAU (Punto de Acceso al Usuario)</b> es la caja dentro de cada vivienda (o local/administración) donde entra la red del edificio y se reparte hacia las tomas internas.<br>• <b>Medidas mínimas:</b> <code>300 × 300 × 60 mm</code> (alto × ancho × profundo), o <code>300 × 500 × 60 mm</code> si lleva tomacorriente doble en su interior.<br>• <b>Altura:</b> entre <code>200 mm</code> y <code>2300 mm</code> del suelo.<br>• <b>Energía:</b> tomacorriente doble a máximo <code>500 mm</code> de distancia. En uso mixto sin divisiones: 1 caja PAU por cada <code>100 m²</code> o fracción.',
            links: [
                { label: '📄 Ver Pág. 25–26 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=25' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué es un Gabinete de Piso y qué medidas exige para 8 PAUs?', '¿Cuántos tubos llegan a cada PAU?']
        },
        {
            id: 'ritel-gabinete-piso-dimensiones',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué es un Gabinete de Piso y qué dimensiones exige (ej. 4 u 8 PAUs)?',
            preguntas: [
                'que es un gabinete de piso',
                'que dimensiones exige un piso de 8 paus en el gabinete',
                'medidas gabinete de piso para 4 paus o mas de 8 paus',
                'que lleva un gabinete de piso ritel'
            ],
            keywords: 'gabinete de piso dimensiones medidas 4 pau 5 a 8 pau 8 paus 500x700x200 550x1000x200 550x2000x200 pedestal 15A llave',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 23 y 24 (Tabla 4, Numeral 2.2.7)',
            respuesta: 'El <b>Gabinete de Piso</b> es el armario cerrado con llave en el pasillo de cada piso donde se conecta la red vertical con la de los apartamentos.<br><b>Medidas mínimas (Ancho × Alto × Profundo) según Tabla 4:</b><br>• <b>Hasta 4 PAUs:</b> <code>500 × 700 × 200 mm</code><br>• <b>De 5 a 8 PAUs (incluye 8 PAUs):</b> <code>550 × 1000 × 200 mm</code><br>• <b>Más de 8 PAUs:</b> varios gabinetes o uno único cuya área (Ancho × Alto) sea ≥ a la suma, con mín. <code>550 × 1000 × 200 mm</code>.<br>• <b>Edificios > 20 pisos:</b> mín. <code>550 × 2000 × 200 mm</code>.<br>Siempre lleva <b>tomacorriente doble mín. 15 A</b>. Si el muro no da 20 cm, se usa pedestal de 10 o 15 cm.',
            links: [
                { label: '📄 Ver Pág. 23 (Tabla 4) en PDF', url: '/resolucion-crc-7930-de-2025.pdf#page=23' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Se pueden meter amplificadores TDT en el gabinete de piso?', '¿Qué es un PAU y qué medidas tiene?']
        },
        {
            id: 'ritel-gabinete-complementario-tdt',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Se pueden instalar amplificadores TDT dentro del Gabinete de Piso?',
            preguntas: [
                'puedo poner un amplificador tdt en el gabinete de piso',
                'medidas gabinete complementario tdt'
            ],
            keywords: 'gabinete complementario amplificador igualador tdt 450x450x150 piso',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 24 y 32 (Numerales 2.2.7 y 2.4.1.3)',
            respuesta: '<b>No.</b> La norma RITEL (<b>págs. 24 y 32</b>) prohíbe ubicar amplificadores o igualadores TDT dentro del gabinete de piso. Debe instalarse un <b>gabinete complementario</b> lo más próximo posible con dimensiones mínimas de <code>450 × 450 × 150 mm</code> (ancho × alto × profundo).',
            links: [
                { label: '📄 Ver Pág. 32 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=32' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué dimensiones exige un gabinete de piso para 8 PAUs?']
        },
        {
            id: 'ritel-salones-seti-sets-setu',
            categoria: 'Norma RITEL 2025',
            titulo: 'Dimensiones y requisitos de los cuartos SETI, SETS y SETU en RITEL 2025',
            preguntas: [
                'que dimensiones debe tener el cuarto seti sets o setu',
                'medidas salon de equipos de telecomunicaciones ritel',
                'requisitos electricos puerta iluminacion seti sets'
            ],
            keywords: 'cuarto salon gabinete seti sets setu dimensiones 2000x1000x500 2000x1500x500 2000x2000x500 puerta 900 300 lux 2 metros',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 18–20 y 29 (Tablas 2 y 3, Numerales 2.2.5 y 2.3)',
            respuesta: '<b>SETI y SETS (Alto × Ancho × Profundo, Tabla 2, pág. 19):</b><br>• Hasta 60 PAUs: <code>2000 × 1000 × 500 mm</code><br>• 61 a 90 PAUs: <code>2000 × 1500 × 500 mm</code><br>• Más de 90 PAUs: <code>2000 × 2000 × 500 mm</code><br><b>SETU (Salón Único, Tabla 3, pág. 19):</b> ≤60 PAUs: <code>2000 × 1500 × 1000 mm</code> | 61–120: <code>2000 × 2000 × 1000 mm</code> | >120: <code>2000 × 2500 × 1000 mm</code>.<br><b>Requisitos (págs. 20 y 29):</b> puerta metálica mín. 900×2000 mm hacia afuera con persiana, escalerilla ≥10 cm, mín. 2 tomas 15 A (SETI) / +2 cabecera (SETS) / 4 (SETU), iluminación <b>300 lux</b> + emergencia y a mín. <b>2 m</b> de transformadores o ascensores.',
            links: [
                { label: '📄 Ver Pág. 19 (Tablas 2–3) en PDF', url: '/resolucion-crc-7930-de-2025.pdf#page=19' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué es la Cámara de Entrada y cuántos tubos lleva?', '¿Qué es un Gabinete de Piso?']
        },
        {
            id: 'ritel-camaras-y-canalizacion-externa',
            categoria: 'Norma RITEL 2025',
            titulo: 'Medidas de Cámara de Entrada, Enlace y Canalización Externa (tubos de 3")',
            preguntas: [
                'cuantos tubos de 3 pulgadas lleva la canalizacion externa',
                'medidas de la camara de entrada ritel',
                'dimensiones camara de enlace'
            ],
            keywords: 'camara entrada enlace canalizacion externa tubos 3 pulgadas 600x600x500 800x1200x1200 drenaje radio 500 mm',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 14, 16, 17 y 18 (Tabla 1, Numerales 2.2.1–2.2.4)',
            respuesta: '• <b>Cámara de Entrada (pág. 14):</b> mín. <code>600 × 600 × 500 mm</code> (peatonal) o <code>800 × 1200 × 1200 mm</code> (vehicular), drenaje 20×20 cm; prohibido equipos o reservas.<br>• <b>Cámara de Enlace (pág. 17):</b> <code>600 × 600 × 500 mm</code> (recta o 1 giro) u <code>800 × 600 × 500 mm</code> (doble giro).<br>• <b>Canalización Externa (Tabla 1, pág. 17, tubos Ø 3"):</b> ≤50 PAUs = <code>2 tubos</code> | 50–300 PAUs = <code>3 tubos</code> | >300 PAUs = <code>4 tubos</code>.<br>• <b>Enlace Superior (pág. 18):</b> mín. <code>2 ductos de 1½"</code> o canaleta <code>6000 mm²</code>.',
            links: [
                { label: '📄 Ver Pág. 17 (Tabla 1) en PDF', url: '/resolucion-crc-7930-de-2025.pdf#page=17' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Cuál es la fórmula para calcular tuberías en RITEL?']
        },
        {
            id: 'ritel-formulas-tubos-y-bandejas',
            categoria: 'Norma RITEL 2025',
            titulo: 'Fórmulas oficiales RITEL para calcular Tuberías, Bandejas y Capacidad de Cables',
            preguntas: [
                'cual es la formula de tuberias ritel',
                'como calcula ritel los cables de seti sets y dispersion',
                'formula de bandejas portacables ritel',
                'cuantos tubos van del gabinete de piso al pau'
            ],
            keywords: 'formula tuberias bandejas portacables capacidad cables seti sets dispersion interna usuario 0.15 0.5 curvas 60 85 mm',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 21–23, 25 y 26–27 (Numerales 2.2.6, 2.2.8 y 2.2.10)',
            respuesta: '<b>1. Capacidad en cables:</b><br>• <b>Subida SETI (pág. 21):</b> <code>(3×Ø6,75 mm) + (1×Ø3,7 + 1×Ø6,75 mm) × PAUs</code><br>• <b>Bajada SETS (pág. 22):</b> <code>(10×Ø6,75 mm) + (1×Ø3,7 mm) × PAUs</code><br>• <b>Dispersión (págs. 24–25):</b> <code>(2×Ø3,7 + 2×Ø6,75 mm) × PAUs</code> (mín. <code>2 tubos de ¾"</code> a cada PAU).<br>• <b>Interna usuario (pág. 26):</b> <code>(2×Ø6,6 mm) × N° Tomas</code>.<br><b>2. Fórmula Tubos (pág. 23, máx. 2", redondeo arriba):</b> <code>Área cables / [Área tubo × (1 - 0,15 × Curvas) × 0,5]</code> (curva >60°, máx. 2 de 90° entre cajas, radio mín. 85 mm).<br><b>3. Fórmula Bandejas (pág. 23):</b> <code>Área cuadrada cables × 2</code> (alto máx. 8 cm distribución, 5 cm interna).',
            links: [
                { label: '📄 Ver Pág. 23 (Fórmulas) en PDF', url: '/resolucion-crc-7930-de-2025.pdf#page=23' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' },
                { label: 'Abrir Calculadora de Tubos', url: '/herramientas/calculadora-tubos' }
            ],
            sugerencias: ['¿Qué es PAU Acumulado en la Calculadora?', '¿Qué medidas tienen las Cajas de Toma y de Paso?']
        },
        {
            id: 'ritel-cajas-toma-y-paso',
            categoria: 'Norma RITEL 2025',
            titulo: 'Medidas y cantidades de Cajas de Toma de Usuario y Cajas de Paso',
            preguntas: [
                'medidas cajas de toma de usuario y cajas de paso',
                'cuantas cajas de toma de usuario lleva un apartamento vis o no vis',
                'se pueden usar cajas de paso en lugar de curvas'
            ],
            keywords: 'cajas toma usuario caja de paso 101x101x47.6 97x97x41 100x100 mm vis 500 smmlv tramos rectos',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 27 y 28 (Numerales 2.2.11 y 2.2.12)',
            respuesta: '• <b>Caja de Paso (pág. 28):</b> mín. <code>100 × 100 mm</code>; <b>solo en tramos rectos</b> (prohibido usarlas para reemplazar curvas).<br>• <b>Caja de Toma de Usuario (pág. 27):</b> metálica <code>101 × 101 × 47,6 mm</code>; no metálica <code>97 × 97 × 41 mm</code>; toma eléctrica a máx. <code>500 mm</code>.<br>• <b>Cantidad por vivienda (pág. 28):</b><br>– <b>VIS:</b> 3 cajas en 1 de cada 4 espacios (o fracción) y 1 en cada espacio restante (sin cocina).<br>– <b>>VIS hasta 500 SMMLV:</b> 3 cajas en 1 de cada 4 espacios (sin cocina) y 1 en los demás (incl. cocina); monoambiente mín. 3.<br>– <b>>500 SMMLV y zonas comunes:</b> 3 cajas por cada espacio habitacional.',
            links: [
                { label: '📄 Ver Pág. 27–28 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=27' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Cuántas tomas de TV TDT exige RITEL por apartamento?']
        },
        {
            id: 'ritel-red-tdt-parametros',
            categoria: 'Norma RITEL 2025',
            titulo: 'Requisitos de la Red TDT en RITEL 2025 (señal, canales, tomas y garantía)',
            preguntas: [
                'que exige ritel para la red de tdt',
                'cuantas tomas tdt lleva un apartamento',
                'cuantas tomas de tv tdt debe tener un apartamento',
                'que es ber mer y canales 14 a 51 en tdt',
                'se puede pasar citofonia por la tuberia ritel'
            ],
            keywords: 'tdt ritel 47 70 dbuv mer 21 db ber 10-7 canales 14 51 52 69 tomas tv vis 500 smmlv garantia 6 meses citofonia',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 12, 30, 32 y 33 (Numerales 2.1.9, 2.1.13 y 2.4)',
            respuesta: '• <b>Señal en toma (pág. 32, conector F 75 Ω):</b> <code>47 a 70 dBµV</code> (470–698 MHz, canales <b>14 al 51</b>, excluyendo 52–69 en pág. 30), <code>MER ≥ 21 dB</code> (LKM ≥ 3 dB con cabecera ≥ 26 dB) y <code>BER ≤ 10⁻⁷</code> (LDPC).<br>• <b>Tomas TDT por vivienda (pág. 32):</b> VIS = 1 cada 4 espacios | >VIS–500 SMMLV = 1 cada 3 (sin cocina) | >500 SMMLV = 1 cada 2 | +1 en salón comunal.<br>• <b>Reglas clave:</b> 1 solo cable TDT por PAU (pág. 31), garantía de <b>6 meses</b> del constructor (pág. 12) y <b>prohibido usar la infraestructura RITEL para citofonía</b> (pág. 12).',
            links: [
                { label: '📄 Ver Pág. 32 (TDT) en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=32' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' },
                { label: 'Abrir Calculadora TDT Coaxial', url: '/herramientas/loss-gen-app' }
            ],
            sugerencias: ['¿Qué documentos exige la Certificación ONAC del RITEL?']
        },
        {
            id: 'ritel-certificacion-y-vigencia',
            categoria: 'Norma RITEL 2025',
            titulo: 'Certificación RITEL ante ONAC, firmas exigidas y vigencia de Res. 7930 de 2025',
            preguntas: [
                'que documentos pide la certificacion ritel onac',
                'quien puede firmar los diseños ritel',
                'cuando entra en vigencia ritel 2025 resolucion 7930'
            ],
            keywords: 'certificacion plena onac formato 1 2 3 4 site survey matricula profesional ingeniero vigencia 1 julio 2026',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 36–38 | Res. CRC 6771 de 2022 • Págs. 22–26',
            respuesta: '• <b>Certificación Plena (pág. 36):</b> Formato 1 (Declaración Constructor) + Formato 2 (Infraestructura Soporte, OEC ONAC) + Formato 3 (Red TDT, OEC ONAC) + Formato 4 (Productos) + Informe de <b>Site Survey</b> (plano + mediciones TDT, pág. 37).<br>• <b>Firmas (pág. 37):</b> Infraestructura soporte por Ing. Electrónico, de Telecomunicaciones o Eléctrico/Electricista; Red TDT por Ing. Electrónico o de Telecomunicaciones.<br>• <b>Vigencia Res. 7930/2025 (pág. 38):</b> rige desde el <b>1 de julio de 2026</b>.',
            links: [
                { label: '📄 Ver Págs. 36–38 en PDF 7930/2025', url: '/resolucion-crc-7930-de-2025.pdf#page=36' },
                { label: '📄 Ver Formatos 1–4 en PDF 6771/2022', url: '/resolucion-crc-6771-de-2022.pdf#page=22' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué dimensiones exige el Gabinete de Piso?', '¿Cuáles son las fórmulas de tuberías RITEL?']
        },
        {
            id: 'ritel-ubicacion-seti-y-pisos',
            categoria: 'Norma RITEL 2025',
            titulo: '¿En qué piso debe ubicarse el cuarto SETI o SETU?',
            preguntas: [
                'donde va el cuarto seti en un edificio',
                'en que piso se ubica el seti o setu',
                'puedo poner el seti en el sotano'
            ],
            keywords: 'ubicacion seti setu piso nivel descarga sotano primer piso viviendas',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 19 (Numeral 2.2.5)',
            respuesta: 'Según la norma (<b>pág. 19</b>), en edificios de viviendas el <b>SETI o SETU</b> debe ubicarse en una de estas 3 opciones:<br>1) El piso donde empiezan las viviendas.<br>2) El nivel de descarga (acceso principal).<br>3) El piso inmediatamente contiguo (arriba o abajo, por ejemplo Sótano 1) a cualquiera de las dos opciones anteriores.',
            links: [
                { label: '📄 Ver Pág. 19 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=19' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué dimensiones tienen SETI, SETS y SETU?', '¿Qué es Tramo Extra SETI en la calculadora?']
        },
        {
            id: 'ritel-edificios-altos-y-compartir-gabinete',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué exige RITEL en edificios de más de 20 pisos o con menos de 4 aptos por piso?',
            preguntas: [
                'gabinete de piso en edificios de mas de 20 pisos',
                'pueden varios pisos compartir un mismo gabinete de piso',
                'cuantas viviendas puede atender un gabinete'
            ],
            keywords: '20 pisos 550x2000x200 compartir gabinete menos 4 viviendas adyacentes',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 24 (Numeral 2.2.7)',
            respuesta: '• <b>Más de 20 pisos:</b> debe instalarse al menos un gabinete de mínimo <code>550 × 2000 × 200 mm</code> garantizando que la distancia al SETI y SETS no supere 20 pisos.<br>• <b>Compartir gabinete:</b> en edificios con menos de 4 viviendas por nivel, un mismo gabinete puede atender hasta <code>4 viviendas</code> ubicadas en pisos adyacentes.',
            links: [
                { label: '📄 Ver Pág. 24 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=24' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué dimensiones exige un gabinete de piso para 8 PAUs?']
        },
        {
            id: 'ritel-anden-angosto-camara',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué pasa si el andén mide menos de 60 cm y no cabe la Cámara de Entrada?',
            preguntas: [
                'el anden es menor a 600 mm para la camara de entrada',
                'camara de entrada en anden angosto'
            ],
            keywords: 'anden angosto menor 600 mm camara entrada ancho del anden',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 14 y 17 (Numerales 2.2.1 y 2.2.3)',
            respuesta: 'Cuando el ancho del andén o paso peatonal sea menor a <code>600 mm</code>, la norma autoriza que la cámara de entrada o de enlace se construya exactamente del <b>ancho disponible del andén</b> (<b>págs. 14 y 17</b>).',
            links: [
                { label: '📄 Ver Pág. 14 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=14' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Cuáles son las medidas normales de la Cámara de Entrada?']
        },
        {
            id: 'ritel-sujecion-cables-y-guias',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Cada cuánto se sujetan los cables verticales y qué pasa con las guías de halado?',
            preguntas: [
                'cada cuanto se amarran o sujetan los cables verticales',
                'es obligatorio dejar guia o sonda en los tubos',
                'quien repone el cordon de halado'
            ],
            keywords: 'sujecion cables 3 metros 6 metros guia halado sonda cordon constructor operador',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 12, 21, 24, 26 y 35',
            respuesta: '• <b>Sujeción vertical:</b> en canalización de distribución y dispersión se debe permitir sujetar cables mínimo cada <code>3 metros</code> (<b>págs. 21 y 24</b>); en red interna de usuario cada <code>6 metros</code> (<b>pág. 26</b>).<br>• <b>Guía de halado:</b> el constructor debe dejar una guía resistente libre de obstrucciones (<b>pág. 12</b>), y el operador que la use debe reponerla e identificarla (<b>pág. 35</b>).',
            links: [
                { label: '📄 Ver Pág. 21 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=21' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Cuántos proveedores caben según RITEL?']
        },
        {
            id: 'ritel-proveedores-y-responsabilidades',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Cuántos operadores caben en el edificio y quién instala Internet vs. TDT?',
            preguntas: [
                'cuantos operadores o proveedores caben en ritel',
                'quien instala la fibra optica y quien instala la tdt',
                'que instala el constructor y que el operador'
            ],
            keywords: '6 proveedores 3 proveedores concurrentes constructor operador prst tdt internet',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 9–10 y 34 (Numeral 3.2.3)',
            respuesta: '• <b>Capacidad garantizada (pág. 34):</b> la infraestructura soporta hasta <b>6 proveedores concurrentes</b> en toda la copropiedad y <b>3 proveedores concurrentes</b> por cada vivienda.<br>• <b>Responsabilidad (págs. 9–10):</b> el <b>constructor</b> diseña, construye y deja funcionando toda la obra civil + toda la red de <b>TDT</b>; cada <b>operador (PRST)</b> instala sus propios cables/equipos de Internet y TV paga.',
            links: [
                { label: '📄 Ver Pág. 34 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=34' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué pasa si un edificio no tiene certificación RITEL?']
        },
        {
            id: 'ritel-sin-certificado-y-parcial',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué pasa si un edificio no tiene Certificado RITEL o falta terminar zonas comunes?',
            preguntas: [
                'que pasa si no tengo certificado ritel',
                'pueden instalar internet sin certificacion ritel',
                'que es la certificacion parcial de unidad habitacional'
            ],
            keywords: 'sin certificado ritel sic reporte sancion certificacion parcial 2 años zonas comunes',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 37 (Numeral 6.4)',
            respuesta: '• <b>Sin certificado (pág. 37):</b> ningún operador puede instalar servicios de telecomunicaciones y debe reportar el inmueble a la <b>Superintendencia de Industria y Comercio (SIC)</b>.<br>• <b>Certificación parcial:</b> si los apartamentos están terminados pero faltan zonas comunes, el OEC puede emitir certificación parcial por vivienda para que el operador instale, dando máximo <code>2 años</code> al constructor para completar la certificación plena.',
            links: [
                { label: '📄 Ver Pág. 37 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=37' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué documentos pide la certificación RITEL ONAC?']
        },
        {
            id: 'ritel-fuera-cobertura-tdt',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué pasa si el proyecto está en una zona sin cobertura de TDT?',
            preguntas: [
                'no hay senal tdt en mi municipio',
                'que hago si estoy fuera de cobertura tdt',
                'exencion tdt mintic'
            ],
            keywords: 'fuera cobertura tdt mintic exento exime certificado consulta',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 12 y 32 (Numerales 2.1.14 y 2.4.1.4)',
            respuesta: 'El constructor debe consultar formalmente al <b>MinTIC</b> sobre la cobertura TDT del municipio (<b>pág. 12</b>). Si el MinTIC certifica por escrito que la zona está fuera de cobertura, el constructor queda <b>eximido</b> de suministrar e instalar la red consumible de TDT (<b>pág. 32</b>).',
            links: [
                { label: '📄 Ver Pág. 32 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=32' },
                { label: 'Consultar Mapa TDT en Sitios', url: '/sitios' }
            ],
            sugerencias: ['¿Qué exige RITEL para la red de TDT?']
        },
        {
            id: 'ritel-tablero-electrico-y-tierra',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué requisitos eléctricos, tablero y puesta a tierra exige RITEL?',
            preguntas: [
                'requisitos electricos de ritel',
                'como debe ser el tablero electrico de telecomunicaciones',
                'donde va conectado el tablero de telecomunicaciones'
            ],
            keywords: 'tablero electrico retie 120 vac 10 ka diferencial 30 ma 30% ampliacion puesta a tierra mastil',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 28, 29 y 31 (Numerales 2.3 y 2.4.1.1)',
            respuesta: '• <b>Alimentación independiente (pág. 28):</b> desde tablero de servicios generales/zonas comunes (medidor común), sin compartir cargas.<br>• <b>Tablero (pág. 29):</b> con <code>30%</code> de espacio para ampliación, interruptor general <code>120 Vac / 60 Hz / ≥10 kA</code>, diferencial <code>30 mA</code> selectivo y barraje de tierra.<br>• <b>Mástiles de antena (pág. 31):</b> aterrizados al sistema de puesta a tierra por el camino más corto (RETIE).',
            links: [
                { label: '📄 Ver Pág. 29 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=29' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Cuántos tomacorrientes llevan SETI, SETS y SETU?']
        },
        {
            id: 'ritel-espacio-habitacional-definicion',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué cuenta como "Espacio Habitacional" para calcular tomas en un apartamento?',
            preguntas: [
                'que es un espacio habitacional en ritel',
                'la cocina o el baño cuentan como espacio habitacional',
                'sala comedor y cocina abierta cuentan como uno o dos espacios'
            ],
            keywords: 'espacio habitacional integrado cocina baño balcon muro bajo 1.10 metros',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 8 (Numeral 1.4 Definiciones)',
            respuesta: 'Son <b>espacios habitacionales</b> las alcobas, estudio, cocina y sala-comedor; se <b>excluyen baños y balcones</b> (<b>pág. 8</b>). Si una cocina y sala-comedor solo están separadas por un muro bajo de máximo <code>1,10 m</code> de alto sin limitar visibilidad, cuentan como un <b>espacio habitacional integrado</b>.',
            links: [
                { label: '📄 Ver Pág. 8 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=8' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Cuántas tomas TDT lleva un apartamento?']
        },
        {
            id: 'ritel-radios-curvatura-resumen',
            categoria: 'Norma RITEL 2025',
            titulo: 'Resumen rápido de Radios de Curvatura mínimos en tubos y bandejas RITEL',
            preguntas: [
                'cual es el radio minimo de curvatura de tubos en ritel',
                'radio de curvatura en bandejas portacables y canalizacion externa'
            ],
            keywords: 'radio curvatura minimo 500 mm 85 mm tubos bandejas externa distribucion dispersion',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 17, 18, 23, 25 y 27',
            respuesta: '• <b>Canalización externa (tubos ≥3", pág. 17):</b> radio interior mínimo <code>500 mm</code>.<br>• <b>Enlace superior, distribución, dispersión, interna y bandejas (págs. 18, 23, 25, 27):</b> radio interior mínimo <code>85 mm</code> sin deformación en la parte cóncava.',
            links: [
                { label: '📄 Ver Pág. 23 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=23' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Por qué penalizan las curvas mayores a 60°?']
        },
        {
            id: 'ritel-buitron-acceso-y-materiales',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Cómo debe construirse el buitrón vertical de telecomunicaciones?',
            preguntas: [
                'como debe ser el buitron en ritel',
                'materiales del buitron y puertas de inspeccion por piso'
            ],
            keywords: 'buitron mamposteria bloque superboard yeso nsr10 fuego acceso inspeccion piso',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 22 (Numeral 2.2.6.1, Gráfica 11)',
            respuesta: 'El buitrón debe proteger las tuberías contra impactos y fuego (bloque, ladrillo o panel liviano como superboard/yeso con refuerzo NSR-10 cuando aplique) y debe garantizar <b>acceso para inspección y reparación en cada nivel del edificio</b> (<b>pág. 22</b>).',
            links: [
                { label: '📄 Ver Pág. 22 (Gráfica 11) en PDF', url: '/resolucion-crc-7930-de-2025.pdf#page=22' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué es un Gabinete de Piso?']
        },
        {
            id: 'tdt-impedancia-75-ohm',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Por qué todo en TDT (cable, conectores, cargas) debe ser de 75 ohmios (75 Ω)?',
            preguntas: [
                'que significa 75 ohmios en tdt',
                'por que las tomas y cargas son de 75 ohm'
            ],
            keywords: '75 ohmios ohm impedancia conector f carga terminal rebote señal',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 32 (Numeral 2.4.1.4)',
            respuesta: 'Los televisores y antenas TDT trabajan a <b>75 Ω (ohmios)</b>. Usar cables, conectores tipo F (IEC 61169-24, <b>pág. 32</b>) y cargas terminales de 75 Ω evita que la señal rebote por desadaptación y cause pixelación o pérdida de canales.',
            links: [
                { label: '📄 Ver Pág. 32 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=32' },
                { label: 'Ver Glosario Completo', url: '/help/glosario' }
            ],
            sugerencias: ['¿Para qué sirve la Carga Terminal de 75Ω?']
        },
        {
            id: 'tdt-central-vs-amplificador',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué diferencia hay entre una Central Selectiva Programable y un Amplificador de Línea?',
            preguntas: [
                'diferencia central programable y amplificador de linea',
                'para que sirve la central selectiva en sets'
            ],
            keywords: 'central selectiva programable amplificador linea sets cabecera canales 14 51',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 30 (Numeral 2.4)',
            respuesta: '• <b>Central Selectiva Programable (SETS):</b> filtra, ecualiza y amplifica únicamente los canales TDT deseados (14–51, excluyendo 52–69, <b>pág. 30</b>) entregando una señal limpia (ej. 110–115 dBµV) a toda la red.<br>• <b>Amplificador de Línea:</b> refuerza la señal a mitad de camino en torres muy altas cuando cae demasiado en los pisos bajos.',
            links: [
                { label: '📄 Ver Pág. 30 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=30' },
                { label: 'Ver detalles en TDT Coaxial', url: '/help/loss-gen-app' }
            ],
            sugerencias: ['¿Cuál es el rango válido de señal TDT?']
        },
        {
            id: 'fibra-pigtail-patchcord-acoplador',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Qué son Pigtail, Patchcord y Acoplador (SC/APC) en fibra óptica?',
            preguntas: [
                'que es un pigtail patchcord y acoplador en fibra',
                'que conector se usa en fibra optica tdt sc apc'
            ],
            keywords: 'pigtail patchcord acoplador sc apc verde odf nap fibra optica',
            respuesta: '• <b>Pigtail:</b> tramo corto de fibra con conector en un solo extremo; el otro extremo se fusiona al cable troncal dentro del ODF o Caja NAP.<br>• <b>Patchcord:</b> cable con conector en ambos extremos para puentear equipos.<br>• <b>Acoplador SC/APC (verde):</b> pieza que une dos conectores con corte angular de 8° para evitar reflejos de señal de TV.',
            links: [
                { label: 'Ver Guía Fibra Óptica', url: '/help/loss-fiber-app' },
                { label: 'Ver Glosario Completo', url: '/help/glosario' }
            ],
            sugerencias: ['¿Cuánto pierde una fusión vs un conector mecánico?']
        },
        {
            id: 'fibra-monomodo-vs-multimodo',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Por qué las redes TDT y FTTH usan fibra Monomodo (G.652 / G.657)?',
            preguntas: [
                'diferencia fibra monomodo y multimodo',
                'que tipo de fibra es g657'
            ],
            keywords: 'fibra monomodo multimodo g652 g657 1550 nm urbanizaciones',
            respuesta: 'En redes externas y urbanizaciones se usa fibra <b>Monomodo</b> porque permite recorrer cientos o miles de metros casi sin pérdida en <code>1550 nm</code>. El estándar <code>G.657</code> (usado en cables Drop) es además resistente a dobleces cerrados al entrar a las casas.',
            links: [{ label: 'Ver Guía Fibra Óptica', url: '/help/loss-fiber-app' }],
            sugerencias: ['¿Por qué se usa 1550 nm en fibra TDT?']
        },
        {
            id: 'ritel-calculo-rapido-tubo-2pulg',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Por qué RITEL limita el diámetro a máximo 2" en distribución y dispersión?',
            preguntas: [
                'puedo usar tubo de 3 pulgadas dentro del buitron',
                'diametro maximo de tuberias de distribucion y dispersion'
            ],
            keywords: 'diametro maximo 2 pulgadas distribucion dispersion pared lisa 3 pulgadas externa',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 16, 22 y 25 (Numerales 2.2.2, 2.2.6.2 y 2.2.8.1)',
            respuesta: 'Los tubos de <code>3"</code> o más se usan en la <b>canalización externa y de enlace inferior</b> (<b>pág. 16</b>). En cambio, en <b>distribución vertical y dispersión</b> (<b>págs. 22 y 25</b>), la norma fija un máximo de <code>2 pulgadas</code> de diámetro nominal y pared interior lisa.',
            links: [
                { label: '📄 Ver Pág. 22 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=22' },
                { label: 'Abrir Calculadora de Tubos', url: '/herramientas/calculadora-tubos' }
            ],
            sugerencias: ['¿Cuál es la fórmula para calcular tuberías en RITEL?']
        },

        // =================================================================
        // 11. GUÍAS PASO A PASO Y PREGUNTAS PRÁCTICAS AMPLIADAS (+32 entradas)
        // =================================================================
        {
            id: 'app-como-usar-general',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Cómo usar la plataforma SCITIC desde cero?',
            preguntas: [
                'como usar la app',
                'como uso la aplicacion scitic',
                'empezar a usar el sistema',
                'que hace esta plataforma'
            ],
            keywords: 'como usar app aplicacion plataforma sistema scitic modulos inicio guia general',
            respuesta: '1) Inicia sesión con tu usuario y clave en <code>/</code>.<br>2) En el <b>Selector de Módulos</b> elige:<br>• <b>Horas:</b> registrar tu jornada diaria o novedades.<br>• <b>Gastos:</b> reportar viáticos y liquidar pagos.<br>• <b>Herramientas:</b> calculadoras RITEL (Tubos, TDT Coaxial, Fibra Óptica) y Registro de Obra TDT.<br>• <b>Sitios de Interés:</b> normas PDF oficiales y catálogos.<br>• <b>Centro de Ayuda:</b> manuales completos paso a paso.',
            links: [
                { label: 'Ver Guía Primeros Pasos', url: '/help/primeros-pasos' },
                { label: 'Ir al Selector de Módulos', url: '/' }
            ],
            sugerencias: ['¿Qué herramientas de ingeniería tiene SCITIC?', '¿Cómo registrar horas paso a paso?']
        },
        {
            id: 'app-herramientas-resumen',
            categoria: 'Primeros Pasos y Roles',
            titulo: '¿Qué herramientas de ingeniería tiene SCITIC y para qué sirve cada una?',
            preguntas: [
                'que herramientas tiene scitic',
                'cuales calculadoras hay disponibles',
                'para que sirve cada herramienta'
            ],
            keywords: 'herramientas calculadoras tubos ritel tdt coaxial fibra optica informes obra',
            respuesta: 'En <code>/herramientas</code> tienes 4 herramientas especializadas:<br>1) <b>Calculadora de Tubos RITEL:</b> calcula tubos y bandejas para torres (estándar/atípica) y parcelaciones.<br>2) <b>Pérdidas TDT Coaxial:</b> verifica niveles <code>47–70 dBµV</code> en edificios.<br>3) <b>Pérdidas Fibra Óptica:</b> calcula potencia <code>dBm</code> en urbanizaciones con Cajas NAP.<br>4) <b>Registro de Obra TDT:</b> bitácora real instalada en obra con clonación de pisos.',
            links: [
                { label: 'Abrir Herramientas', url: '/herramientas' },
                { label: 'Ver Centro de Ayuda', url: '/help' }
            ],
            sugerencias: ['¿Cómo calcular pérdidas de Fibra Óptica paso a paso?', '¿Cómo calcular tubos RITEL paso a paso?']
        },
        {
            id: 'fibra-como-calcular',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Cómo calcular pérdidas de Fibra Óptica paso a paso?',
            preguntas: [
                'como calculo perdidas de fibra',
                'como calcular perdidas en fibra optica',
                'como usar la calculadora de fibra optica',
                'como hago un diseno de fibra optica para casas'
            ],
            keywords: 'como calcular perdidas fibra optica calculadora urbanizaciones pasos tx nap drop dbm',
            respuesta: 'Para calcular pérdidas de fibra óptica en <code>/herramientas/loss-fiber-app</code>:<br>1) Crea un proyecto nuevo y verifica el rango del Micro-Nodo (<code>-15 a +4 dBm</code>) y <code>1550 nm</code>.<br>2) En el <b>Sector / Transmisor</b> pon la <b>Potencia Tx (dBm)</b> y el <b>Splitter de Cabecera</b> (ej. <code>1x4</code>).<br>3) En la tabla <b>Cajas NAP</b> agrega cada caja con su distancia troncal (m), <b>Splitter NAP</b> (ej. <code>1x8</code>), secuencia de casas (ej. <code>1-8</code>) y distancias <b>Drop Mín/Máx</b>.<br>4) Pulsa <b>Calcular Todo</b> y verifica que todas las casas queden en verde (<b>CONFORME</b>).',
            links: [
                { label: 'Abrir Calculadora Fibra Óptica', url: '/herramientas/loss-fiber-app' },
                { label: 'Ver guía completa de Fibra', url: '/help/loss-fiber-app' }
            ],
            sugerencias: ['¿Cuánto pierde cada splitter (1x4, 1x8, 1x16)?', '¿Qué hacer si una casa sale Fuera de Rango?']
        },
        {
            id: 'fibra-perdida-splitters-valores',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Cuántos dB pierde cada Splitter óptico (1x2, 1x4, 1x8, 1x16)?',
            preguntas: [
                'cuanto pierde un splitter 1x4 1x8 1x16 en fibra',
                'atenuacion de splitters opticos plc'
            ],
            keywords: 'splitter plc 1x2 1x4 1x8 1x16 perdida db atenuacion fibra optica',
            respuesta: 'Valores típicos de inserción óptica en splitters PLC:<br>• <b>1x2:</b> ~<code>3.5 a 3.8 dB</code><br>• <b>1x4:</b> ~<code>7.0 a 7.4 dB</code><br>• <b>1x8:</b> ~<code>10.5 a 10.8 dB</code><br>• <b>1x16:</b> ~<code>13.8 a 14.2 dB</code><br>Por ejemplo, un splitter 1x4 en cabecera + un 1x8 en NAP suman ≈ <code>17.8 dB</code> antes de contar cable, fusiones y conectores.',
            links: [
                { label: 'Abrir Calculadora Fibra Óptica', url: '/herramientas/loss-fiber-app' },
                { label: 'Ver detalles en Guía Fibra', url: '/help/loss-fiber-app' }
            ],
            sugerencias: ['¿Qué es Potencia Rx (dBm)?', '¿Qué es Desbalance en Fibra?']
        },
        {
            id: 'fibra-exportar-y-duplicar',
            categoria: 'Pérdidas Fibra Óptica',
            titulo: '¿Cómo duplicar un sector y exportar el cálculo de Fibra a Excel o PDF?',
            preguntas: [
                'como duplico un sector en fibra optica',
                'como exporto perdidas de fibra a excel o pdf'
            ],
            keywords: 'duplicar sector clonar exportar excel pdf fibra optica',
            respuesta: 'En la barra de sectores puedes pulsar el botón de <b>Duplicar Sector</b> para copiar toda la configuración de NAPs a una manzana o transmisor nuevo. Cuando termines de calcular, usa los botones superiores <b>Excel</b> o <b>PDF</b> para descargar el informe completo casa por casa y el resumen global.',
            links: [{ label: 'Abrir Calculadora Fibra Óptica', url: '/herramientas/loss-fiber-app' }],
            sugerencias: ['¿Cómo calcular pérdidas de Fibra Óptica paso a paso?']
        },
        {
            id: 'tdt-como-calcular',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Cómo calcular pérdidas TDT Coaxial paso a paso?',
            preguntas: [
                'como calculo perdidas tdt',
                'como calcular perdidas coaxial',
                'como usar la calculadora de perdidas tdt'
            ],
            keywords: 'como calcular perdidas tdt coaxial calculadora pasos cabecera rg11 rg6 derivadores',
            respuesta: 'Para calcular pérdidas TDT en <code>/herramientas/loss-gen-app</code>:<br>1) Define el <b>Nivel de Salida (dBµV)</b> de cabecera (ej. <code>112 dBµV</code>), cable troncal (<code>RG-11</code>) y distribución (<code>RG-6</code>).<br>2) Indica N° Pisos, Aptos/Piso, Tomas/Apto y Pisos por Cadena.<br>3) En <b>Config. Pisos</b> asigna derivadores más altos arriba (ej. <code>24 dB</code>) y más bajos abajo (ej. <code>12 dB</code>).<br>4) Pulsa <b>Generar Tabla</b> y confirma que todas las tomas queden en verde entre <code>47 y 70 dBµV</code>.',
            links: [
                { label: 'Abrir Calculadora TDT Coaxial', url: '/herramientas/loss-gen-app' },
                { label: 'Ver guía completa TDT', url: '/help/loss-gen-app' }
            ],
            sugerencias: ['¿Qué derivadores usar por piso?', 'Pisos altos superan 70 dBµV, ¿qué hago?']
        },
        {
            id: 'tdt-guia-derivadores-pisos',
            categoria: 'Pérdidas TDT Coaxial',
            titulo: '¿Qué valores de Derivador (dB) se recomiendan de arriba hacia abajo?',
            preguntas: [
                'que derivadores pongo por piso',
                'como escoger derivador 24 20 16 12 db',
                'derivador terminal vs de paso'
            ],
            keywords: 'derivadores 24 20 16 12 10 db escalonamiento pisos terminal paso',
            respuesta: 'La regla práctica para equilibrar una bajante descendente es usar <b>mayor atenuación arriba</b> (donde la señal llega muy fuerte) e ir bajando:<br>• <b>Pisos altos (cerca a SETS):</b> <code>24 dB</code> o <code>20 dB</code>.<br>• <b>Pisos intermedios:</b> <code>16 dB</code>.<br>• <b>Pisos bajos:</b> <code>12 dB</code> o <code>10 dB</code>.<br>En el último piso de la cadena pon <code>Paso = 0 dB</code> (terminal con carga 75Ω si aplica).',
            links: [
                { label: 'Abrir Calculadora TDT Coaxial', url: '/herramientas/loss-gen-app' },
                { label: 'Ver detalles en Guía TDT', url: '/help/loss-gen-app' }
            ],
            sugerencias: ['Pisos bajos caen debajo de 47 dBµV, ¿qué hago?']
        },
        {
            id: 'tubos-como-calcular',
            categoria: 'Calculadora de Tubos RITEL',
            titulo: '¿Cómo calcular tubos y bandejas RITEL paso a paso?',
            preguntas: [
                'como calculo tubos ritel',
                'como calcular cantidad de tubos',
                'como usar la calculadora de tubos'
            ],
            keywords: 'como calcular tubos bandejas ritel calculadora pasos estandar atipica parcelaciones',
            respuesta: 'En <code>/herramientas/calculadora-tubos</code>:<br>1) Elige <b>Edificios / Torres</b> (Estándar o Atípica) o <b>Parcelaciones (SETU)</b>.<br>2) Ingresa los pisos (en Atípica de arriba hacia abajo: <code>15-10, 8, 5-1, S1</code>), el piso del SETI y los Aptos/Piso.<br>3) Pulsa <b>Generar Infraestructura</b>.<br>4) Ajusta Material (<code>SCH40/PVC/EMT</code>), Diámetro o Curvas >60°, o cambia a <b>Vista Bandeja</b>. La columna <b>Físicos</b> te da el total real de tubos a instalar.',
            links: [
                { label: 'Abrir Calculadora de Tubos', url: '/herramientas/calculadora-tubos' },
                { label: 'Ver guía completa de Tubos', url: '/help/calculadora-tubos' }
            ],
            sugerencias: ['¿Cómo escribir la secuencia en Torre Atípica?', '¿Qué es PAU Acumulado (SETI/SETS)?']
        },
        {
            id: 'obra-como-empezar',
            categoria: 'Registro de Obra TDT',
            titulo: '¿Cómo empezar y llevar el control de avance en Registro de Obra TDT?',
            preguntas: [
                'como llevo el avance de obra tdt',
                'como empiezo un registro de instalacion tdt',
                'como ver porcentaje de avance de obra'
            ],
            keywords: 'como empezar registro obra tdt avance porcentaje configuracion sets dispersion interior informe',
            respuesta: 'En <code>/herramientas/informes-obra</code>:<br>1) Llena <b>Configuración</b> (proyecto, torre, pisos, sufijos <code>01, 02...</code> y espacios).<br>2) Registra cabecera y bajante en <b>SETS & Vertical</b>.<br>3) Llena un piso tipo en <b>Dispersión</b> y <b>Red Interior</b> y usa <b>Clonar a Rango de Pisos</b> (desmarcando <i>Estado</i> si aún no están instalados).<br>4) Conforme instalas en obra cambia a <i>Instalado</i> (o <i>No Aplica</i> si no existe) y revisa los totales en <b>Informe</b>.',
            links: [
                { label: 'Abrir Registro de Obra TDT', url: '/herramientas/informes-obra' },
                { label: 'Ver guía completa Obra TDT', url: '/help/informes-obra' }
            ],
            sugerencias: ['¿Cómo clonar un piso sin cambiar el Estado?', '¿Para qué sirve el estado "No Aplica"?']
        },
        {
            id: 'horas-resumen-y-extras',
            categoria: 'Módulo de Horas',
            titulo: '¿Cómo ver el resumen mensual de horas por trabajador o proyecto?',
            preguntas: [
                'como veo cuantas horas llevo este mes',
                'total de horas por trabajador o proyecto',
                'como filtro las horas de un mes'
            ],
            keywords: 'resumen mensual total horas trabajador proyecto filtros graficos',
            respuesta: 'En <code>/horas</code>, usa los filtros superiores para seleccionar el <b>Mes</b> y el <b>Trabajador</b> (o <b>Proyecto</b>). Automáticamente las tarjetas resumen superiores y los gráficos muestran el total de horas acumuladas de ese filtro, y puedes descargarlo con <b>Exportar Excel</b>.',
            links: [
                { label: 'Abrir Módulo de Horas', url: '/horas' },
                { label: 'Ver guía Módulo de Horas', url: '/help/horas' }
            ],
            sugerencias: ['¿Cómo ingreso horas con minutos (1:30)?']
        },
        {
            id: 'ritel-site-survey-que-es',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué es el Informe de Site Survey y qué debe incluir en RITEL 2025?',
            preguntas: [
                'que es el site survey en ritel',
                'que lleva el informe de site survey'
            ],
            keywords: 'site survey plano ubicacion geografica mediciones tdt azimut antena onac',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 36 y 37 (Numeral 6.4 e)',
            respuesta: 'El <b>Informe de Site Survey</b> es requisito obligatorio para la certificación ONAC (<b>págs. 36–37</b>) y debe contener como mínimo:<br>1) <b>Plano de ubicación geográfica</b> del predio mostrando por dónde ingresan energía y telecomunicaciones.<br>2) <b>Mediciones reales de señal TDT en sitio</b> indicando nivel, <b>azimut</b> de origen y especificaciones de la antena/equipo usado.',
            links: [
                { label: '📄 Ver Pág. 37 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=37' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué documentos pide la certificación RITEL ONAC?']
        },
        {
            id: 'ritel-garantia-posventa',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Cuánta garantía debe dar el constructor sobre la red TDT y la obra civil?',
            preguntas: [
                'cuanto tiempo de garantia tiene la red tdt',
                'garantia posventa ritel constructor'
            ],
            keywords: 'garantia 6 meses tdt 1 año equipos activos posventa codigo civil constructor',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 12 y 33 (Numerales 2.1.9, 2.1.10 y 2.4.2 e)',
            respuesta: '• <b>Red TDT:</b> el constructor debe brindar soporte sobre la calidad en las tomas durante mínimo <b>6 meses</b> desde la entrega del certificado de inspección (<b>pág. 12</b>).<br>• <b>Equipos activos:</b> garantía mínima de <b>1 año</b> con el proveedor (<b>pág. 33</b>).<br>• <b>Infraestructura soporte:</b> aplica garantía posventa de construcción (Art. 2060 Código Civil, <b>pág. 12</b>).',
            links: [
                { label: '📄 Ver Pág. 12 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=12' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué documentos debe entregar el constructor a la copropiedad?']
        },
        {
            id: 'ritel-entrega-copropiedad',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Qué documentos y planos debe entregar el constructor a la copropiedad?',
            preguntas: [
                'que debe entregar el constructor a la administracion o copropiedad',
                'planos y manuales ritel'
            ],
            keywords: 'entregar copropiedad administracion planos fisico digital manuales garantias certificado inspeccion',
            fuente: 'Res. CRC 7930 de 2025 • Págs. 12, 13, 32 y 33 (Numerales 2.1.5, 2.1.17 y 2.4.2)',
            respuesta: 'El constructor debe entregar en <b>medio físico y digital</b> (<b>págs. 12–13 y 32–33</b>):<br>• Diseños completos de infraestructura soporte y red TDT con nomenclatura RITEL.<br>• Esquema de topología, planos de cableado y estructura de marcación.<br>• Certificados de inspección (Formatos 1–4) y manuales/garantías de todos los equipos activos.',
            links: [
                { label: '📄 Ver Pág. 33 en PDF RITEL', url: '/resolucion-crc-7930-de-2025.pdf#page=33' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué documentos pide la certificación RITEL ONAC?']
        },
        {
            id: 'ritel-puerta-y-ventilacion-cuartos',
            categoria: 'Norma RITEL 2025',
            titulo: '¿Cómo deben ser la puerta, cerradura y ventilación de los cuartos SETI/SETS/SETU?',
            preguntas: [
                'como debe ser la puerta del cuarto de telecomunicaciones',
                'ventilacion de salones seti sets'
            ],
            keywords: 'puerta metalica 900x2000 persiana manija ventilacion ntc 5183 2 alas 750 mm',
            fuente: 'Res. CRC 7930 de 2025 • Pág. 20 (Numeral 2.2.5, Gráfica 9)',
            respuesta: 'Según la <b>pág. 20</b>:<br>• <b>Puerta:</b> lámina metálica cold rolled o equivalente, mín. <code>900 × 2000 mm</code>, apertura <b>hacia el exterior</b>, persiana inferior de ventilación y cerradura de manija integrada (en salones de 2000×1500 mm se permiten 2 alas de mín. 750 mm).<br>• <b>Ventilación:</b> natural o mecánica conforme a la norma <b>NTC 5183</b>.',
            links: [
                { label: '📄 Ver Pág. 20 (Gráfica 9) en PDF', url: '/resolucion-crc-7930-de-2025.pdf#page=20' },
                { label: 'Ver detalles en Guía RITEL', url: '/help/guia-ritel' }
            ],
            sugerencias: ['¿Qué dimensiones tienen SETI, SETS y SETU?']
        }
    ];
})(window);

