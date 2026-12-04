/**
 * =========================================================================
 * SCITIC S.A.S. — CENTRO DE AYUDA Y WIKI INTERACTIVA (DATOS)
 * =========================================================================
 * Contiene las 8 guías completas de la plataforma con explicación clara para
 * usuarios sin conocimientos técnicos previos, desglose columna por columna
 * de todas las tablas, ejemplos paso a paso y soluciones a problemas comunes.
 */
(function (window) {
    'use strict';

    window.SCITIC_HELP_GUIDES = [
        {
            slug: 'primeros-pasos',
            titulo: 'Primeros Pasos, Acceso y Roles',
            categoria: 'Plataforma • Inicio',
            grupo: 'Plataforma',
            appUrl: '/',
            appLabel: 'Ir al Selector de Módulos',
            icon: 'users',
            color: '#60a5fa',
            descripcion: 'Cómo iniciar sesión, qué puede hacer cada rol (Administrador, Moderador, Colaborador), uso del menú principal, cambio de tema y auditoría.',
            keywords: 'login acceso usuario contraseña roles administrador moderador colaborador tema oscuro claro auditoria trazabilidad hub selector modulos',
            proposito: 'Esta guía explica desde cero cómo entrar a la plataforma SCITIC, entender los permisos de tu cuenta, moverte entre los módulos (Horas, Gastos, Herramientas, Sitios de Interés) y consultar el historial de auditoría sin perderte.',
            pasos: [
                'Abre la aplicación principal en la raíz (<code>/</code>). Verás la pantalla de inicio de sesión si aún no has entrado.',
                'Ingresa tu <strong>Usuario</strong> y tu <strong>Contraseña</strong> asignados por administración y pulsa <strong>Ingresar</strong>.',
                'Al entrar verás el <strong>Selector de Módulos</strong> (Hub) con tarjetas grandes para ir a <em>Horas</em>, <em>Gastos</em>, <em>Herramientas de Ingeniería</em>, <em>Sitios de Interés</em> o <em>Centro de Ayuda</em>.',
                'En la esquina superior derecha siempre tendrás tu nombre y rol activo, el botón de <strong>Modo Oscuro / Claro</strong> (sol/luna), acceso a <strong>Auditoría</strong> (si tienes permiso) y el botón de <strong>Cerrar Sesión</strong>.',
                'Si abres una herramienta o módulo, arriba a la izquierda tienes el botón <strong>Volver al Selector de Módulos</strong> para regresar en un clic.'
            ],
            tablas: [
                {
                    titulo: 'Roles y Permisos dentro de la Plataforma',
                    descripcion: 'Según el rol de tu usuario verás distintas opciones y botones habilitados.',
                    columnas: [
                        {
                            campo: 'Colaborador',
                            queEs: 'Perfil operativo estándar para personal técnico o de campo.',
                            ejemplo: 'Técnico / Auxiliar de obra',
                            comoLeer: 'Puede registrar sus propias horas y gastos, consultar su historial y usar todas las calculadoras y herramientas de ingeniería.'
                        },
                        {
                            campo: 'Moderador',
                            queEs: 'Perfil de supervisión operativa y revisión de equipo.',
                            ejemplo: 'Supervisor / Residente de obra',
                            comoLeer: 'Puede revisar registros del equipo, gestionar liquidaciones o aprobaciones operativas y consultar reportes, sin ver valores confidenciales reservados solo a gerencia.'
                        },
                        {
                            campo: 'Administrador',
                            queEs: 'Control total operativo, financiero y de auditoría.',
                            ejemplo: 'Gerencia / Administración',
                            comoLeer: 'Ve costos por hora, presupuestos, alertas de exceso, puede editar o eliminar registros de terceros, liquidar gastos, ver autores de proyectos y abrir la Auditoría completa.'
                        }
                    ]
                },
                {
                    titulo: 'Tabla de Auditoría / Trazabilidad (Solo Administración)',
                    descripcion: 'Registra automáticamente quién hizo qué y en qué momento exacto para respaldo y control.',
                    columnas: [
                        {
                            campo: 'Fecha / Hora',
                            queEs: 'Día y hora exacta (hora de Colombia) en que ocurrió el cambio.',
                            ejemplo: '2026-11-23 14:35:10',
                            comoLeer: 'Sirve para reconstruir la línea de tiempo si un dato cambió o fue eliminado.'
                        },
                        {
                            campo: 'Usuario',
                            queEs: 'Nombre de la cuenta que ejecutó la acción.',
                            ejemplo: 'j.perez',
                            comoLeer: 'Identifica a la persona responsable del movimiento.'
                        },
                        {
                            campo: 'Rol',
                            queEs: 'Nivel de permiso que tenía el usuario en ese momento.',
                            ejemplo: 'ADMIN / MOD / COLAB',
                            comoLeer: 'Permite verificar si el cambio lo hizo un colaborador o un administrador.'
                        },
                        {
                            campo: 'Acción',
                            queEs: 'Tipo de operación realizada en el sistema.',
                            ejemplo: 'CREAR / EDITAR / ELIMINAR / LIQUIDAR',
                            comoLeer: 'Indica de un vistazo si fue un registro nuevo, una corrección o un pago.'
                        },
                        {
                            campo: 'Detalle de Trazabilidad',
                            queEs: 'Resumen legible de los datos afectados (proyecto, monto, horas, etc.).',
                            ejemplo: 'Registró 4.5 h en TORRE MIRADOR',
                            comoLeer: 'Lee esta columna para saber exactamente qué valores se guardaron o modificaron.'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo: Cambiar entre Modo Oscuro y Modo Claro',
                    escenario: 'Estás en obra con mucha luz solar y necesitas mayor contraste en pantalla.',
                    pasos: [
                        'Ubica el icono de Sol/Luna en la esquina superior derecha del encabezado.',
                        'Haz clic una vez: toda la aplicación y las herramientas cambian al tema claro al instante.',
                        'Tu preferencia queda guardada en el navegador para futuras visitas.'
                    ],
                    resultado: 'La lectura en exteriores mejora sin tener que reconfigurar nada al cambiar de módulo.'
                }
            ],
            problemas: [
                {
                    sintoma: 'No veo la columna Costo o el botón de Auditoría',
                    causa: 'Tu cuenta tiene rol Colaborador o Moderador sin permisos financieros.',
                    solucion: 'Es un comportamiento normal de seguridad. Si necesitas acceso administrativo, solicita el cambio de rol a gerencia.'
                },
                {
                    sintoma: 'Me dice usuario o contraseña incorrectos',
                    causa: 'Error de mayúsculas/minúsculas o espacios al final al copiar la clave.',
                    solucion: 'Escribe el usuario y contraseña manualmente sin espacios y verifica que Bloq Mayús esté desactivado.'
                }
            ],
            consejos: [
                'Cierra sesión cuando uses un computador compartido en oficina o portería de obra.',
                'Desde el botón superior "Sitios de Interés" o desde /sitios tienes acceso directo a las normas oficiales RITEL y catálogos de fabricantes.'
            ]
        },

        {
            slug: 'horas',
            titulo: 'Módulo de Horas',
            categoria: 'Control Operativo',
            grupo: 'Operación',
            appUrl: '/horas',
            appLabel: 'Abrir Módulo de Horas',
            icon: 'clock',
            color: '#10b981',
            descripcion: 'Registro diario de horas trabajadas, novedades laborales por rango, alertas de presupuesto, gráficos y desglose completo de la tabla de control.',
            keywords: 'horas registro actividad novedades vacaciones incapacidad festivo filtros presupuesto costo avance historico auditoria excel tiempo formato reloj decimal',
            proposito: 'Permite llevar la cuenta exacta de cuántas horas trabaja cada persona en cada proyecto o si estuvo en novedad (vacaciones, incapacidad, permiso, festivo). Con esos datos la empresa calcula costos, avance contra el presupuesto y genera reportes Excel para contabilidad.',
            pasos: [
                'Entra al <strong>Módulo de Horas</strong> desde el menú principal o en <code>/horas</code>.',
                'En el formulario izquierdo elige <strong>Registro Laboral</strong> (si trabajaste en un proyecto) o <strong>Novedad</strong> (si es permiso, incapacidad, vacaciones o día festivo).',
                'Elige el <strong>Trabajador</strong>, escribe o selecciona el <strong>Proyecto</strong> y el <strong>Cliente</strong>. Si el proyecto ya existe, el sistema llena el cliente automáticamente.',
                'Indica la <strong>Fecha</strong> y escribe las <strong>Horas</strong>: puedes usar formato reloj (<code>1:30</code>) o decimal (<code>1.5</code>); ambos significan 1 hora y media.',
                'Selecciona la <strong>Actividad</strong> (ej. Diseño, Instalación, Revisión, Documentación) y pulsa <strong>Guardar</strong>.',
                'En la parte derecha usa los filtros (Mes, Cliente, Trabajador, Proyecto o buscador) para consultar el historial, revisar gráficos o pulsar <strong>Exportar Excel</strong>.'
            ],
            tablas: [
                {
                    titulo: 'Campos del Formulario de Registro',
                    descripcion: 'Qué va en cada casilla antes de guardar un registro.',
                    columnas: [
                        {
                            campo: 'Modo (Laboral / Novedad)',
                            queEs: 'Define si el tiempo cuenta como trabajo productivo en un proyecto o como ausencia/novedad.',
                            ejemplo: 'Registro Laboral',
                            comoLeer: 'Usa Laboral para obra/oficina; usa Novedad para vacaciones, incapacidades, permisos o festivos.'
                        },
                        {
                            campo: 'Horas (Formato Reloj o Decimal)',
                            queEs: 'Duración trabajada en el día.',
                            ejemplo: '4:30 o 4.5',
                            comoLeer: 'Debajo del campo aparece una vista previa en tiempo real. 1:15 equivale a 1.25 horas; 0:30 equivale a 0.5 horas.'
                        },
                        {
                            campo: 'Rango de Días y Omitir Domingos (Novedad)',
                            queEs: 'Permite crear varios días seguidos de una sola vez.',
                            ejemplo: '2026-11-02 al 2026-11-06',
                            comoLeer: 'Si marcas "Omitir domingos", el sistema crea automáticamente un registro por cada día hábil/sábado excepto los domingos.'
                        },
                        {
                            campo: 'Horas Presupuestadas y Valor Hora (Admin)',
                            queEs: 'Tope de horas planeadas para el proyecto y tarifa del trabajador.',
                            ejemplo: '120 h / $45.000',
                            comoLeer: 'Solo lo ven administradores. Sirve para disparar alertas si un proyecto supera las horas vendidas.'
                        }
                    ]
                },
                {
                    titulo: 'Desglose de la Tabla de Registros de Horas',
                    descripcion: 'Explicación columna por columna de la tabla principal de consulta.',
                    columnas: [
                        {
                            campo: 'Fecha',
                            queEs: 'Día calendario al que corresponde la jornada registrada.',
                            ejemplo: '2026-11-23',
                            comoLeer: 'Los registros se ordenan cronológicamente; verifica que coincida con el día real trabajado.'
                        },
                        {
                            campo: 'Proyecto',
                            queEs: 'Nombre de la obra, torre o contrato donde se ejecutó la labor (junto con su cliente).',
                            ejemplo: 'TORRE MIRADOR (INELECT)',
                            comoLeer: 'Agrupa todas las horas para saber cuánto tiempo consume cada proyecto.'
                        },
                        {
                            campo: 'Personal',
                            queEs: 'Nombre completo del trabajador que realizó la actividad.',
                            ejemplo: 'Carlos Méndez',
                            comoLeer: 'Permite filtrar o sumar las horas trabajadas por cada persona en el mes.'
                        },
                        {
                            campo: 'Horas',
                            queEs: 'Cantidad de horas registradas en formato decimal.',
                            ejemplo: '8.50 h',
                            comoLeer: '8.50 h equivale a 8 horas y 30 minutos. Es el número que suma al total del mes y del proyecto.'
                        },
                        {
                            campo: 'Costo (Solo Admin)',
                            queEs: 'Resultado de multiplicar las Horas por el valor/hora configurado.',
                            ejemplo: '$382.500',
                            comoLeer: 'Muestra el costo directo de mano de obra de ese registro específico.'
                        },
                        {
                            campo: 'Avance Histórico (Solo Admin)',
                            queEs: 'Porcentaje acumulado de horas gastadas frente al presupuesto del proyecto.',
                            ejemplo: '84% (101 / 120 h)',
                            comoLeer: 'Verde significa dentro del presupuesto; si supera el 100% aparece alerta roja indicando sobre-ejecución.'
                        },
                        {
                            campo: 'Actividad',
                            queEs: 'Etiqueta de la tarea realizada o tipo de novedad.',
                            ejemplo: 'INSTALACIÓN / VACACIONES',
                            comoLeer: 'Ayuda a distinguir si el tiempo se fue en diseño, instalación en campo, pruebas o una novedad.'
                        },
                        {
                            campo: 'Ajustes',
                            queEs: 'Botones de acción rápida en la fila (Editar o Eliminar).',
                            ejemplo: '✏️ / 🗑️',
                            comoLeer: 'Si te equivocaste en un dato, pulsa el lápiz para cargarlo al formulario izquierdo y corregirlo.'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo 1: Registrar una jornada con minutos usando formato reloj',
                    escenario: 'Trabajaste 3 horas y 45 minutos en planos RITEL y no sabes cuánto es en decimal.',
                    pasos: [
                        'En el campo <strong>Horas</strong> escribe literalmente <code>3:45</code>.',
                        'Verás que la vista previa muestra automáticamente <code>= 3.75 h</code>.',
                        'Elige Proyecto, Cliente, Fecha y Actividad <code>DISEÑO</code> y pulsa <strong>Guardar</strong>.'
                    ],
                    resultado: 'En la tabla aparecerá <code>3.75 h</code> sin necesidad de hacer divisiones a mano.'
                },
                {
                    titulo: 'Ejemplo 2: Cargar una semana de vacaciones sin contar el domingo',
                    escenario: 'Un colaborador sale de vacaciones del lunes 2 al sábado 7.',
                    pasos: [
                        'Cambia el selector superior del formulario a <strong>Novedad</strong>.',
                        'Elige tipo <code>VACACIONES</code> y activa <strong>Rango de días</strong>.',
                        'Pon fecha inicial el lunes, fecha final el sábado y deja marcada la casilla <strong>Omitir domingos</strong>.',
                        'Pulsa Guardar.'
                    ],
                    resultado: 'Se crean automáticamente los registros diarios de lunes a sábado en un solo paso.'
                }
            ],
            problemas: [
                {
                    sintoma: 'Aparece una alerta amarilla o roja de "Exceso de horas"',
                    causa: 'La suma de horas registradas en el proyecto igualó o superó las horas presupuestadas.',
                    solucion: 'Verifica si realmente se requieren más horas (adicionales de obra) o si alguien registró horas en un proyecto equivocado.'
                },
                {
                    sintoma: 'El Excel descargado no trae todos los meses',
                    causa: 'La exportación respeta exactamente los filtros que tienes activos en pantalla.',
                    solucion: 'Antes de exportar, limpia los filtros o selecciona "Todos" en Mes, Cliente o Trabajador.'
                }
            ],
            consejos: [
                'Usa siempre los nombres de Proyecto y Cliente sugeridos en la lista desplegable para no crear proyectos duplicados por una tilde o espacio.',
                'Puedes escribir "1:30" o "1.5" indistintamente; el sistema siempre guarda el valor decimal exacto.'
            ]
        },

        {
            slug: 'gastos',
            titulo: 'Módulo de Gastos y Liquidaciones',
            categoria: 'Finanzas & Viáticos',
            grupo: 'Operación',
            appUrl: '/gastos',
            appLabel: 'Abrir Módulo de Gastos',
            icon: 'dollar',
            color: '#00e5ff',
            descripcion: 'Registro de viáticos, transporte y materiales menores, modo por rango de días, saldos a favor, liquidación masiva, comprobantes y explicación de cada columna.',
            keywords: 'gastos viaticos almuerzo transporte materiales liquidar pago comprobante recibo saldo a favor pendiente pagado observaciones excel',
            proposito: 'Centraliza todo el dinero que el personal gasta en campo (almuerzos, pasajes, peajes, consumibles). Permite que administración revise los montos, aplique anticipos o saldos a favor, pague varios gastos juntos y genere un comprobante imprimible.',
            pasos: [
                'Abre <strong>Gastos</strong> desde el Selector de Módulos o en <code>/gastos</code>.',
                'Escoge si vas a registrar un gasto de <strong>Día Único</strong> o de <strong>Rango de Días</strong> (por ejemplo, 5 días seguidos de alimentación).',
                'Selecciona el <strong>Personal</strong>, el <strong>Proyecto</strong> y escribe el <strong>Ítem / Concepto</strong> (ej. Almuerzo, Taxi, Material menor).',
                'Ingresa la <strong>Cantidad</strong> y el <strong>Valor Unitario</strong>: el sistema calcula el Total automáticamente.',
                'Opcionalmente anota en <strong>Observaciones</strong> el número de factura o detalle del soporte y pulsa <strong>Registrar Gasto</strong>.',
                'Para pagar (Administración/Moderación): filtra por trabajador, marca las casillas de los gastos <code>PENDIENTE</code>, pulsa <strong>Liquidar Selección</strong>, aplica saldo a favor si existe y descarga/imprime el comprobante.'
            ],
            tablas: [
                {
                    titulo: 'Desglose de la Tabla de Gastos y Liquidaciones',
                    descripcion: 'Qué significa cada columna del listado de viáticos y pagos.',
                    columnas: [
                        {
                            campo: 'Casilla de Selección (☐)',
                            queEs: 'Checkbox para marcar uno o varios gastos pendientes al mismo tiempo (visible para Mod/Admin).',
                            ejemplo: '☑ Marcar 6 filas',
                            comoLeer: 'Marca los ítems que vas a pagar juntos; arriba verás el total sumado en tiempo real antes de liquidar.'
                        },
                        {
                            campo: 'Fecha',
                            queEs: 'Día en que se causó el gasto en obra o desplazamiento.',
                            ejemplo: '2026-11-20',
                            comoLeer: 'En modo "Rango de Días", el sistema genera una fila con su propia fecha por cada día del intervalo.'
                        },
                        {
                            campo: 'Personal',
                            queEs: 'Trabajador al que se le debe reembolsar o cruzar el gasto.',
                            ejemplo: 'Laura Gómez',
                            comoLeer: 'Filtra por una persona específica para saber exactamente cuánto se le debe al cierre de semana.'
                        },
                        {
                            campo: 'Proyecto',
                            queEs: 'Obra o centro de costo al que pertenece el gasto.',
                            ejemplo: 'PARCELACIÓN ROBLEDAL',
                            comoLeer: 'Permite saber cuánto costaron los viáticos de cada proyecto por separado.'
                        },
                        {
                            campo: 'Ítem',
                            queEs: 'Concepto corto del gasto realizado.',
                            ejemplo: 'Alimentación / Combustible',
                            comoLeer: 'Describe en qué se usó el dinero para control contable.'
                        },
                        {
                            campo: 'Cant.',
                            queEs: 'Número de unidades, viajes o raciones registradas en ese ítem.',
                            ejemplo: '2',
                            comoLeer: 'Multiplica al Valor Unitario para obtener el Total.'
                        },
                        {
                            campo: 'V. Unitario',
                            queEs: 'Precio individual de una unidad en pesos colombianos.',
                            ejemplo: '$22.000',
                            comoLeer: 'Si pusiste Cantidad 2 y V. Unitario $22.000, el Total será $44.000.'
                        },
                        {
                            campo: 'Total',
                            queEs: 'Monto final de la fila (Cantidad × V. Unitario).',
                            ejemplo: '$44.000',
                            comoLeer: 'Es el valor real que entra a la suma de pendientes o pagados.'
                        },
                        {
                            campo: 'Estado',
                            queEs: 'Situación financiera del gasto.',
                            ejemplo: 'PENDIENTE / PAGADO',
                            comoLeer: 'PENDIENTE significa que aún se le debe al trabajador o está por cruzar; PAGADO significa que ya tiene liquidación registrada.'
                        },
                        {
                            campo: 'Observaciones',
                            queEs: 'Notas adicionales, número de recibo o aclaración del pago.',
                            ejemplo: 'Factura #4821 - Almuerzo equipo',
                            comoLeer: 'Útil para auditoría contable o para explicar gastos atípicos.'
                        },
                        {
                            campo: 'Acción',
                            queEs: 'Botones por fila para editar, eliminar o ver detalle del comprobante de pago.',
                            ejemplo: '✏️ / 🗑️ / 🧾',
                            comoLeer: 'En gastos ya pagados permite consultar el recibo/liquidación asociada.'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo 1: Registrar viáticos de 4 días de viaje en una sola operación',
                    escenario: 'Un técnico viaja de martes a viernes y tiene asignado $25.000 diarios de alimentación.',
                    pasos: [
                        'Activa el modo <strong>Rango de Días</strong> en el formulario de Gastos.',
                        'Selecciona del martes al viernes, Ítem: <code>Alimentación</code>, Cant.: <code>1</code>, V. Unitario: <code>25000</code>.',
                        'Pulsa Guardar.'
                    ],
                    resultado: 'Se crean automáticamente 4 filas (una por cada fecha) por $25.000 cada una ($100.000 en total).'
                },
                {
                    titulo: 'Ejemplo 2: Liquidar aplicando un Saldo a Favor (Anticipo)',
                    escenario: 'Se le habían entregado $150.000 de anticipo a un trabajador y reportó $120.000 en gastos.',
                    pasos: [
                        'Filtra por el trabajador y marca sus gastos <code>PENDIENTE</code> ($120.000).',
                        'Pulsa <strong>Liquidar Selección</strong>.',
                        'El modal muestra su <strong>Saldo a Favor</strong> disponible; aplícalo a la liquidación y confirma.'
                    ],
                    resultado: 'Los gastos quedan en estado <code>PAGADO</code>, el saldo a favor queda en $30.000 para la próxima semana y puedes imprimir el comprobante.'
                }
            ],
            problemas: [
                {
                    sintoma: 'No puedo marcar las casillas para liquidar varios gastos',
                    causa: 'Solo los usuarios con rol Moderador o Administrador pueden liquidar pagos, o estás intentando seleccionar gastos ya pagados.',
                    solucion: 'Verifica tu rol y filtra por estado PENDIENTE antes de seleccionar las casillas.'
                },
                {
                    sintoma: 'El Total no coincide con lo que esperaba',
                    causa: 'El campo Cantidad tenía un número distinto a 1 (por ejemplo, pusiste 3 en Cantidad y también pusiste el valor ya multiplicado en V. Unitario).',
                    solucion: 'Edita la fila y deja en V. Unitario el precio de UNA sola unidad.'
                }
            ],
            consejos: [
                'Anota siempre en Observaciones el número de factura o placa del vehículo en gastos de transporte/peajes.',
                'Antes de entregar un comprobante, revisa si el trabajador tiene Saldo a Favor acumulado para cruzar cuentas limpiamente.'
            ]
        },

        {
            slug: 'calculadora-tubos',
            titulo: 'Calculadora de Tubos y Bandejas RITEL',
            categoria: 'Canalizaciones • RITEL 2025',
            grupo: 'Ingeniería',
            appUrl: '/herramientas/calculadora-tubos',
            appLabel: 'Abrir Calculadora de Tubos',
            icon: 'pipe',
            color: '#10b981',
            descripcion: 'Explicación sencilla de Torres Estándar, Torres Atípicas, Vista Bandejas Portacables y Parcelaciones (SETU), con cada columna de las tres tablas desglosada.',
            keywords: 'tubos ritel 2025 bandejas portacables atipica estandar seti sets setu parcelaciones pau acumulado area at curvas 60 cnc cables diametro sch40 pvc emt directo tramo extra',
            proposito: 'Cuando se diseña un edificio o una parcelación de casas bajo la norma colombiana RITEL 2025, hay que saber cuántos tubos o qué ancho de bandeja portacables se necesitan en cada piso para que quepan todos los cables de internet, telefonía y TV. Esta calculadora hace toda la matemática normativa automáticamente.',
            pasos: [
                'Abre <code>/herramientas/calculadora-tubos</code>. Arriba verás dos pestañas principales: <strong>Edificios / Torres (SETI-SETS)</strong> y <strong>Parcelaciones (SETU)</strong>.',
                'Si es una <strong>Torre Estándar</strong> (pisos seguidos del 1 al último): indica el piso más alto, el piso donde está el SETI (salón inferior) y los apartamentos por piso.',
                'Si es una <strong>Torre Atípica</strong> (pisos con saltos, sótanos o locales): escribe la secuencia de arriba hacia abajo usando guion (<code>-</code>) para rangos continuos y coma (<code>,</code>) para saltos o sótanos (ej. <code>15-10, 8, 5-1, S1, S2</code>).',
                'Si el salón SETI está fuera de la bajante vertical (por ejemplo en otro bloque o cuarto técnico apartado), marca <strong>Tramo Extra SETI (Fuera de Vertical)</strong>.',
                'Pulsa <strong>Generar Infraestructura</strong>. En la tabla puedes cambiar Material, Diámetro o Curvas >60° fila por fila.',
                'Pulsa <strong>Vista (Tubería/Bandeja)</strong> si necesitas dimensionar bandejas portacables en lugar de tubos, guarda el proyecto en el servidor y exporta a Excel o PDF.'
            ],
            tablas: [
                {
                    titulo: 'Tabla 1: Canalización en Tubería para Torres (SETI – SETS)',
                    descripcion: 'Desglose de todas las columnas cuando calculas tubos verticales piso por piso.',
                    columnas: [
                        {
                            campo: 'Tramo',
                            queEs: 'Indica entre qué dos pisos baja o sube ese pedazo de tubería y a qué piso pertenece.',
                            ejemplo: 'Piso 4 a Piso 3  (Piso 3)',
                            comoLeer: 'La etiqueta en amarillo entre paréntesis te muestra exactamente en qué piso estás parado modificando datos.'
                        },
                        {
                            campo: 'PAUs Nivel',
                            queEs: 'Cantidad de apartamentos/viviendas (Puntos de Acceso al Usuario) que salen en ese piso.',
                            ejemplo: '6',
                            comoLeer: 'Si en el piso 3 hay 6 apartamentos, aquí va 6. Puedes editarlo si un piso tiene menos aptos (ej. un penthouse o local).'
                        },
                        {
                            campo: 'Directo SETI',
                            queEs: 'Casilla para indicar que los apartamentos de ese piso conectan directo al salón SETI sin usar el ducto vertical.',
                            ejemplo: '☑ Marcado en Piso 1',
                            comoLeer: 'Si se marca, esos apartamentos NO suman tubos en la columna SETI vertical, pero SÍ suman hacia arriba (SETS) para la TDT.'
                        },
                        {
                            campo: 'PAU Acumulado (SETI / SETS)',
                            queEs: 'Total de apartamentos cuyos cables pasan por este tramo rumbo al salón inferior (SETI) o al salón superior (SETS).',
                            ejemplo: 'SETI: 24 | SETS: 48',
                            comoLeer: 'Entre más cerca estés del SETI (abajo), más cables se acumulan en SETI. Entre más arriba estés (cerca de la terraza), más cables se acumulan hacia SETS.'
                        },
                        {
                            campo: 'Material',
                            queEs: 'Tipo de tubería usada en ese tramo.',
                            ejemplo: 'SCH40 / PVC / EMT',
                            comoLeer: 'Cada material tiene un diámetro interno distinto; cambiarlo recalcula el Área Útil automáticamente.'
                        },
                        {
                            campo: 'Diámetro',
                            queEs: 'Grosor comercial del tubo seleccionado en pulgadas.',
                            ejemplo: '2" o 1 1/2"',
                            comoLeer: 'Si ves muchos tubos físicos en un piso, prueba subir el diámetro (ej. de 1 1/2" a 2") para reducir la cantidad de tubos.'
                        },
                        {
                            campo: 'Área (AT)',
                            queEs: 'Área interior útil disponible dentro de UN tubo (en mm²) ya aplicando las reglas RITEL.',
                            ejemplo: '1.963 mm²',
                            comoLeer: 'Es el "espacio real" donde caben cables dentro de cada tubo.'
                        },
                        {
                            campo: 'Curvas (>60°)',
                            queEs: 'Número de codos o curvas pronunciadas (mayores a 60 grados) que tiene ese tramo.',
                            ejemplo: '0, 1 o 2',
                            comoLeer: 'A más curvas, más difícil es halar el cable; la norma reduce la capacidad útil del tubo por cada curva (por eso puede pedir más tubos).'
                        },
                        {
                            campo: 'CNC Cables (mm²) — SETI / SETS',
                            queEs: 'Sección transversal total que ocupan todos los cables acumulados en ese tramo (en mm²).',
                            ejemplo: 'SETI: 1.420 | SETS: 860',
                            comoLeer: 'Es el "espacio que piden los cables". Si este número supera el Área (AT) de un tubo, necesitarás 2 o más tubos.'
                        },
                        {
                            campo: 'SETI (Calc. / Físicos)',
                            queEs: 'Tubos que bajan/van hacia el salón inferior SETI (internet, telefonía, fibra operadores).',
                            ejemplo: 'Calc: 1.15 → Físicos: 2',
                            comoLeer: 'Calc. es el decimal matemático exacto; Físicos es el número entero real de tubos que debes comprar e instalar (redondeado hacia arriba).'
                        },
                        {
                            campo: 'SETS (Calc. / Físicos)',
                            queEs: 'Tubos que suben hacia el salón superior SETS en cubierta (antena TDT y enlaces superiores).',
                            ejemplo: 'Calc: 0.72 → Físicos: 1',
                            comoLeer: 'Igual que SETI: Físicos te indica los tubos reales a instalar en obra hacia cubierta.'
                        },
                        {
                            campo: 'TOTAL TUBOS',
                            queEs: 'Suma de Tubos Físicos SETI + Tubos Físicos SETS en ese tramo.',
                            ejemplo: '3',
                            comoLeer: 'Es la cantidad total de tubos que pasan por el buitrón o ducto en ese piso.'
                        },
                        {
                            campo: 'Acción',
                            queEs: 'Botones para agregar o eliminar una fila/tramo manual en el cálculo.',
                            ejemplo: '+ / 🗑️',
                            comoLeer: 'Útil para insertar un tramo especial (ej. paso por viga o cuarto adicional) sin regenerar toda la torre.'
                        }
                    ]
                },
                {
                    titulo: 'Tabla 2: Vista Bandejas Portacables en Torres',
                    descripcion: 'Aparece al pulsar "Vista (Tubería/Bandeja)" cuando el proyecto usa bandeja metálica en vez de tubos.',
                    columnas: [
                        {
                            campo: 'Alto Bandeja (mm)',
                            queEs: 'Altura lateral o ala de la bandeja portacables que vas a instalar.',
                            ejemplo: '80 mm (o 50 / 100 mm)',
                            comoLeer: 'Una bandeja más alta permite un ancho menor para alojar la misma cantidad de cables.'
                        },
                        {
                            campo: 'Tramo',
                            queEs: 'Mismo tramo piso a piso calculado en la tabla de tubería.',
                            ejemplo: 'Piso 4 a Piso 3',
                            comoLeer: 'Te dice qué ancho necesitas en cada tramo o nivel.'
                        },
                        {
                            campo: 'Cálculos para Bandeja SETI / SETS',
                            queEs: 'Área requerida en mm² por los cables de SETI y SETS aplicando factor de llenado para bandeja.',
                            ejemplo: '2.100 mm²',
                            comoLeer: 'Dato intermedio que usa el sistema para despejar el ancho necesario según el alto ingresado.'
                        },
                        {
                            campo: 'Ancho Bandeja SETI / SETS',
                            queEs: 'Ancho mínimo teórico (en mm) requerido para la zona SETI y para la zona SETS.',
                            ejemplo: 'SETI: 68 mm | SETS: 42 mm',
                            comoLeer: 'Indica cuánto espacio horizontal necesita cada servicio.'
                        },
                        {
                            campo: 'Total Bandejas Portacable (mm)',
                            queEs: 'Suma exacta de los anchos SETI + SETS (en milímetros).',
                            ejemplo: '110 mm',
                            comoLeer: 'Es el ancho mínimo teórico si ambos servicios comparten una bandeja con separador.'
                        },
                        {
                            campo: 'Bandeja Comercial Recomendada (mm)',
                            queEs: 'Medida estándar de catálogo más cercana igual o superior al ancho total requerido.',
                            ejemplo: '150 mm (o 100 / 200 / 300 mm)',
                            comoLeer: 'Es la medida real que debes pedir al proveedor de bandejas portacables.'
                        }
                    ]
                },
                {
                    titulo: 'Tabla 3: Canalización en Parcelaciones (SETU)',
                    descripcion: 'Usada en conjuntos de casas o lotes horizontales donde la red va subterránea o por cámaras.',
                    columnas: [
                        {
                            campo: 'Tramo (Desde / Hasta)',
                            queEs: 'Dos columnas editables que identifican las dos cámaras o puntos de la ruta.',
                            ejemplo: 'Desde: SETU → Hasta: Cámara 1',
                            comoLeer: 'Escribe los nombres reales de tus cámaras de inspección para que el informe salga claro.'
                        },
                        {
                            campo: 'PAUs / TU',
                            queEs: 'Cantidad de casas, lotes o Unidades Inmobiliarias (TU) que pasan por ese tramo subterráneo.',
                            ejemplo: '24',
                            comoLeer: 'En parcelaciones se ingresa el acumulado de casas atendidas por ese tramo.'
                        },
                        {
                            campo: 'Material, Diámetro, Área (AT), Curvas (>60°), CNC Cables',
                            queEs: 'Mismos parámetros físicos RITEL explicados en la tabla de Torres.',
                            ejemplo: 'PVC 2" / 1 Curva',
                            comoLeer: 'Permite ajustar el tubo subterráneo si el tramo tiene curvas en la vía.'
                        },
                        {
                            campo: 'Distribución SETI / SETS y TOTAL TUBOS',
                            queEs: 'Cantidad calculada y física de ductos para alimentación general y distribución, más su suma total.',
                            ejemplo: 'SETI: 2 | SETS: 1 → Total: 3',
                            comoLeer: 'Te dice cuántos ductos enterrar en la zanja entre esas dos cámaras.'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo 1: Torre Atípica con piso técnico vacío y dos sótanos',
                    escenario: 'El edificio tiene pisos 15 al 10, no tiene piso 9 (el constructor se lo saltó), sigue del 8 al 1, y abajo tiene S1 y S2. El SETI está en S1.',
                    pasos: [
                        'Elige modo <strong>Torre Atípica</strong>.',
                        'En secuencia escribe: <code>15-10, 8-1, S1, S2</code>.',
                        'En <strong>Piso del SETI</strong> escribe <code>S1</code> y en Aptos/Piso pon <code>4</code>.',
                        'Pulsa <strong>Generar Infraestructura</strong> y pon <code>0</code> PAUs en S2 si S2 solo es parqueadero sin oficinas.'
                    ],
                    resultado: 'La tabla arma la vertical saltando el piso 9 automáticamente y acumulando hacia S1.'
                },
                {
                    titulo: 'Ejemplo 2: SETI ubicado fuera de la vertical principal',
                    escenario: 'Los cables bajan por el buitrón hasta el Piso 1, pero el cuarto SETI queda a 15 metros en el sótano lateral.',
                    pasos: [
                        'Marca la casilla <strong>Tramo Extra SETI (Fuera de Vertical)</strong>.',
                        'Ajusta material, diámetro o curvas en la fila dorada que aparece al final de la tabla.'
                    ],
                    resultado: 'Esa fila dorada acumula el 100% de los PAUs en SETI y deja SETS en 0, calculando los tubos exactos del tramo horizontal.'
                }
            ],
            problemas: [
                {
                    sintoma: 'Me salen muchos tubos físicos (ej. 5 tubos) en un piso normal',
                    causa: 'El diámetro elegido es muy pequeño (ej. 1") o tienes registradas varias curvas >60°.',
                    solucion: 'Cambia el Diámetro a 2" o 2 1/2" y verifica cuántas curvas reales mayores a 60° tiene ese tramo.'
                },
                {
                    sintoma: 'En Torre Atípica los pisos salen en orden invertido',
                    causa: 'La secuencia se escribió de abajo hacia arriba (ej. 1-15) en lugar de arriba hacia abajo.',
                    solucion: 'Escribe siempre del piso más alto al más bajo, por ejemplo: <code>15-1, S1, S2</code>.'
                }
            ],
            consejos: [
                'Siempre redondea hacia arriba: la columna "Físicos" ya hace ese redondeo normativo por ti.',
                'Usa "Guardar en Servidor" para conservar tu proyecto en la nube y abrirlo luego desde otra oficina.'
            ]
        },

        {
            slug: 'loss-gen-app',
            titulo: 'Calculadora de Pérdidas TDT (Coaxial)',
            categoria: 'Radiofrecuencia • CRC 5405',
            grupo: 'Ingeniería',
            appUrl: '/herramientas/loss-gen-app',
            appLabel: 'Abrir Calculadora TDT Coaxial',
            icon: 'antenna',
            color: '#34d399',
            descripcion: 'Diseño de redes de TV abierta (TDT) en cable coaxial para torres, pestañas por vertical, balance 470/698 MHz y desglose completo de parámetros y tablas.',
            keywords: 'tdt coaxial perdidas rf dbuv 470 698 mhz rg11 rg6 derivador splitter paso bifurcacion amplificador toma normativa 47 70 vertical cadena',
            proposito: 'En un edificio, la señal de la antena de TV en la terraza (SETS) va perdiendo fuerza a medida que baja por los cables y se reparte hacia los apartamentos. Esta herramienta calcula cuánta señal llega a cada televisor para garantizar que esté dentro del rango saludable exigido por la norma (entre 47 y 70 dBµV): ni tan débil que se pixele, ni tan fuerte que sature el TV.',
            pasos: [
                'Abre <code>/herramientas/loss-gen-app</code>. Crea un proyecto nuevo (puedes definir cuántas verticales o pestañas independientes tiene el conjunto).',
                'En el panel superior define el <strong>Nivel de Salida (dBµV)</strong> de tu cabecera (normalmente 110 a 115 dBµV), los tipos de cable (<strong>RG-11</strong> troncal y <strong>RG-6</strong> distribución), el tipo de <strong>Conector F</strong> y de <strong>Toma final</strong>.',
                'Configura la estructura de la vertical: <strong>N° Torres, N° Pisos, Aptos/Piso, Tomas/Apto, Pisos por Cadena</strong> y las distancias base de cable.',
                'Si usas varias cadenas divididas con un splitter en la parte superior, activa el modo de <strong>Bifurcación</strong>; si la torre es muy alta, puedes activar el <strong>Amplificador Intermedio</strong>.',
                'En la tabla <strong>Config. Pisos</strong> asigna los derivadores (ej. 24 dB arriba, luego 20, 16, 12 dB abajo) y pérdidas de paso de cada nivel.',
                'Pulsa <strong>Generar Tabla</strong> y revisa que todos los niveles en la tabla de resultados (470 MHz y 698 MHz) queden en verde entre 47 y 70 dBµV.'
            ],
            tablas: [
                {
                    titulo: 'Parámetros Globales de Cabecera y Estructura',
                    descripcion: 'Controles superiores que definen el punto de partida de toda la vertical.',
                    columnas: [
                        {
                            campo: 'Nivel Salida (dBµV)',
                            queEs: 'Fuerza con la que sale la señal desde la central amplificadora en la terraza.',
                            ejemplo: '112 dBµV',
                            comoLeer: 'Es el "tanque inicial" de señal; a partir de aquí todo lo que sigue (cables, splitters, tomas) va restando decibeles (dB).'
                        },
                        {
                            campo: 'Cable Troncal (RG-11) y Distribución (RG-6)',
                            queEs: 'Modelos de cable coaxial; el RG-11 es más grueso y pierde menos señal en tramos largos que el RG-6.',
                            ejemplo: 'RG-11 troncal + RG-6 piso',
                            comoLeer: 'Usa RG-11 para llevar la señal desde la antena hasta bajantes lejanas; usa RG-6 dentro de la vertical y apartamentos.'
                        },
                        {
                            campo: 'Pisos por Cadena',
                            queEs: 'Cuántos pisos conecta una misma línea vertical en serie antes de empezar otra bajante independiente.',
                            ejemplo: '6 pisos por cadena',
                            comoLeer: 'En torres altas (ej. 24 pisos), dividir en cadenas de 6 o 8 pisos evita que la señal se agote antes de llegar abajo.'
                        },
                        {
                            campo: 'Salto Piso a Piso (m)',
                            queEs: 'Altura estándar en metros entre un piso y el siguiente.',
                            ejemplo: '3.0 m',
                            comoLeer: 'Suma automáticamente la longitud de cable vertical por cada piso que baja la señal.'
                        },
                        {
                            campo: 'Amplificador Intermedio',
                            queEs: 'Opción para volver a dar impulso (ganancia en dB) a un bloque de pisos en torres muy altas.',
                            ejemplo: '+20 dB en bloque inferior',
                            comoLeer: 'Cuando una cadena muy larga cae por debajo de 47 dBµV, un amplificador resta pérdidas (suma señal).'
                        }
                    ]
                },
                {
                    titulo: 'Tabla 1: Configuración por Piso (Config. Pisos)',
                    descripcion: 'Aquí ajustas los componentes de reparto instalados en cada nivel.',
                    columnas: [
                        {
                            campo: 'Cadena / Sentido',
                            queEs: 'Identifica a qué bajante pertenece el piso y si el cableado va bajando o subiendo.',
                            ejemplo: 'Cadena 1 (Descendente)',
                            comoLeer: 'Te permite manejar múltiples bajantes dentro de la misma pestaña vertical.'
                        },
                        {
                            campo: 'Piso / N° Aptos / Tomas/Apto',
                            queEs: 'Número de piso, cuántos apartamentos tiene y cuántas tomas de TV lleva cada apartamento.',
                            ejemplo: 'Piso 10 | 4 Aptos | 2 Tomas',
                            comoLeer: 'Define el tamaño de la red en ese nivel específico.'
                        },
                        {
                            campo: 'Derivación (dB)',
                            queEs: 'Pérdida hacia el apartamento en el derivador (tap) de ese piso.',
                            ejemplo: '24 dB arriba → 12 dB abajo',
                            comoLeer: 'Se ponen números grandes arriba (donde la señal viene muy fuerte) y pequeños abajo (donde ya viene más débil) para equilibrar todos los pisos.'
                        },
                        {
                            campo: 'Paso (dB)',
                            queEs: 'Pequeña pérdida que sufre la señal al atravesar ese derivador para seguir hacia el piso siguiente.',
                            ejemplo: '1.5 a 2.5 dB (0 si es terminal)',
                            comoLeer: 'Esta pérdida se acumula para todos los pisos que estén después en la cadena.'
                        },
                        {
                            campo: 'Splitter Torre (dB) / Splitter Apto (dB)',
                            queEs: 'Atenuación del repartidor de pasillo (para los aptos del piso) y del repartidor dentro de cada apartamento.',
                            ejemplo: 'Torre: 8 dB (4 salidas) | Apto: 4 dB (2 salidas)',
                            comoLeer: 'Entre más salidas tenga un splitter, más señal divide y mayor es su pérdida en dB.'
                        },
                        {
                            campo: 'Dist. Troncal / Distribución (m) y Conectores',
                            queEs: 'Metros acumulados de cable y cantidad de conectores F hasta ese piso.',
                            ejemplo: '36 m | 6 conectores',
                            comoLeer: 'Puedes ajustarlos manualmente si un piso tiene un recorrido especial más largo.'
                        }
                    ]
                },
                {
                    titulo: 'Tabla 2: Resultados de Señal (470 MHz y 698 MHz)',
                    descripcion: 'Muestra la pérdida desglosada y el nivel final que llega al televisor.',
                    columnas: [
                        {
                            campo: 'PISO / APARTAMENTO / TOMA#',
                            queEs: 'Ubicación exacta del punto evaluado.',
                            ejemplo: 'Piso 5 | Apto 502 | Toma 2',
                            comoLeer: 'Identifica la peor toma de cada apartamento para validar que todo el edificio cumple.'
                        },
                        {
                            campo: 'Cable Troncal / Distribución (Baja y Alta)',
                            queEs: 'Pérdida en dB causada por los metros de cable a 470 MHz (Baja) y 698 MHz (Alta).',
                            ejemplo: 'Baja: 3.8 dB | Alta: 4.9 dB',
                            comoLeer: 'Las frecuencias altas (698 MHz) siempre pierden más señal en el cable que las bajas (470 MHz).'
                        },
                        {
                            campo: 'Conectores / Derivador / Repartidor / Toma / Amplif.',
                            queEs: 'Aporte individual en dB de cada accesorio en el camino de la señal.',
                            ejemplo: 'Conect: 0.8 | Deriv: 18.5 | Repart: 12.0 | Toma: 0.5',
                            comoLeer: 'Sirve para detectar dónde se está perdiendo más señal si algún piso falla.'
                        },
                        {
                            campo: 'Pérdida Total (Baja / Alta dB)',
                            queEs: 'Suma de todas las pérdidas menos la ganancia del amplificador (si existe).',
                            ejemplo: 'Baja: 48.2 dB | Alta: 52.6 dB',
                            comoLeer: 'Es el total de decibeles que se restarán a la potencia de la cabecera.'
                        },
                        {
                            campo: 'Nivel de Señal (470 MHz / 698 MHz en dBµV)',
                            queEs: 'Señal real final en el televisor = Nivel Salida Cabecera − Pérdida Total.',
                            ejemplo: '63.8 dBµV / 59.4 dBµV',
                            comoLeer: 'Ventana normativa: 47 a 70 dBµV. Verde = Conforme; Amarillo = En el límite; Rojo = Fuera de norma (muy baja <47 o saturada >70).'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo: Equilibrar una torre de 12 pisos con 1 cadena',
                    escenario: 'Los pisos 12 y 11 marcan 74 dBµV (rojo, exceso) y los pisos 2 y 1 marcan 44 dBµV (rojo, señal débil).',
                    pasos: [
                        'En los pisos altos (12 y 11) sube el valor del <strong>Derivador</strong> a <code>24 dB</code> o <code>26 dB</code> para atenuar el exceso.',
                        'En los pisos bajos (2 y 1) baja el <strong>Derivador</strong> a <code>12 dB</code> o usa el último como terminal.',
                        'Si abajo sigue faltando señal, cambia el cable de bajada principal a <code>RG-11</code> o divide la torre en 2 cadenas de 6 pisos.'
                    ],
                    resultado: 'Todos los pisos quedan dentro de la ventana verde de 47 a 70 dBµV.'
                }
            ],
            problemas: [
                {
                    sintoma: 'Los pisos superiores aparecen en rojo por encima de 70 dBµV',
                    causa: 'La señal llega demasiado fuerte cerca de la cabecera y el derivador tiene poca atenuación.',
                    solucion: 'Aumenta la derivación en los pisos altos (ej. 24 o 26 dB) o baja un poco el Nivel de Salida de cabecera.'
                },
                {
                    sintoma: 'En 698 MHz falla pero en 470 MHz sí cumple',
                    causa: 'El cable coaxial atenúa más en frecuencias altas (698 MHz) cuando las distancias son largas.',
                    solucion: 'Acorta la cadena (menos pisos por cadena), usa RG-11 en tramos largos o aplica ecualización/pendiente en cabecera.'
                }
            ],
            consejos: [
                'Si tu proyecto tiene varias torres distintas, crea una pestaña/vertical por cada torre en la barra superior en lugar de crear archivos separados.',
                'Al exportar a Excel se genera una hoja por cada vertical más un resumen consolidado.'
            ]
        },

        {
            slug: 'loss-fiber-app',
            titulo: 'Calculadora de Pérdidas Fibra Óptica',
            categoria: 'Urbanizaciones & NAPs',
            grupo: 'Ingeniería',
            appUrl: '/herramientas/loss-fiber-app',
            appLabel: 'Abrir Calculadora Fibra',
            icon: 'fiber',
            color: '#38bdf8',
            descripcion: 'Balance óptico en dBm para urbanizaciones y conjuntos de casas por sectores/transmisores, cajas NAP y cable drop G.657, con desglose total de tablas.',
            keywords: 'fibra optica urbanizaciones casas lotes nap splitter odf drop g657 troncal 12h 2h dbm micro nodo tx rx margen desbalance fusiones conectores 1550 nm',
            proposito: 'En urbanizaciones horizontales de casas o parcelaciones grandes, llevar señal de TV en cable coaxial a cientos de metros pierde demasiada señal. Por eso se usa Fibra Óptica hasta un equipo pequeño en cada casa llamado Micro-Nodo. Esta calculadora verifica que la luz óptica que llega a cada casa esté dentro del rango correcto (-15 a +4 dBm).',
            pasos: [
                'Abre <code>/herramientas/loss-fiber-app</code> y crea un proyecto nuevo o abre uno guardado.',
                'Revisa los parámetros globales arriba: rango operativo del Micro-Nodo (por defecto <code>-15 a +4 dBm</code>), longitud de onda <code>1550 nm</code> y atenuación de los cables Drop (2H) y Troncal (12H).',
                'Crea uno o más <strong>Sectores / Transmisores</strong> (útil si tienes varios puertos de un amplificador EDFA o varios transmisores).',
                'En cada sector indica la <strong>Potencia Tx (dBm)</strong>, el <strong>Splitter de Cabecera / ODF</strong>, pérdida por fusión/conector y opcionalmente escribe la secuencia global de casas del sector.',
                'En la tabla de <strong>Cajas NAP</strong> agrega cada caja con su ramal, distancia troncal, splitter interno (ej. 1x8), secuencia de casas (ej. <code>1-8</code> o <code>1-4, 7-10</code>), y distancias Drop Mín/Máx.',
                'Pulsa <strong>Calcular Todo</strong> para revisar la tabla casa por casa y el Resumen Global Consolidado de todos los sectores.'
            ],
            tablas: [
                {
                    titulo: 'Tabla 1: Configuración de Cajas NAP del Sector',
                    descripcion: 'Cada fila representa una Caja NAP (caja distribuidora óptica en poste o cámara) que atiende un grupo de casas.',
                    columnas: [
                        {
                            campo: 'Caja NAP / Bloque',
                            queEs: 'Nombre o código identificador de la caja óptica en planos.',
                            ejemplo: 'NAP-01 (Manzana A)',
                            comoLeer: 'Ayuda a ubicar físicamente el bloque de viviendas.'
                        },
                        {
                            campo: 'Ramal / Fibras y Hilo',
                            queEs: 'Cable troncal al que pertenece la caja y el número/color de hilo de fibra usado.',
                            ejemplo: 'Ramal Norte | Hilo 3',
                            comoLeer: 'Control de orden para saber qué hilo del cable de 12 fibras ilumina cada NAP.'
                        },
                        {
                            campo: 'Dist. Troncal (m)',
                            queEs: 'Metros de fibra óptica troncal (12 hilos) desde el transmisor/ODF hasta esta Caja NAP.',
                            ejemplo: '320 m',
                            comoLeer: 'Incluye reservas técnicas en cámaras o postes.'
                        },
                        {
                            campo: 'Splitter NAP',
                            queEs: 'Divisor óptico pasivo dentro de la caja NAP que reparte la luz a las casas.',
                            ejemplo: '1x8 (≈ 10.5 dB)',
                            comoLeer: 'Un splitter 1x4 atiende hasta 4 casas; 1x8 hasta 8 casas; 1x16 hasta 16 casas (pero pierde más luz).'
                        },
                        {
                            campo: 'Casas / Lotes (Secuencia)',
                            queEs: 'Números o códigos de las casas atendidas por esta NAP.',
                            ejemplo: '1-6, 9, 12-14',
                            comoLeer: 'Acepta rangos con guion (-) y saltos con coma (,). Cada casa listada genera su propia fila en la tabla de resultados.'
                        },
                        {
                            campo: 'Drop Mín (m) / Drop Máx (m)',
                            queEs: 'Distancia del cable de acometida (2 hilos G.657) desde la NAP hasta la casa más cercana y la más lejana.',
                            ejemplo: 'Mín: 15 m | Máx: 65 m',
                            comoLeer: 'El sistema interpola distancias entre las casas de esa NAP para simular tanto el mejor como el peor caso.'
                        },
                        {
                            campo: 'Fusiones / Conectores',
                            queEs: 'Cantidad de empalmes por fusión y conectores mecánicos en la ruta de esa NAP.',
                            ejemplo: '2 fusiones | 2 conectores',
                            comoLeer: 'Cada fusión suma ~0.10 dB y cada conector mecánico ~0.50 a 1.00 dB.'
                        }
                    ]
                },
                {
                    titulo: 'Tabla 2: Resultados Detallados Casa por Casa y Resumen de Sectores',
                    descripcion: 'Evaluación individual de potencia recibida en cada vivienda y balance del sector.',
                    columnas: [
                        {
                            campo: 'SECTOR / TX / CAJA NAP / RAMAL / CASA',
                            queEs: 'Identificación completa de la vivienda evaluada.',
                            ejemplo: 'Sector 1 | NAP-02 | Casa 14',
                            comoLeer: 'Permite rastrear exactamente qué casa tiene problemas si alguna sale fuera de rango.'
                        },
                        {
                            campo: 'Distancias Fibra (Troncal 12H / Drop 2H / Total)',
                            queEs: 'Metros recorridos en troncal, en acometida drop y la suma total hasta la casa.',
                            ejemplo: '320 m + 45 m = 365 m',
                            comoLeer: 'Sirve tanto para calcular la pérdida óptica como para cubicar metros reales de cable a comprar.'
                        },
                        {
                            campo: 'Pérd. Fibra / Fusiones / Conectores / Splitters (dB)',
                            queEs: 'Desglose exacto de cuántos dB se pierden en el vidrio, empalmes, conectores y divisores.',
                            ejemplo: 'Fibra: 0.1 | Fus: 0.2 | Con: 1.0 | Split: 17.5',
                            comoLeer: 'Como ves, la mayor parte de la pérdida en fibra óptica viene de los Splitters, no de los metros de cable.'
                        },
                        {
                            campo: 'Pérdida Total (dB)',
                            queEs: 'Suma de todas las pérdidas ópticas en dB desde el transmisor hasta esa casa.',
                            ejemplo: '18.80 dB',
                            comoLeer: 'Este valor se resta de la Potencia Tx del sector.'
                        },
                        {
                            campo: 'Potencia Rx (dBm)',
                            queEs: 'Potencia óptica real que llega al Micro-Nodo dentro de la casa (= Potencia Tx − Pérdida Total).',
                            ejemplo: '-2.80 dBm',
                            comoLeer: 'Debe estar dentro del rango del equipo (por defecto -15.0 a +4.0 dBm). ¡Ojo con los signos negativos: -8 dBm es MÁS fuerte que -14 dBm!'
                        },
                        {
                            campo: 'Margen (dB)',
                            queEs: 'Cuántos dB de colchón te quedan antes de tocar el límite mínimo (-15 dBm) o máximo (+4 dBm).',
                            ejemplo: '+12.2 dB',
                            comoLeer: 'Un margen positivo cómodo (ej. > 3 dB) garantiza estabilidad ante futuros arreglos o envejecimiento de empalmes.'
                        },
                        {
                            campo: 'Estado Micro-Nodo TV',
                            queEs: 'Dictamen automático de cumplimiento por casa.',
                            ejemplo: 'CONFORME / FUERA DE RANGO',
                            comoLeer: 'Verde = OK; si falla por exceso (> +4 dBm) necesitas atenuar o usar un splitter mayor; si falla por defecto (< -15 dBm) necesitas mayor Potencia Tx o un splitter menor.'
                        },
                        {
                            campo: 'Desbalance (en Resumen de Sectores)',
                            queEs: 'Diferencia en dB entre la casa que recibe más luz (Rx Máx) y la que recibe menos luz (Rx Mín) en todo el sector.',
                            ejemplo: '1.8 dB',
                            comoLeer: 'Entre menor sea el desbalance, más parejos y estables funcionarán todos los micro-nodos de la urbanización.'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo: Urbanización de 32 casas en 4 Cajas NAP',
                    escenario: 'Transmisor de +15 dBm, Splitter de cabecera 1x4 (≈ 7.2 dB) hacia 4 Cajas NAP con Splitter 1x8 (≈ 10.5 dB) cada una.',
                    pasos: [
                        'En el Sector 1 pon <strong>Potencia Tx</strong>: <code>15</code> dBm y <strong>Splitter Cabecera</strong>: <code>1x4</code>.',
                        'Agrega 4 NAPs con 8 casas cada una (<code>1-8</code>, <code>9-16</code>, <code>17-24</code>, <code>25-32</code>) y Splitter NAP <code>1x8</code>.',
                        'Pulsa <strong>Calcular Todo</strong>.'
                    ],
                    resultado: 'Pérdida total ≈ 19 dB → Potencia Rx ≈ -4.0 dBm en cada casa, totalmente CONFORME con más de 10 dB de margen.'
                }
            ],
            problemas: [
                {
                    sintoma: 'Potencia Rx en rojo por exceso (> +4 dBm)',
                    causa: 'El transmisor tiene mucha potencia para pocas divisiones (ej. TX +18 dBm directo a un solo splitter 1x4).',
                    solucion: 'Usa un puerto TX de menor potencia, agrega un splitter de cabecera adecuado o inserta un atenuador óptico.'
                },
                {
                    sintoma: 'Potencia Rx por debajo de -15 dBm',
                    causa: 'Demasiados niveles de splitters en cascada o conectores mecánicos excesivos.',
                    solucion: 'Divide el proyecto en más sectores/puertos EDFA, reduce fusiones/conectores innecesarios o cambia splitters 1x16 por 1x8.'
                }
            ],
            consejos: [
                'Recuerda que en números negativos de dBm, -5 dBm es mucha más potencia que -14 dBm.',
                'Usa el botón de duplicar sector cuando tengas manzanas simétricas para ahorrar tiempo.'
            ]
        },

        {
            slug: 'informes-obra',
            titulo: 'Registro de Instalación TDT (Obra)',
            categoria: 'Bitácora y Avance en Terreno',
            grupo: 'Operación',
            appUrl: '/herramientas/informes-obra',
            appLabel: 'Abrir Registro de Obra TDT',
            icon: 'file-text',
            color: '#a78bfa',
            descripcion: 'Bitácora paso a paso de lo instalado realmente en edificio: SETS, Vertical, Dispersión, Red Interior, clonación masiva de pisos e informe consolidado.',
            keywords: 'informes obra registro tdt sets vertical dispersion red interior clonar pisos no aplica conectores cargas etiquetas estado informe excel pdf',
            proposito: 'Mientras las calculadoras sirven para diseñar en oficina antes de construir, este módulo sirve para llevar la bitácora real en obra: anotar qué equipos se montaron, cuántos metros de cable y conectores se gastaron en cada piso y apartamento, qué falta por instalar y generar el informe consolidado para entregar la obra.',
            pasos: [
                'Abre <code>/herramientas/informes-obra</code>. El módulo se divide en 5 pestañas de izquierda a derecha.',
                '<strong>1. Configuración:</strong> escribe el nombre del proyecto, cliente, torre, piso inicial y final, sufijos de apartamentos (ej. <code>01, 02, 03, 04</code>) y espacios interiores (ej. <code>Sala, Alcoba 1, Alcoba 2</code>).',
                '<strong>2. SETS & Vertical:</strong> registra los equipos instalados en cabecera (antenas, mástil, central, caja SETS) y los elementos piso por piso de la bajante vertical (derivadores, cajas de paso, metros de cable).',
                '<strong>3. Dispersión:</strong> lleva el control de acometida por cada apartamento. Llena un piso modelo y usa <strong>Clonar a Rango de Pisos</strong> marcando solo los parámetros que quieras copiar.',
                '<strong>4. Red Interior:</strong> controla el repartidor, metros de cable y tomas TDT dentro de cada espacio del apartamento. También tiene su propio clonador por rango de pisos.',
                '<strong>5. Informe (Desglose):</strong> muestra el consolidado automático de materiales totales y porcentaje de avance, listo para exportar a Excel o PDF.'
            ],
            tablas: [
                {
                    titulo: 'Desglose de Columnas en SETS, Vertical, Dispersión e Interior',
                    descripcion: 'Todas las pestañas operativas comparten una estructura uniforme y fácil de leer.',
                    columnas: [
                        {
                            campo: 'Piso / Apartamento / Espacio',
                            queEs: 'Ubicación exacta de la instalación generada automáticamente desde Configuración.',
                            ejemplo: 'Piso 4 | Apto 402 | Sala',
                            comoLeer: 'En Configuración, los sufijos "01, 02" crean automáticamente 401, 402 en el piso 4.'
                        },
                        {
                            campo: 'Equipo / Ítem y Referencia / Valor (dB)',
                            queEs: 'Elemento instalado (ej. Antena UHF, Central Programable, Derivador) y su modelo o valor en dB.',
                            ejemplo: 'Derivador 4 salidas / 16 dB',
                            comoLeer: 'Permite dejar trazabilidad exacta del modelo montado en campo.'
                        },
                        {
                            campo: 'Cable Tipo y Cable (m)',
                            queEs: 'Referencia del cable usado (RG-6, RG-11) y metros reales tendidos.',
                            ejemplo: 'RG-6 | 14.5 m',
                            comoLeer: 'Todos los metros ingresados se suman automáticamente en la pestaña Informe para liquidación de material.'
                        },
                        {
                            campo: 'Conectores / Cargas / Etiquetas',
                            queEs: 'Cantidad de conectores F, resistencias/cargas terminales de 75Ω y marquillas de identificación colocadas.',
                            ejemplo: 'Conectores: 2 | Cargas: 1 | Etiquetas: 2',
                            comoLeer: 'Las cargas de 75Ω se ponen en salidas libres de derivadores o splitters para evitar rebotes de señal.'
                        },
                        {
                            campo: 'Estado (Incluye "No Aplica")',
                            queEs: 'Avance actual de ese punto.',
                            ejemplo: 'Instalado / Pendiente / No Aplica',
                            comoLeer: 'Si un apartamento no lleva cierta toma o un piso es terraza sin aptos, elige "No Aplica": el sistema lo excluye del cálculo de avance para no bajar el porcentaje.'
                        },
                        {
                            campo: 'Observaciones',
                            queEs: 'Novedades encontradas en terreno (ducto obstruido, acceso cerrado, cambio de ruta).',
                            ejemplo: 'Apto cerrado con llave',
                            comoLeer: 'Deja evidencia clara de por qué un punto sigue pendiente.'
                        }
                    ]
                },
                {
                    titulo: 'Tabla de Informe (Consolidado General)',
                    descripcion: 'Resumen automático en la última pestaña para entrega y facturación.',
                    columnas: [
                        {
                            campo: 'Ítem',
                            queEs: 'Material o equipo contabilizado (Cable RG-6, Cable RG-11, Conectores, Cargas, Tomas TDT, Etiquetas).',
                            ejemplo: 'Metros Cable RG-6',
                            comoLeer: 'Lista todos los consumibles registrados en las pestañas anteriores.'
                        },
                        {
                            campo: 'SETS / Vertical / Dispersión / Interior',
                            queEs: 'Subtotales discriminados por cada etapa de la red.',
                            ejemplo: 'SETS: 12 | Vert: 85 | Disp: 640 | Int: 920',
                            comoLeer: 'Permite saber cuánto material se gastó en zonas comunes vs. dentro de apartamentos.'
                        },
                        {
                            campo: 'TOTAL GENERAL',
                            queEs: 'Suma total ejecutada en toda la torre o proyecto.',
                            ejemplo: '1.657 m',
                            comoLeer: 'Dato final para inventario, actas de obra o exportación a Excel/PDF.'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo: Clonar medidas de un piso tipo sin marcar todo como Instalado',
                    escenario: 'Los pisos 3 al 10 tienen exactamente la misma distribución de cable que el Piso 2, pero aún están pendientes de instalar.',
                    pasos: [
                        'Completa el <strong>Piso 2</strong> con los tipos de cable, metros, conectores y etiquetas.',
                        'En el panel de clonación (o pulsando <strong>📋 Clonar este piso</strong> en el Piso 2) elige Destino: <code>Piso 3</code> hasta <code>Piso 10</code>.',
                        'Deja marcados Tipo de cable, Metros y Conectores, pero <strong>DESMARCA "Estado"</strong>.',
                        'Pulsa <strong>Clonar al Rango</strong>.'
                    ],
                    resultado: 'Los pisos 3 al 10 quedan pre-llenados con las cantidades correctas pero conservando su estado Pendiente para ir marcándolos conforme avancen los técnicos.'
                }
            ],
            problemas: [
                {
                    sintoma: 'Al cambiar los sufijos en Configuración parece que no aparecen los nuevos aptos',
                    causa: 'No se aplicó la regeneración de la estructura o faltó guardar/aplicar configuración.',
                    solucion: 'Verifica los sufijos separados por coma (ej. <code>01, 02, 03, 04</code>) y pulsa el botón de aplicar/generar estructura.'
                },
                {
                    sintoma: 'El porcentaje de avance nunca llega al 100% aunque ya terminé todo',
                    causa: 'Quedó algún espacio vacío o apartamento inexistente en estado Pendiente.',
                    solucion: 'Cambia esos puntos inexistentes al estado <strong>No Aplica</strong> para excluirlos del total.'
                }
            ],
            consejos: [
                'Usa "No Aplica" en locales, cuartos técnicos o tipologías de apartamento con menos alcobas.',
                'Guarda en el servidor al terminar cada jornada en obra para respaldar el avance.'
            ]
        },

        {
            slug: 'guia-ritel',
            titulo: 'Guía Completa Norma RITEL (Res. CRC 7930 de 2025)',
            categoria: 'Normativa • Dimensiones & Fórmulas',
            grupo: 'Referencia',
            appUrl: '/sitios',
            appLabel: 'Ver PDFs Oficiales en Sitios',
            icon: 'layers',
            color: '#f97316',
            descripcion: 'Manual práctico de la norma RITEL 2025 en lenguaje simple: dimensiones de gabinetes de piso, PAU, cuartos SETI/SETS/SETU, cámaras, fórmulas de tuberías/bandejas y parámetros TDT.',
            keywords: 'ritel 7930 2025 6771 2022 dimensiones gabinete piso 8 pau caja pau seti sets setu camara entrada enlace canalizacion externa formula tubos bandejas tdt tomas ber mer dbuv certificacion onac',
            proposito: 'Resume en un solo lugar las reglas, medidas mínimas, fórmulas matemáticas y exigencias de Televisión Digital Terrestre (TDT) de la Resolución CRC 7930 de 2025 (que actualiza el RITEL para proyectos que inicien/radiquen licencia o preventa desde el 1 de julio de 2026).',
            pasos: [
                '<strong>1. Punto de entrada (Cámara de Entrada → Canalización Externa):</strong> Los operadores de internet/TV ingresan por la cámara exterior del andén y viajan por tubos de 3" hasta el cuarto técnico.',
                '<strong>2. Cuartos de Equipos (SETI, SETS o SETU):</strong> En el SETI (abajo) llegan los operadores alámbricos; en el SETS (cubierta) van los equipos de antena y cabecera TDT; en conjuntos de casas puede usarse un salón único (SETU).',
                '<strong>3. Canalización de Distribución (Buitrón):</strong> Sube y baja entre el SETI, los <strong>Gabinetes de Piso</strong> y el SETS mediante tubos (máx. 2") o bandejas portacables (alto máx. 8 cm).',
                '<strong>4. Gabinete de Piso → Canalización de Dispersión → Caja de PAU:</strong> En cada piso hay un gabinete cerrado con llave y tomacorriente de 15 A; de ahí salen mínimo <strong>2 tubos de ¾"</strong> hacia la <strong>Caja de PAU</strong> dentro de cada vivienda.',
                '<strong>5. Red Interna de Usuario y TDT:</strong> Desde la Caja de PAU salen los ductos hacia las <strong>Cajas de Toma de Usuario</strong> (incluyendo las tomas TDT con señal entre <strong>47 y 70 dBµV</strong>).',
                '<strong>6. Certificación Plena ONAC:</strong> Para entregar el inmueble se requieren Formatos 1, 2, 3 y 4 + Informe de Site Survey.'
            ],
            tablas: [
                {
                    titulo: 'Tabla 1: Dimensiones Mínimas de Gabinetes de Piso, Cajas PAU, Tomas y Cámaras',
                    descripcion: 'Medidas internas mínimas exigidas por la Resolución CRC 7930 de 2025 (en milímetros).',
                    columnas: [
                        {
                            campo: 'Gabinete de Piso (Hasta 4 PAUs)',
                            queEs: 'Armario en pasillo de piso que conecta la vertical con hasta 4 viviendas.',
                            ejemplo: '500 × 700 × 200 mm (Ancho × Alto × Prof.)',
                            comoLeer: 'Debe llevar puerta con llave y tomacorriente doble mínimo de 15 A. Si el muro no da 20 cm, se apoya en pedestal de 10 o 15 cm.'
                        },
                        {
                            campo: 'Gabinete de Piso (5 a 8 PAUs)',
                            queEs: 'Armario para pisos con 5, 6, 7 u 8 apartamentos/PAUs.',
                            ejemplo: '550 × 1000 × 200 mm (Ancho × Alto × Prof.)',
                            comoLeer: 'Es la medida exacta exigida para un piso de 8 PAUs. Si hay más de 8 PAUs, se instalan varios gabinetes o uno único cuya área (Ancho × Alto) sea ≥ a la suma.'
                        },
                        {
                            campo: 'Gabinete en Edificios > 20 Pisos / Complementario TDT',
                            queEs: 'Gabinete de nivel para torres altas (>20 pisos) y caja aparte para amplificadores TDT.',
                            ejemplo: '>20 pisos: 550 × 2000 × 200 mm | Amplif. TDT: 450 × 450 × 150 mm',
                            comoLeer: 'Está prohibido meter amplificadores TDT dentro del gabinete de piso: deben ir en gabinete complementario al lado.'
                        },
                        {
                            campo: 'Caja de PAU (Sin / Con Tomacorriente Interno)',
                            queEs: 'Caja central dentro de cada vivienda donde entra la dispersión y sale la red interna.',
                            ejemplo: '300 × 300 × 60 mm (o 300 × 500 × 60 mm con toma interna)',
                            comoLeer: 'Se instala entre 200 mm y 2300 mm del suelo, con tomacorriente doble a máximo 500 mm. En uso mixto sin divisiones: 1 PAU cada 100 m².'
                        },
                        {
                            campo: 'Cajas de Toma de Usuario y Cajas de Paso',
                            queEs: 'Cajas empotradas para tomas TV/Datos y cajas de paso en tramos rectos.',
                            ejemplo: 'Toma metálica: 101×101×47,6 mm | No metálica: 97×97×41 mm | Paso: ≥100×100 mm',
                            comoLeer: 'Las cajas de paso solo se instalan en tramos rectos (nunca reemplazan curvas). Cada caja de toma lleva enchufe a máx. 500 mm.'
                        },
                        {
                            campo: 'Cámara de Entrada y Cámara de Enlace',
                            queEs: 'Cámaras subterráneas para ingreso de operadores y empalme de ductos (prohibido meter equipos o reservas).',
                            ejemplo: 'Entrada peatonal: 600×600×500 mm | Vehicular: 800×1200×1200 mm | Enlace doble giro: 800×600×500 mm',
                            comoLeer: 'Llevan drenaje mínimo de 20×20 cm, marco metálico y placa de identificación de 100×50 mm.'
                        }
                    ]
                },
                {
                    titulo: 'Tabla 2: Dimensiones de Salones de Equipos (SETI, SETS y SETU) y Canalización Externa',
                    descripcion: 'Medidas mínimas según la cantidad total de cajas de PAU del proyecto (Tablas 1, 2 y 3 de Res. 7930/2025).',
                    columnas: [
                        {
                            campo: 'SETI y SETS (Hasta 60 PAUs)',
                            queEs: 'Salón o gabinete inferior (operadores cableados) y superior (TDT/inalámbricos).',
                            ejemplo: '2000 × 1000 × 500 mm (Alto × Ancho × Prof.)',
                            comoLeer: 'Igual dimensión si es cuarto o gabinete. Puerta metálica mín. 900×2000 mm abriendo hacia afuera con persiana.'
                        },
                        {
                            campo: 'SETI y SETS (61 a 90 PAUs / > 90 PAUs)',
                            queEs: 'Salones para edificios medianos y grandes.',
                            ejemplo: '61–90 PAU: 2000×1500×500 mm | >90 PAU: 2000×2000×500 mm',
                            comoLeer: 'En salones de 2000×1500 mm se permiten puertas de 2 alas de 750 mm c/u. Distancia mín. 2 m de transformadores, ascensores o AA.'
                        },
                        {
                            campo: 'SETU — Salón Único (Hasta 60 / 61–120 / >120 PAUs)',
                            queEs: 'Salón único sobre nivel del suelo (típico de conjuntos de casas o proyectos unificados).',
                            ejemplo: '≤60: 2000×1500×1000 | 61–120: 2000×2000×1000 | >120: 2000×2500×1000 mm',
                            comoLeer: 'Requiere mín. 4 tomacorrientes 15 A con polo a tierra (SETI: mín. 2; SETS: mín. 2 adicionales para cabecera), 300 lux y escalerilla ≥10 cm.'
                        },
                        {
                            campo: 'Canalización Externa (Tubos de 3")',
                            queEs: 'Ductos subterráneos exclusivos desde la cámara de entrada hasta la copropiedad.',
                            ejemplo: '≤50 PAU: 2 tubos | 50–300 PAU: 3 tubos | >300 PAU: 4 tubos (Ø 3")',
                            comoLeer: 'Radio mínimo de curvatura 500 mm. La canalización de enlace superior (SETS a antenas) lleva mín. 2 ductos de 1½" o canaleta 6000 mm².'
                        }
                    ]
                },
                {
                    titulo: 'Tabla 3: Fórmulas Oficiales de Capacidad, Tuberías y Bandejas RITEL',
                    descripcion: 'Ecuaciones normativas usadas por la Calculadora de Tubos SCITIC.',
                    columnas: [
                        {
                            campo: 'Capacidad Subida SETI (Distribución)',
                            queEs: 'Número y calibre de cables proyectados desde el SETI hacia los gabinetes de piso.',
                            ejemplo: '(3 × Ø6,75 mm) + (1 × Ø3,7 mm + 1 × Ø6,75 mm) × N° PAUs',
                            comoLeer: 'Reserva espacio para 6 proveedores concurrentes en la copropiedad y 3 por vivienda.'
                        },
                        {
                            campo: 'Capacidad Bajada SETS (Distribución)',
                            queEs: 'Cables proyectados desde cubierta/SETS hacia los gabinetes de piso.',
                            ejemplo: '(10 × Ø6,75 mm) + (1 × Ø3,7 mm) × N° PAUs',
                            comoLeer: 'SETI y SETS pueden compartir tubería/bandeja sumando sus áreas. En SETU se suman ambas capacidades.'
                        },
                        {
                            campo: 'Capacidad Dispersión e Interna de Usuario',
                            queEs: 'Cables desde gabinete de piso al PAU y desde el PAU a cada toma.',
                            ejemplo: 'Dispersión: (2×Ø3,7 + 2×Ø6,75 mm) × PAUs | Interna: (2×Ø6,6 mm) × N° Tomas',
                            comoLeer: 'A cada vivienda llegan mínimo 2 tubos de ¾" hasta la caja de PAU.'
                        },
                        {
                            campo: 'Fórmula Cantidad de Tubos',
                            queEs: 'Cálculo de tubos físicos (máx. 2" en distribución/dispersión), redondeado al entero superior.',
                            ejemplo: 'Tubos = Suma(Área circular cables) / [Área tubo × (1 - 0,15 × Curvas) × 0,5]',
                            comoLeer: 'Cada curva > 60° descuenta 15% de capacidad. Máximo 2 curvas de 90° entre cajas de paso; radio mínimo 85 mm.'
                        },
                        {
                            campo: 'Fórmula Bandejas / Canaletas Portacables',
                            queEs: 'Área interna requerida cuando se usa bandeja o canaleta en lugar de tubería.',
                            ejemplo: 'Área bandeja = Suma(Área cuadrada cables) × 2',
                            comoLeer: 'Cada cable se toma como un cuadrado de lado = diámetro. Altura máx. bandeja: 8 cm (distribución/dispersión) y 5 cm (interna).'
                        }
                    ]
                },
                {
                    titulo: 'Tabla 4: Requisitos Técnicos de la Red TDT (Televisión Digital Terrestre)',
                    descripcion: 'Parámetros obligatorios de señal, tomas y garantías en la norma RITEL 2025.',
                    columnas: [
                        {
                            campo: 'Calidad de Señal en Toma de Usuario',
                            queEs: 'Valores medidos en el conector F hembra de 75 Ω (canales 14 al 51, excluyendo 52 al 69).',
                            ejemplo: 'Nivel: 47–70 dBµV (470–698 MHz) | MER ≥ 21 dB | BER ≤ 10⁻⁷ (LDPC)',
                            comoLeer: 'Margen de enlace LKM ≥ 3 dB (con MER ≥ 26 dB en cabecera). Se permite muestreo NTC 2859-1 en certificación.'
                        },
                        {
                            campo: 'Cantidad Mínima de Tomas TDT por Vivienda',
                            queEs: 'Número de tomas según el valor de la vivienda (priorizando sala-comedor y alcoba principal).',
                            ejemplo: 'VIS: 1 c/4 espacios | >VIS–500 SMMLV: 1 c/3 (sin cocina) | >500 SMMLV: 1 c/2',
                            comoLeer: 'Además 1 toma TDT obligatoria en cada salón comunal. En casas de 2+ pisos: mín. 1 toma por piso.'
                        },
                        {
                            campo: 'Cajas de Toma Totales (Datos + TDT) y Garantía',
                            queEs: 'Total de cajas empotradas por vivienda y soporte posventa del constructor.',
                            ejemplo: 'Garantía TDT: 6 meses (constructor) | Equipos activos: 1 año (proveedor)',
                            comoLeer: 'Prohibido usar la infraestructura RITEL para citofonía. Todo cable debe ir etiquetado en PAU y toma.'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo 1: Elegir el gabinete de piso para un edificio de 8 apartamentos por piso',
                    escenario: 'Un piso típico tiene exactamente 8 apartamentos (8 cajas de PAU).',
                    pasos: [
                        'Consulta la <strong>Tabla 4</strong> de la norma (rango de 5 a 8 cajas de PAU).',
                        'Dimensiona un gabinete de piso mínimo de <code>550 mm (ancho) × 1000 mm (alto) × 200 mm (profundidad)</code>.',
                        'Verifica que incluya puerta con llave, tomacorriente doble de 15 A y que de allí salgan mínimo 2 tubos de ¾" hacia la Caja de PAU de cada apartamento.'
                    ],
                    resultado: 'Cumple 100% con el numeral 2.2.7 de la Resolución CRC 7930 de 2025.'
                },
                {
                    titulo: 'Ejemplo 2: Cuántas tomas TDT lleva un apartamento No VIS (hasta 500 SMMLV) de 6 espacios',
                    escenario: 'El apartamento tiene Sala-Comedor, Estudio, 3 Alcobas y Cocina (se excluye la cocina para el conteo: 5 espacios).',
                    pasos: [
                        'Para rango > VIS hasta 500 SMMLV se exige 1 toma TDT por cada 3 espacios habitacionales (sin cocina).',
                        'Se priorizan <strong>Sala-Comedor</strong> y <strong>Habitación Principal</strong> (2 tomas).'
                    ],
                    resultado: 'Mínimo 2 tomas de TV TDT con señal entre 47 y 70 dBµV.'
                }
            ],
            problemas: [
                {
                    sintoma: 'El muro del pasillo solo tiene 12 cm y no cabe un gabinete de 20 cm de fondo',
                    causa: 'Muchos muros divisorios no tienen 200 mm de espesor.',
                    solucion: 'La norma permite instalar el gabinete sobre un <strong>pedestal de 10 cm o 15 cm</strong> o en montaje superficial cumpliendo los 200 mm de profundidad útil.'
                },
                {
                    sintoma: 'Quieren pasar el cableado de citofonía por los tubos de RITEL',
                    causa: 'Confusión común en obra para ahorrar tubería.',
                    solucion: 'El numeral 2.1 (ítem 13) lo prohíbe expresamente: la infraestructura RITEL es exclusiva para telecomunicaciones y TDT; la citofonía debe ir por su propia canalización.'
                }
            ],
            consejos: [
                'Antes de iniciar obra, radica o consulta la cobertura TDT ante el MinTIC y conserva la respuesta para la inspección ONAC.',
                'Usa nuestra Calculadora de Tubos RITEL para aplicar automáticamente las fórmulas de capacidad de SETI, SETS, curvas >60° y bandejas.'
            ]
        },

        {
            slug: 'glosario',
            titulo: 'Glosario para Principiantes y Sitios de Interés',
            categoria: 'Referencia • Conceptos y Enlaces',
            grupo: 'Referencia',
            appUrl: '/sitios',
            appLabel: 'Abrir Sitios de Interés',
            icon: 'info',
            color: '#f59e0b',
            descripcion: 'Diccionario en palabras sencillas de todas las siglas técnicas (RITEL, PAU, SETI, SETS, dBµV, dBm, NAP, G.657, CNC) y guía de enlaces normativos.',
            keywords: 'glosario diccionario significado siglas ritel pau seti sets setu dbuv dbm nap odf edfa micro nodo rg6 rg11 cnc area at curvas carga terminal 75 sitios interes crc',
            proposito: 'Si es tu primera vez trabajando en proyectos de telecomunicaciones RITEL o TDT, este glosario traduce cada sigla técnica al español cotidiano y te explica dónde consultar las normas y catálogos oficiales en la sección Sitios de Interés.',
            pasos: [
                'Usa la tabla de abajo como diccionario rápido cada vez que veas una sigla en los formularios o tablas.',
                'También puedes preguntarle directamente al <strong>Asistente SCITIC</strong> (botón de chat abajo a la derecha), por ejemplo: <em>"¿Qué es PAU?"</em> o <em>"¿Qué significa dBµV?"</em>.',
                'Para abrir los documentos oficiales (Norma RITEL 2025, resoluciones CRC, mapa de cobertura TDT y catálogos de fabricantes), entra a <strong>Sitios de Interés</strong> en <code>/sitios</code>.'
            ],
            tablas: [
                {
                    titulo: 'Diccionario Técnico en Lenguaje Simple',
                    descripcion: 'Términos de canalizaciones, radiofrecuencia TDT y fibra óptica explicados sin rodeos.',
                    columnas: [
                        {
                            campo: 'RITEL',
                            queEs: 'Reglamento Interno de Telecomunicaciones en Colombia. Define cómo deben construirse los ductos y redes de TV/Internet en edificios y conjuntos nuevos.',
                            ejemplo: 'Norma RITEL 2025 (CRC)',
                            comoLeer: 'Es el reglamento obligatorio que respalda todas las calculadoras de SCITIC.'
                        },
                        {
                            campo: 'PAU (Punto de Acceso al Usuario)',
                            queEs: 'En palabras simples: cada apartamento, casa o local comercial que recibe telecomunicaciones.',
                            ejemplo: 'Torre de 40 aptos = 40 PAUs',
                            comoLeer: 'Cuando la calculadora pide "PAUs Nivel", te pregunta cuántos apartamentos hay en ese piso.'
                        },
                        {
                            campo: 'SETI / SETS / SETU',
                            queEs: 'Salones técnicos del edificio: SETI (Inferior, abajo, donde llegan operadores de internet), SETS (Superior, terraza, equipos de antena TDT), SETU (Único, en parcelaciones de casas).',
                            ejemplo: 'SETI en Sótano 1, SETS en Cubierta',
                            comoLeer: 'Los tubos hacia SETI llevan los servicios desde abajo; los tubos hacia SETS suben a la antena en la terraza.'
                        },
                        {
                            campo: 'CNC Cables y Área (AT)',
                            queEs: 'CNC es el espacio total que ocupan los cables juntos; Área (AT) es el espacio útil disponible dentro de un tubo.',
                            ejemplo: 'CNC 900 mm² vs AT 1.963 mm²',
                            comoLeer: 'Si CNC es menor que AT, todo cabe en 1 tubo. Si CNC es mayor, se divide para saber cuántos tubos físicos se necesitan.'
                        },
                        {
                            campo: 'dB, dBµV y dBm',
                            queEs: 'Unidades de medida de señal. dB mide cuánto se gana o se pierde; dBµV mide señal eléctrica en cable coaxial (TDT); dBm mide potencia de luz en fibra óptica.',
                            ejemplo: 'Coaxial: 47–70 dBµV | Fibra: -15 a +4 dBm',
                            comoLeer: 'Son escalas distintas: nunca mezcles dBµV (cable coaxial) con dBm (fibra óptica).'
                        },
                        {
                            campo: 'Derivador vs. Splitter (Repartidor)',
                            queEs: 'Un Derivador saca una muestra de señal para un piso y deja seguir la línea principal hacia abajo. Un Splitter divide la señal por igual entre varias salidas (ej. 2, 4 u 8).',
                            ejemplo: 'Derivador de piso 16 dB + Splitter apto 4 salidas',
                            comoLeer: 'En verticales de edificios se usan derivadores en el buitrón y splitters para repartir dentro del pasillo o apartamento.'
                        },
                        {
                            campo: 'RG-11 y RG-6',
                            queEs: 'Dos grosores de cable coaxial. El RG-11 es grueso y pierde poca señal (para tramos largos/troncales); el RG-6 es más delgado y flexible (para bajar a apartamentos).',
                            ejemplo: 'RG-11 en cubierta, RG-6 dentro de aptos',
                            comoLeer: 'Si un proyecto pierde mucha señal en distancias largas, cambiar el tramo troncal a RG-11 suele resolverlo.'
                        },
                        {
                            campo: 'Carga Terminal 75Ω',
                            queEs: 'Tapón con resistencia eléctrica que se enrosca en cualquier salida libre sin uso de un derivador o splitter.',
                            ejemplo: '1 carga en derivador terminal',
                            comoLeer: 'Evita que la señal rebote y cause interferencias o pixelación en los televisores.'
                        },
                        {
                            campo: 'Caja NAP, ODF, EDFA y Micro-Nodo',
                            queEs: 'Partes de red de fibra: ODF (organizador en oficina/cabecera), EDFA (amplificador óptico), Caja NAP (caja en poste/cámara con splitter), Micro-Nodo (conversor de fibra a coaxial dentro de la casa).',
                            ejemplo: 'EDFA → ODF → Troncal → Caja NAP → Drop → Micro-Nodo',
                            comoLeer: 'Es el camino completo que sigue la señal desde la cabecera hasta el televisor de la casa.'
                        },
                        {
                            campo: 'Cable Drop G.657',
                            queEs: 'Cable delgado de fibra óptica diseñado para doblarse con facilidad al entrar desde el poste/cámara hasta la vivienda.',
                            ejemplo: 'Drop 2 hilos (2H) de 35 metros',
                            comoLeer: 'Se mide desde cada Caja NAP hasta el Micro-Nodo de cada casa.'
                        }
                    ]
                },
                {
                    titulo: 'Recursos Disponibles en Sitios de Interés (/sitios)',
                    descripcion: 'Enlaces verificados incluidos dentro de la plataforma para consulta rápida.',
                    columnas: [
                        {
                            campo: 'Normatividad CRC y RITEL',
                            queEs: 'PDFs oficiales de la Norma RITEL 2025, Resolución CRC 6771 de 2022 y Resolución CRC 5993 de 2020.',
                            ejemplo: 'Consulta de artículos y tablas legales',
                            comoLeer: 'Úsalos cuando una interventoría o constructora te pida el soporte normativo oficial.'
                        },
                        {
                            campo: 'TDT Para Todos — Cobertura',
                            queEs: 'Mapa oficial de cobertura y canales TDT disponibles por municipio en Colombia.',
                            ejemplo: 'Verificar orientación de antena',
                            comoLeer: 'Ayuda a saber hacia dónde apuntar la antena en cubierta y qué canales hay en la zona.'
                        },
                        {
                            campo: 'Catálogos de Fabricantes',
                            queEs: 'Accesos directos a Tecnesya, Riverline, Johansson y Televés.',
                            ejemplo: 'Hojas técnicas de derivadores y centrales',
                            comoLeer: 'Consulta ahí las pérdidas exactas de un modelo comercial para meterlas en la calculadora.'
                        }
                    ]
                }
            ],
            ejemplos: [
                {
                    titulo: 'Ejemplo: Cómo verificar un equipo comercial antes de calcular pérdidas',
                    escenario: 'Vas a usar un derivador marca Televés o Tecnesya en un edificio nuevo y no sabes sus dB de derivación y paso.',
                    pasos: [
                        'Entra a <strong>Sitios de Interés</strong> (<code>/sitios</code>) y abre el catálogo del fabricante.',
                        'Busca la hoja técnica (datasheet) del derivador para la banda UHF (470–698 MHz).',
                        'Ingresa esos valores reales de <strong>Derivación (dB)</strong> y <strong>Paso (dB)</strong> en la Calculadora de Pérdidas TDT Coaxial.'
                    ],
                    resultado: 'Tu simulación coincidirá con las mediciones reales que hará el medidor de campo al entregar la obra.'
                }
            ],
            problemas: [
                {
                    sintoma: 'Confundo dBµV con dBm al comparar fibra y coaxial',
                    causa: 'Ambos usan "dB", pero miden fenómenos distintos.',
                    solucion: 'Recuerda: Coaxial TDT siempre se evalúa en <code>dBµV</code> (positivos, entre 47 y 70); Fibra Óptica siempre en <code>dBm</code> (normalmente negativos, entre -15 y +4).'
                }
            ],
            consejos: [
                'Si no entiendes un término mientras trabajas en una tabla, abre el Asistente SCITIC y escríbelo tal cual lo ves en la columna.'
            ]
        }
    ];
})(window);
