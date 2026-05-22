import { useState, useMemo, useEffect, useRef, useCallback } from "react";

const DINAMICAS = [
  {
    id: 1, titulo: "Respiración Consciente", seccion: "Presencia y atención plena", duracion: "20–30", tipo: "Meditación", nivel: "Todos", energia: "Calmante",
    descripcion: "Práctica de anclaje al momento presente a través de la respiración consciente y guiada.",
    objetivo: "Cultivar la atención plena usando la respiración como ancla al momento presente, reduciendo el ruido mental y favoreciendo la calma interior.",
    fases: [
      { nombre: "Preparación", tiempo: "3 min", desc: "Invita al grupo a sentarse o recostarse cómodamente. Pide que cierren los ojos y simplemente observen cómo están llegando." },
      { nombre: "Exploración", tiempo: "12–20 min", desc: "Guía la atención hacia la respiración natural — sin modificarla. Observar la entrada y salida del aire, las pausas entre inhalación y exhalación." },
      { nombre: "Integración", tiempo: "5 min", desc: "Invita a regresar lentamente al espacio. Compartir una palabra que describe cómo se sienten ahora." },
    ],
    frases: ["Observa tu respiración sin intentar cambiarla.", "Cada respiración es un nuevo comienzo.", "Deja que el cuerpo respire — tú solo observa."],
    recomendaciones: ["Esta dinámica es ideal como apertura de cualquier retiro o jornada — centra al grupo antes de otras actividades.", "Si alguien se distrae, recuérdale suavemente que vuelva a la respiración sin juzgarse.", "Habla más lento de lo que crees necesario — el silencio es parte de la práctica."],
    materiales: ["Cojines o esterillas", "Música suave o silencio"]
  },
  {
    id: 2, titulo: "Escaneo Corporal", seccion: "Presencia y atención plena", duracion: "25–35", tipo: "Meditación", nivel: "Todos", energia: "Relajante",
    descripcion: "Recorrido de atención por todo el cuerpo para liberar tensión y cultivar presencia.",
    objetivo: "Desarrollar la conexión mente-cuerpo a través de un recorrido de atención consciente que libera tensión física y emocional acumulada.",
    fases: [
      { nombre: "Llegada", tiempo: "3 min", desc: "Invita a recostarse y cerrar los ojos. Unas respiraciones profundas para soltar el día." },
      { nombre: "Recorrido", tiempo: "18–25 min", desc: "Guía la atención desde los pies hasta la cabeza, zona por zona. En cada área: observar, respirar, soltar." },
      { nombre: "Cierre", tiempo: "4 min", desc: "Movimientos suaves para despertar el cuerpo. Regresar al espacio con calma." },
    ],
    frases: ["Lleva tu atención a los pies — sin juzgar lo que encuentres.", "Respira hacia esa zona y observa qué se libera.", "Tu cuerpo sabe exactamente qué necesita — solo escucha."],
    recomendaciones: ["Habla con voz suave y pausada — el tono comunica tanto como las palabras.", "Permite silencios largos entre zonas del cuerpo.", "Funciona muy bien antes de dinámicas de profundidad emocional."],
    materiales: ["Esterillas o colchonetas", "Música suave instrumental", "Mantas opcionales"]
  },
  {
    id: 3, titulo: "Meditación Caminando", seccion: "Presencia y atención plena", duracion: "30–45", tipo: "Movimiento", nivel: "Todos", energia: "Activa",
    descripcion: "Práctica de mindfulness en movimiento, sincronizando paso y respiración en silencio.",
    objetivo: "Cultivar la presencia consciente a través del movimiento lento y deliberado, llevando la meditación fuera del cojín y al cuerpo en acción.",
    fases: [
      { nombre: "Instrucción", tiempo: "5 min", desc: "Explica la práctica: caminar muy lentamente en silencio, sincronizando cada paso con la respiración." },
      { nombre: "Caminata", tiempo: "20–30 min", desc: "El grupo camina en silencio — individual o en fila. Atención en los pies, el contacto con el suelo, el ritmo." },
      { nombre: "Pausa y compartir", tiempo: "5–8 min", desc: "Detenerse. Una respiración colectiva. Quienes deseen comparten qué observaron." },
    ],
    frases: ["Cada paso es una oportunidad de llegar aquí.", "Observa el contacto de tus pies con la tierra.", "Camina como si fuera la primera vez que lo haces."],
    recomendaciones: ["Si es al aire libre, la experiencia se amplifica enormemente.", "Recuerda que no hay destino — el camino es la práctica.", "Personas con dificultades físicas pueden hacerlo sentadas, moviendo las manos conscientemente."],
    materiales: ["Espacio al aire libre o interior amplio", "Silencio o sonidos naturales"]
  },
  {
    id: 4, titulo: "Observación sin Juicio", seccion: "Presencia y atención plena", duracion: "20–30", tipo: "Reflexión", nivel: "Todos", energia: "Quieta",
    descripcion: "Práctica de observar pensamientos y emociones sin identificarse con ellos.",
    objetivo: "Desarrollar la capacidad de observar el propio flujo mental y emocional desde una perspectiva más amplia, sin reactividad ni autocrítica.",
    fases: [
      { nombre: "Apertura", tiempo: "4 min", desc: "Siéntate cómodamente. Cierra los ojos. Observa qué hay en la mente ahora — sin intentar cambiarlo." },
      { nombre: "Práctica", tiempo: "15–20 min", desc: "Los pensamientos son como nubes que pasan. Obsérvalos llegar y marcharse sin seguirlos. Si te enganchas, simplemente nótalo y regresa." },
      { nombre: "Reflexión", tiempo: "5 min", desc: "¿Qué tipo de pensamientos aparecieron más? ¿Qué fue más difícil — observar o no seguir?" },
    ],
    frases: ["Tú no eres tus pensamientos — eres quien los observa.", "Observar sin juzgar ya es una práctica poderosa.", "Deja que los pensamientos pasen como nubes en el cielo."],
    recomendaciones: ["Es normal que la mente esté muy activa al principio — eso no es 'hacerlo mal'.", "Usa la metáfora del cielo y las nubes para quienes tengan dificultades.", "Esta dinámica prepara muy bien el terreno para trabajo emocional más profundo."],
    materiales: ["Cojines", "Silencio total o música muy suave"]
  },
  {
    id: 5, titulo: "Escucha Activa Profunda", seccion: "Conexión y empatía", duracion: "40–50", tipo: "Parejas", nivel: "Todos", energia: "Vincular",
    descripcion: "Práctica de escucha sin interrumpir para profundizar la conexión y la empatía.",
    objetivo: "Experimentar la diferencia entre oír y escuchar de verdad — creando un espacio donde el otro se siente genuinamente visto y acompañado.",
    fases: [
      { nombre: "Instrucción", tiempo: "5 min", desc: "Forma parejas. Explica las reglas: quien escucha no interrumpe, no aconseja, no comparte su historia. Solo está presente." },
      { nombre: "Ronda 1", tiempo: "10–12 min", desc: "Persona A habla sobre algo que le importa. Persona B escucha en silencio total, con atención plena." },
      { nombre: "Ronda 2", tiempo: "10–12 min", desc: "Cambio de roles. Persona B habla, Persona A escucha." },
      { nombre: "Reflexión grupal", tiempo: "10 min", desc: "¿Cómo se sintió ser escuchado así? ¿Y escuchar sin intervenir? ¿Qué fue más difícil?" },
    ],
    frases: ["Escuchar es un acto de amor.", "La presencia plena es el regalo más valioso que puedes ofrecer.", "Escuchar sin arreglar es una habilidad que transforma relaciones."],
    recomendaciones: ["Recuerda la regla de oro: sin aconsejar, sin minimizar, sin desviar hacia la propia historia.", "Forma parejas con personas que no se conozcan mucho — la conexión suele ser más profunda.", "Ten pañuelos disponibles — sentirse escuchado de verdad puede despertar emociones intensas."],
    materiales: ["Espacio en parejas", "Silencio o música muy suave de fondo"]
  },
  {
    id: 6, titulo: "Espejo Emocional", seccion: "Conexión y empatía", duracion: "30–40", tipo: "Parejas", nivel: "Intermedio", energia: "Expresiva",
    descripcion: "Una persona expresa una emoción con el cuerpo, la otra la refleja como espejo consciente.",
    objetivo: "Desarrollar la empatía corporal y la capacidad de resonar con el estado emocional del otro sin perder la propia presencia.",
    fases: [
      { nombre: "Demostración", tiempo: "5 min", desc: "Demuestra tú mismo la práctica con un voluntario antes de comenzar." },
      { nombre: "Práctica", tiempo: "20–25 min", desc: "Persona A expresa una emoción o estado con su cuerpo (sin palabras). Persona B la refleja como espejo. Luego invierten." },
      { nombre: "Compartir", tiempo: "8 min", desc: "¿Cómo se sintió ser reflejado? ¿Qué notaron en el cuerpo del otro que no habían visto antes?" },
    ],
    frases: ["El cuerpo habla un lenguaje que la mente no siempre entiende.", "Reflejar es un acto de reconocimiento profundo.", "Ver tu emoción en el otro te permite verla también en ti."],
    recomendaciones: ["Inicia con emociones simples (calma, alegría) antes de pasar a emociones más complejas.", "Observa si alguien se siente incómodo con el contacto visual — es válido adaptarlo.", "Esta dinámica requiere un mínimo de confianza grupal previa."],
    materiales: ["Espacio amplio", "Música suave opcional"]
  },
  {
    id: 7, titulo: "Carta al Otro", seccion: "Conexión y empatía", duracion: "45–60", tipo: "Escritura", nivel: "Todos", energia: "Reflexiva",
    descripcion: "Escribir una carta de gratitud, perdón o reconocimiento a una persona significativa.",
    objetivo: "Cultivar la gratitud y el reconocimiento hacia personas significativas, procesando vínculos afectivos a través de la escritura consciente.",
    fases: [
      { nombre: "Elección", tiempo: "5 min", desc: "Invita a pensar en una persona importante — viva o fallecida, presente o distante — a quien quisieran decirle algo." },
      { nombre: "Escritura", tiempo: "25–35 min", desc: "Cada participante escribe su carta en silencio. Sin estructura impuesta — solo lo que emerge." },
      { nombre: "Lectura opcional", tiempo: "10–15 min", desc: "Quienes lo deseen pueden leer su carta en voz alta o compartir lo que escribieron." },
    ],
    frases: ["Hay cosas que no sabemos que necesitamos decir hasta que empezamos a escribirlas.", "Esta carta no necesita ser enviada para tener efecto.", "La gratitud expresada es gratitud que crece."],
    recomendaciones: ["Aclara al inicio que nadie estará obligado a compartir — eso reduce la inhibición.", "Si alguien no sabe a quién escribirle, puede escribir a sí mismo.", "Ten pañuelos disponibles — esta dinámica suele despertar emociones relacionadas con duelos y relaciones no resueltas."],
    materiales: ["Papel y bolígrafos", "Música suave de fondo", "Pañuelos"]
  },
  {
    id: 8, titulo: "Círculo de Reconocimiento", seccion: "Conexión y empatía", duracion: "40–50", tipo: "Grupal", nivel: "Todos", energia: "Amorosa",
    descripcion: "Cada persona recibe palabras de reconocimiento auténtico de los demás integrantes.",
    objetivo: "Crear una experiencia de ser visto y valorado genuinamente por el grupo, fortaleciendo la autoestima y la conexión colectiva.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Siéntense en círculo. Explica que una persona a la vez recibirá palabras de los demás — sin halagos vacíos, sino reconocimientos auténticos." },
      { nombre: "Rondas", tiempo: "30–40 min", desc: "Cada persona se sienta en el centro. El resto del grupo ofrece una observación genuina sobre algo que han notado, admirado o sentido en esa persona." },
      { nombre: "Cierre", tiempo: "5 min", desc: "Una respiración colectiva de gratitud por el espacio creado." },
    ],
    frases: ["Reconocer al otro también es reconocerse uno mismo.", "Hay cosas en nosotros que solo los demás pueden ver.", "El reconocimiento auténtico no necesita adornos — solo honestidad."],
    recomendaciones: ["Modela el tipo de reconocimiento que buscas — específico, honesto, personal.", "Cuida que todos reciban tiempo equitativo.", "Esta dinámica es poderosa para el cierre del retiro — consolida los vínculos creados."],
    materiales: ["Espacio en círculo", "Vela central como foco", "Pañuelos disponibles"]
  },
  {
    id: 9, titulo: "El Río de la Vida", seccion: "Sanación emocional", duracion: "60–75", tipo: "Escritura", nivel: "Profundo", energia: "Integradora",
    descripcion: "Mapa visual de la propia historia emocional, identificando momentos clave de transformación.",
    objetivo: "Crear un mapa biográfico que permita reconocer los patrones, los momentos de quiebre y los recursos internos que han dado forma a la propia historia.",
    fases: [
      { nombre: "Instrucción", tiempo: "8 min", desc: "Distribuye papel grande. Explica: dibujar una línea que representa tu vida como un río — con sus remansos, cascadas, afluentes y obstáculos." },
      { nombre: "Creación", tiempo: "35–40 min", desc: "En silencio, cada persona dibuja y anota su río. Pueden usar colores, símbolos, palabras o imágenes." },
      { nombre: "Compartir", tiempo: "15–20 min", desc: "En parejas o grupo pequeño, cada persona comparte su río. No se interpreta — solo se escucha." },
    ],
    frases: ["Tu historia no te define — pero te ha dado forma.", "Los momentos más difíciles suelen ser los que más nos transformaron.", "El río siempre sigue fluyendo — incluso cuando parece detenido."],
    recomendaciones: ["No hay una forma correcta de hacerlo — el río puede ser abstracto o muy detallado.", "Permite que quienes no quieran compartir, no lo hagan.", "Esta dinámica puede despertar recuerdos difíciles — ten un espacio de contención disponible."],
    materiales: ["Papel grande (A2 o similar)", "Lápices de colores variados", "Música suave instrumental", "Pañuelos"]
  },
  {
    id: 10, titulo: "Carta a tu Niño Interior", seccion: "Sanación emocional", duracion: "50–60", tipo: "Escritura", nivel: "Profundo", energia: "Sanadora",
    descripcion: "Escritura de una carta amorosa hacia la versión más joven de uno mismo.",
    objetivo: "Sanar heridas de la infancia a través del diálogo escrito entre el yo adulto y el niño interior, cultivando la autocompasión y la integración emocional.",
    fases: [
      { nombre: "Meditación de entrada", tiempo: "10 min", desc: "Guía una visualización suave hacia la infancia — recordar un lugar, una edad, cómo se sentía el cuerpo de niño." },
      { nombre: "Escritura", tiempo: "25–30 min", desc: "Escribir una carta al niño interior — desde el adulto compasivo de hoy. Sin estructura impuesta." },
      { nombre: "Lectura y cierre", tiempo: "10–15 min", desc: "Quien lo desee lee su carta. Cierre con una respiración colectiva de amor propio." },
    ],
    frases: ["Tu niño interior todavía está ahí — esperando ser visto.", "Escríbele lo que necesitabas escuchar entonces.", "El adulto que eres hoy puede darle al niño lo que el niño no recibió."],
    recomendaciones: ["Esta es una de las dinámicas más movilizadoras — prepara el espacio con especial cuidado.", "Permite que la emoción fluya sin intentar acelerar el proceso.", "No uses esta dinámica en los primeros momentos del retiro — requiere un nivel de apertura y confianza previo."],
    materiales: ["Papel y bolígrafos", "Música suave instrumental", "Pañuelos", "Iluminación cálida y tenue"]
  },
  {
    id: 11, titulo: "La Silla Vacía", seccion: "Sanación emocional", duracion: "45–60", tipo: "Individual", nivel: "Profundo", energia: "Liberadora",
    descripcion: "Diálogo simbólico con una persona o parte de uno mismo a través de una silla vacía.",
    objetivo: "Facilitar la expresión de emociones no dichas y el diálogo interno a través de la técnica gestáltica de la silla vacía.",
    fases: [
      { nombre: "Preparación del espacio", tiempo: "5 min", desc: "Coloca dos sillas frente a frente. Presenta la práctica y su intención — nadie está obligado a participar." },
      { nombre: "Trabajo individual", tiempo: "30–40 min", desc: "Voluntarios se sientan frente a la silla vacía y comienzan a hablar — a quien o lo que necesitan. El facilitador acompaña sin dirigir." },
      { nombre: "Integración", tiempo: "8 min", desc: "Cierre con una respiración colectiva. Quienes participaron reciben acompañamiento adicional si lo necesitan." },
    ],
    frases: ["Puedes decirle todo lo que necesitas decirle.", "No importa si no puedes articularlo — el cuerpo también habla.", "Este es un espacio seguro para lo que siempre quedó sin decir."],
    recomendaciones: ["Requiere experiencia como facilitador — no uses esta dinámica si no tienes práctica con trabajo emocional intenso.", "Ten siempre un espacio de contención disponible para después.", "Nunca presiones a nadie a participar — la observación también sana."],
    materiales: ["Dos sillas", "Espacio privado o semicircular", "Pañuelos", "Silencio"]
  },
  {
    id: 12, titulo: "Liberación con Movimiento", seccion: "Sanación emocional", duracion: "30–45", tipo: "Movimiento", nivel: "Todos", energia: "Catártica",
    descripcion: "Sacudir y mover el cuerpo conscientemente para liberar emociones atrapadas.",
    objetivo: "Liberar tensión física y emocional acumulada a través del movimiento instintivo del cuerpo, sin necesidad de procesar verbalmente las emociones.",
    fases: [
      { nombre: "Activación", tiempo: "5–8 min", desc: "Sacudir las manos, los brazos, el cuerpo completo. Sin música todavía — solo la vibración natural del cuerpo." },
      { nombre: "Movimiento libre", tiempo: "18–28 min", desc: "Música progresiva. El cuerpo se mueve como quiere — no hay pasos ni coreografía. Sacudir, vibrar, saltar, girar, doblarse." },
      { nombre: "Aterrizaje", tiempo: "5 min", desc: "La música baja. El cuerpo encuentra quietud. Manos al corazón. Respiración consciente." },
    ],
    frases: ["Deja que el cuerpo libere lo que la mente no puede soltar.", "No hay movimiento correcto — hay movimiento auténtico.", "El cuerpo sabe cómo liberarse — solo dale permiso."],
    recomendaciones: ["Cuida que el espacio sea seguro — sin obstáculos que puedan causar accidentes.", "Muévete tú también — tu energía autoriza la del grupo.", "La fase de aterrizaje es tan importante como el movimiento — no la omitas."],
    materiales: ["Espacio amplio sin obstáculos", "Música progresiva (de lenta a intensa y de vuelta)", "Agua disponible"]
  },
  {
    id: 13, titulo: "Escritura Automática", seccion: "Sanación emocional", duracion: "30–40", tipo: "Escritura", nivel: "Todos", energia: "Liberadora",
    descripcion: "Escritura sin censura para acceder a capas más profundas del interior.",
    objetivo: "Acceder a material emocional e intuitivo más profundo a través de la escritura sin filtro, suspendiendo el juicio y la autocrítica.",
    fases: [
      { nombre: "Instrucción", tiempo: "3 min", desc: "Regla única: no parar de escribir durante todo el tiempo. No importa lo que salga — incluso 'no sé qué escribir' cuenta." },
      { nombre: "Escritura", tiempo: "20–25 min", desc: "En silencio absoluto, cada persona escribe sin levantar el bolígrafo. Sin leer lo que escribió hasta terminar." },
      { nombre: "Reflexión", tiempo: "8 min", desc: "Leer en silencio lo escrito. Subrayar lo que sorprende. Compartir lo que quieran — nunca hay obligación de mostrar el texto." },
    ],
    frases: ["La mano que escribe sabe cosas que la mente aún no reconoce.", "No hay nada que esté 'mal' en la escritura automática.", "Escribe lo que aparece — no lo que crees que debería aparecer."],
    recomendaciones: ["Usa música suave sin letra para mantener el flujo.", "Si alguien para de escribir, invítale suavemente a continuar.", "El texto es privado — nunca pidas que lo muestren o lo lean obligatoriamente."],
    materiales: ["Papel suficiente (varias hojas)", "Bolígrafos", "Música suave sin letra"]
  },
  {
    id: 14, titulo: "Mandala de Emociones", seccion: "Sanación emocional", duracion: "45–60", tipo: "Creativo", nivel: "Todos", energia: "Integradora",
    descripcion: "Crear un mandala que represente el estado emocional actual usando colores y formas.",
    objetivo: "Expresar y dar forma visual al mundo emocional interior, convirtiendo estados difíciles de verbalizar en creaciones que pueden ser observadas desde afuera.",
    fases: [
      { nombre: "Apertura", tiempo: "5 min", desc: "Breve silencio para conectar con el estado emocional actual. ¿Qué hay aquí adentro ahora mismo?" },
      { nombre: "Creación", tiempo: "30–40 min", desc: "En silencio y con música, crear el mandala. Sin instrucciones sobre cómo debe verse — solo expresar." },
      { nombre: "Contemplación", tiempo: "8–10 min", desc: "Observar el propio mandala desde lejos. ¿Qué ves? ¿Qué te sorprende? El grupo puede caminar y ver los mandalas de otros." },
    ],
    frases: ["No se trata de hacer algo bonito — se trata de hacer algo honesto.", "El mandala es un espejo de tu mundo interior en este momento.", "Los colores que eliges también comunican lo que las palabras no pueden."],
    recomendaciones: ["Insiste en que no se trata de habilidad artística — sino de expresión.", "La música de fondo ayuda a mantener el estado de flujo creativo.", "Al finalizar, los mandalas pueden quedarse expuestos en el espacio del retiro como presencia visual colectiva."],
    materiales: ["Papel circular o cuadrado", "Lápices de colores, pasteles o acuarelas", "Música suave instrumental"]
  },
  {
    id: 15, titulo: "El Perdón", seccion: "Sanación emocional", duracion: "60–75", tipo: "Meditación", nivel: "Profundo", energia: "Sanadora",
    descripcion: "Práctica guiada de perdón hacia uno mismo y hacia otros como acto de liberación.",
    objetivo: "Facilitar un proceso de liberación emocional a través del perdón consciente — no como aprobación del daño recibido, sino como acto de liberación personal.",
    fases: [
      { nombre: "Marco conceptual", tiempo: "8 min", desc: "Explica que perdonar no es aprobar — es dejar de cargar con el peso del resentimiento. El perdón es un regalo para uno mismo." },
      { nombre: "Meditación guiada", tiempo: "35–40 min", desc: "Guía hacia el perdón en tres círculos: hacia uno mismo primero, luego hacia quienes nos hirieron, finalmente pedir perdón a quienes herimos." },
      { nombre: "Integración", tiempo: "12–15 min", desc: "Silencio. Tiempo para que la experiencia se asiente. Compartir opcional." },
    ],
    frases: ["El perdón no borra lo que pasó — libera lo que llevas.", "Empezar por perdonarse uno mismo es el paso más difícil y más necesario.", "Perdonar no es para el otro — es para ti."],
    recomendaciones: ["Esta es una de las dinámicas más profundas del libro — ubícala hacia el final del retiro, cuando ya hay confianza.", "Recuerda que nadie está obligado a perdonar en un tiempo determinado — respeta el proceso.", "Ten pañuelos disponibles y asegúrate de tener tiempo para la integración."],
    materiales: ["Cojines o esterillas", "Música suave y envolvente", "Pañuelos", "Iluminación muy tenue"]
  },
  {
    id: 16, titulo: "El Barco y el Ancla", seccion: "Experiencias filosóficas", duracion: "45–60", tipo: "Reflexión", nivel: "Todos", energia: "Reflexiva",
    descripcion: "Exploración filosófica de qué nos impulsa hacia adelante y qué nos retiene en la vida.",
    objetivo: "Identificar de forma metafórica las fuerzas que impulsan el movimiento vital y las que lo anclan, creando claridad sobre la propia situación presente.",
    fases: [
      { nombre: "Presentación", tiempo: "5 min", desc: "Introduce la metáfora: el barco eres tú. ¿Qué viento te impulsa? ¿Qué ancla te retiene?" },
      { nombre: "Reflexión individual", tiempo: "20–25 min", desc: "Cada persona dibuja o escribe su barco — con el viento que lo mueve y el ancla que lo frena. Puede ser literal o simbólico." },
      { nombre: "Diálogo grupal", tiempo: "15–20 min", desc: "Compartir en parejas o en el grupo. ¿Cuáles son los vientos más comunes? ¿Y las anclas?" },
    ],
    frases: ["¿Qué te impulsa hacia adelante en este momento de tu vida?", "¿Qué te está costando más soltar?", "El ancla no siempre es el problema — a veces protege. ¿Cuándo es cuándo?"],
    recomendaciones: ["Permite tanto el trabajo escrito como el visual — algunos expresan mejor con imágenes.", "El diálogo grupal suele revelar patrones comunes que crean conexión.", "Esta dinámica funciona bien en la mitad del retiro, cuando hay suficiente apertura pero todavía queda tiempo de trabajo."],
    materiales: ["Papel y bolígrafos", "Lápices o marcadores opcionales"]
  },
  {
    id: 17, titulo: "Conversaciones Filosóficas", seccion: "Experiencias filosóficas", duracion: "60–75", tipo: "Grupal", nivel: "Todos", energia: "Intelectual",
    descripcion: "Diálogo socrático sobre preguntas existenciales profundas sin buscar respuestas finales.",
    objetivo: "Explorar preguntas existenciales fundamentales a través del diálogo abierto y respetuoso, desarrollando el pensamiento crítico y la escucha filosófica.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Presenta las reglas del diálogo socrático: no hay respuestas correctas, se escucha antes de responder, se habla desde la propia experiencia." },
      { nombre: "Diálogo", tiempo: "45–55 min", desc: "Una pregunta a la vez. Deja que el grupo explore, contradiga, profundice. Tu rol es facilitar — no responder." },
      { nombre: "Cierre reflexivo", tiempo: "8 min", desc: "¿Qué pregunta se llevan? ¿Qué cambió en su manera de pensar sobre esto?" },
    ],
    frases: ["¿Qué significa para ti vivir una vida plena?", "¿Hay diferencia entre lo que crees y lo que vives?", "¿De qué tienes más miedo que nunca hayas nombrado en voz alta?"],
    recomendaciones: ["Tu rol es facilitar el pensamiento, no aportar respuestas — resiste la tentación de opinar.", "Si el grupo se queda en silencio, espera — el silencio filosófico es productivo.", "Ten 3 o 4 preguntas preparadas pero usa solo las que el grupo pide."],
    materiales: ["Espacio en círculo", "Preguntas preparadas", "Silencio o música muy tenue"]
  },
  {
    id: 18, titulo: "La Muerte como Maestra", seccion: "Experiencias filosóficas", duracion: "60–75", tipo: "Meditación", nivel: "Profundo", energia: "Transformadora",
    descripcion: "Meditación sobre la impermanencia para clarificar lo que realmente importa.",
    objetivo: "Usar la contemplación de la propia mortalidad como herramienta para clarificar valores, prioridades y lo que realmente importa en la vida.",
    fases: [
      { nombre: "Marco de apertura", tiempo: "8 min", desc: "Presenta la tradición de contemplar la muerte como maestra — presente en el budismo, el estoicismo y el pensamiento indígena." },
      { nombre: "Meditación", tiempo: "30–35 min", desc: "Guía una visualización que invita a imaginar el fin de la vida propia — con gentileza y sin dramatismo — para reconectar con lo esencial." },
      { nombre: "Escritura e integración", tiempo: "15–20 min", desc: "¿Qué cambiarías si supieras que tienes poco tiempo? ¿Qué dejarías de hacer? ¿Qué empezarías?" },
    ],
    frases: ["Recordar que vas a morir es la mejor herramienta que existe para tomar decisiones importantes.", "La muerte no es el opuesto de la vida — es parte de ella.", "¿Qué necesitas hacer antes de que sea demasiado tarde?"],
    recomendaciones: ["Presenta esta dinámica con mucho cuidado — algunos participantes pueden tener experiencias recientes de pérdida.", "No es una práctica fúnebre — es una práctica de claridad y gratitud.", "Siempre ofrece la posibilidad de no participar en la meditación y simplemente estar presente."],
    materiales: ["Cojines o esterillas", "Música muy suave", "Papel y bolígrafos", "Pañuelos"]
  },
  {
    id: 19, titulo: "El Árbol de Valores", seccion: "Experiencias filosóficas", duracion: "45–60", tipo: "Creativo", nivel: "Todos", energia: "Reflexiva",
    descripcion: "Construir visualmente los valores raíz que sostienen la propia vida y decisiones.",
    objetivo: "Identificar y dar forma visual a los valores fundamentales que orientan las decisiones de vida, creando mayor claridad sobre la propia brújula interior.",
    fases: [
      { nombre: "Reflexión inicial", tiempo: "8 min", desc: "¿Cuándo tomas una decisión importante, qué guía tu elección? ¿Qué es innegociable para ti?" },
      { nombre: "Construcción del árbol", tiempo: "25–30 min", desc: "Dibujar un árbol: las raíces son los valores más profundos, el tronco es cómo se expresan en la vida, las ramas son las áreas de vida que sostienen." },
      { nombre: "Compartir", tiempo: "12 min", desc: "En parejas o grupo: ¿qué raíces descubriste que no esperabas? ¿Cuál es el valor más difícil de honrar en tu vida cotidiana?" },
    ],
    frases: ["Tus valores raíz sostienen todo lo demás — aunque no siempre sean visibles.", "¿Cuándo actúas en contra de tus valores, cómo se siente tu cuerpo?", "Un árbol sin raíces profundas cae con el primer viento."],
    recomendaciones: ["Puede hacerse individual o en pareja — si es en pareja, los valores de uno iluminan los del otro.", "Permite que el árbol sea tan abstracto o tan concreto como la persona necesite.", "Esta dinámica funciona muy bien antes de dinámicas de transformación o toma de decisiones."],
    materiales: ["Papel grande", "Lápices o marcadores"]
  },
  {
    id: 20, titulo: "Mapa del Alma", seccion: "Experiencias filosóficas", duracion: "60–75", tipo: "Creativo", nivel: "Todos", energia: "Integradora",
    descripcion: "Crear un mapa visual personal que represente quién eres, de dónde vienes y hacia dónde vas.",
    objetivo: "Integrar la propia historia, identidad y dirección de vida en una representación visual que funcione como brújula personal.",
    fases: [
      { nombre: "Introducción", tiempo: "5 min", desc: "Presenta la metáfora del mapa: todo mapa tiene un origen, un lugar actual y un destino. El mapa del alma tiene los tres." },
      { nombre: "Creación", tiempo: "40–45 min", desc: "En silencio y con libertad total de forma, cada persona crea su mapa. Puede ser geográfico, abstracto, narrativo o simbólico." },
      { nombre: "Exposición y compartir", tiempo: "15 min", desc: "Los mapas se exponen y quienes lo deseen guían a los demás por su mapa." },
    ],
    frases: ["¿Dónde estás ahora mismo en el mapa de tu vida?", "¿Qué territorio todavía no has explorado?", "¿Qué marcas dejas en el paisaje por donde has pasado?"],
    recomendaciones: ["No hay formato correcto — el mapa puede ser una palabra o llenar todo el papel.", "Esta es una de las dinámicas más integradoras — funciona muy bien como cierre de un bloque de trabajo.", "Los mapas son bellos como instalación visual en el espacio del retiro."],
    materiales: ["Papel grande (A2 o similar)", "Materiales creativos variados — lápices, marcadores, revistas para collage"]
  },
  {
    id: 21, titulo: "Activación de Chakras", seccion: "Chakras y energía", duracion: "45–60", tipo: "Meditación", nivel: "Todos", energia: "Energizante",
    descripcion: "Meditación guiada para observar y activar los siete centros energéticos del cuerpo.",
    objetivo: "Conectar con los siete chakras como modelo de organización energética personal, observando el estado de cada centro y cultivando equilibrio.",
    fases: [
      { nombre: "Marco conceptual", tiempo: "5–8 min", desc: "Breve presentación de los siete chakras — su ubicación, color y cualidad energética. Sin profundizar demasiado en conceptos." },
      { nombre: "Meditación", tiempo: "30–40 min", desc: "Recorrido meditativo por cada chakra — de raíz a corona. En cada uno: color, respiración, mantra o sonido suave." },
      { nombre: "Integración", tiempo: "5–8 min", desc: "¿Qué chakra sintieron más activo? ¿Cuál más necesitado de atención?" },
    ],
    frases: ["Cada chakra es una puerta — no a lo sobrenatural, sino a una dimensión de tu experiencia.", "Observa sin forzar — la energía se mueve cuando recibe atención.", "Los chakras no son teoría — son experiencia corporal."],
    recomendaciones: ["Presenta los chakras como un modelo útil, no como dogma.", "Usa colores, sonidos y sensaciones corporales — no solo conceptos.", "Esta dinámica funciona especialmente bien en retiros con temática espiritual o de bienestar."],
    materiales: ["Cojines o esterillas", "Música de cuencos tibetanos", "Lista de chakras preparada"]
  },
  {
    id: 22, titulo: "Respiración de Fuego", seccion: "Chakras y energía", duracion: "20–30", tipo: "Pranayama", nivel: "Intermedio", energia: "Activadora",
    descripcion: "Técnica de respiración rápida y rítmica para activar la energía vital y limpiar el sistema.",
    objetivo: "Activar el sistema nervioso y la energía vital a través de una técnica de respiración intensa y rítmica de la tradición kundalini yoga.",
    fases: [
      { nombre: "Calentamiento", tiempo: "5 min", desc: "Respiraciones profundas lentas para preparar el sistema. Explica la técnica: inhalación y exhalación iguales, rápidas, por la nariz." },
      { nombre: "Práctica", tiempo: "10–15 min", desc: "Series de respiración de fuego de 1 a 3 minutos, con descansos entre series. Comenzar lento y aumentar gradualmente." },
      { nombre: "Integración", tiempo: "5 min", desc: "Respiración lenta y profunda para cerrar. Observar los efectos en el cuerpo." },
    ],
    frases: ["La respiración es la herramienta más poderosa que tienes — y es gratuita.", "El fuego que enciendes es tuyo.", "Respira rápido para despertar lo que dormía."],
    recomendaciones: ["NO recomendada para personas con hipertensión, embarazo, epilepsia o problemas cardiovasculares.", "Siempre comienza despacio — el mareo o el cosquilleo son normales pero deben controlarse.", "Ten agua disponible y asegúrate de que el espacio esté bien ventilado."],
    materiales: ["Esterillas o cojines", "Espacio bien ventilado", "Agua disponible"]
  },
  {
    id: 23, titulo: "Sonidos Curativos", seccion: "Chakras y energía", duracion: "30–45", tipo: "Sonido", nivel: "Todos", energia: "Sanadora",
    descripcion: "Práctica de mantras y vibraciones sonoras para equilibrar los centros energéticos.",
    objetivo: "Usar la vibración sonora como herramienta de equilibrio energético y emocional, experimentando el cuerpo como instrumento de resonancia.",
    fases: [
      { nombre: "Introducción", tiempo: "5 min", desc: "Explica que el sonido es vibración y el cuerpo es principalmente vibración — resonar juntos tiene un efecto que va más allá del placer auditivo." },
      { nombre: "Práctica", tiempo: "20–30 min", desc: "Guía mantras simples (Om, Aum, vocales) y permite que el grupo explore su propia voz. Cuencos tibetanos si están disponibles." },
      { nombre: "Silencio", tiempo: "5–8 min", desc: "Unos minutos de silencio después del sonido — el contraste profundiza la experiencia." },
    ],
    frases: ["Tu voz es tu vibración más personal.", "El sonido que produces también te transforma a ti.", "Permite que la vibración haga su trabajo — sin controlarla."],
    recomendaciones: ["Muchas personas tienen vergüenza de su voz — normaliza el sonido imperfecto desde el inicio.", "Empieza con sonidos colectivos antes de invitar a la expresión individual.", "El silencio después del sonido es tan importante como el sonido mismo."],
    materiales: ["Cuencos tibetanos (si están disponibles)", "Cojines", "Espacio con buena acústica"]
  },
  {
    id: 24, titulo: "Danza de los Chakras", seccion: "Chakras y energía", duracion: "45–60", tipo: "Movimiento", nivel: "Todos", energia: "Expresiva",
    descripcion: "Movimiento libre guiado por cada chakra, explorando su energía a través del cuerpo.",
    objetivo: "Integrar el sistema de chakras con el movimiento corporal, explorando cada energía a través de la expresión física libre y consciente.",
    fases: [
      { nombre: "Presentación", tiempo: "5 min", desc: "Cada chakra tiene una zona del cuerpo, un color y un tipo de movimiento natural. Preséntalo brevemente." },
      { nombre: "Danza por chakras", tiempo: "35–40 min", desc: "5–6 minutos por chakra — de la raíz a la corona. La música cambia para cada uno. El movimiento surge espontáneamente." },
      { nombre: "Integración", tiempo: "8 min", desc: "Movimiento libre que integra todos los chakras. Cierre en quietud." },
    ],
    frases: ["El chakra raíz quiere pisarte — conectar con la tierra.", "El chakra corazón quiere abrirse — expandirse.", "La corona quiere elevarse — ligereza, silencio."],
    recomendaciones: ["Prepara playlists específicas por chakra — el sonido guía el movimiento.", "No pongas nombres si el grupo no está familiarizado con la terminología — solo usa colores y zonas corporales.", "Funciona muy bien como cierre de una jornada de trabajo interno intenso."],
    materiales: ["Espacio amplio", "Playlist de música por chakras", "Descripción de los siete chakras preparada"]
  },
  {
    id: 25, titulo: "Viaje al Árbol Sagrado", seccion: "Viajes chamánicos", duracion: "45–60", tipo: "Meditación", nivel: "Todos", energia: "Espiritual",
    descripcion: "Viaje interior guiado al árbol del mundo para recibir mensajes del propio espíritu.",
    objetivo: "Acceder a la sabiduría interior a través de la imaginación activa y el viaje chamánico simbólico, usando el árbol del mundo como eje.",
    fases: [
      { nombre: "Apertura ceremonial", tiempo: "5–8 min", desc: "Crea el espacio con intención — música chamánica, incienso si es posible, y una breve orientación sobre el propósito del viaje." },
      { nombre: "El viaje", tiempo: "30–35 min", desc: "Guía al grupo a encontrar su árbol sagrado interior, explorar sus raíces y ramas, y recibir un mensaje o regalo del propio espíritu." },
      { nombre: "Regreso e integración", tiempo: "8–10 min", desc: "Regreso guiado. Dibujar o escribir el mensaje recibido antes de compartirlo." },
    ],
    frases: ["El árbol conecta la tierra con el cielo — como tú.", "Observa qué te ofrece el árbol en este momento.", "No analices lo que ves — solo recíbelo."],
    recomendaciones: ["Usa tambor chamánico o música de tambores para inducir el estado de viaje.", "Advierte que lo que emerge es simbólico — no literal.", "Permite que quienes no 'vean' nada también sean válidos — la práctica actúa de maneras distintas."],
    materiales: ["Cojines o esterillas", "Música chamánica de tambores", "Venda para los ojos opcional", "Papel y lápices para después"]
  },
  {
    id: 26, titulo: "El Animal de Poder", seccion: "Viajes chamánicos", duracion: "45–60", tipo: "Meditación", nivel: "Todos", energia: "Espiritual",
    descripcion: "Encuentro simbólico con el animal de poder personal como guía interior de sabiduría.",
    objetivo: "Conectar con el arquetipo del animal de poder como símbolo de recursos internos y guía interior, a través del viaje meditativo chamánico.",
    fases: [
      { nombre: "Marco simbólico", tiempo: "5 min", desc: "El animal de poder no es literal — es el símbolo de una cualidad o recurso interno que el alma necesita en este momento." },
      { nombre: "El viaje", tiempo: "30–35 min", desc: "Guía una meditación hacia un entorno natural — pradera, bosque, cueva — donde el animal aparece. Observarlo, acercarse, recibir su mensaje." },
      { nombre: "Integración", tiempo: "10 min", desc: "Dibujar el animal y escribir qué cualidad representa. Compartir en el grupo." },
    ],
    frases: ["El animal viene a ofrecerte lo que necesitas — no siempre lo que esperas.", "¿Qué cualidad de este animal quiere vivir más en ti?", "El animal que aparece no es el que elegirías — es el que eres."],
    recomendaciones: ["Algunos participantes pueden sentir que 'no ven nada' — invítales a notar cualquier sensación, color o movimiento.", "El animal puede ser cualquiera — incluso uno inesperado o no 'poderoso' a primera vista.", "Esta dinámica funciona muy bien después de una jornada de trabajo emocional."],
    materiales: ["Cojines o esterillas", "Música chamánica suave", "Papel y lápices de colores", "Pañuelos"]
  },
  {
    id: 27, titulo: "Viaje al Inframundo", seccion: "Viajes chamánicos", duracion: "60–75", tipo: "Meditación", nivel: "Profundo", energia: "Transformadora",
    descripcion: "Viaje chamánico guiado al mundo interior para recuperar partes perdidas del alma.",
    objetivo: "Explorar la dimensión simbólica del inconsciente a través del viaje chamánico al inframundo, buscando recuperar recursos o partes de uno mismo dejadas atrás.",
    fases: [
      { nombre: "Preparación ritual", tiempo: "8–10 min", desc: "Crea un espacio ceremonial. Explica el concepto de recuperación del alma — no como creencia literal sino como metáfora de integración." },
      { nombre: "El viaje", tiempo: "35–40 min", desc: "Guía al grupo a través de un pasaje hacia el inframundo simbólico — cueva, raíz de árbol, agua. Encuentro con lo que espera allí." },
      { nombre: "Regreso y cierre", tiempo: "12–15 min", desc: "Regreso cuidadoso y guiado. Tiempo generoso de silencio antes de compartir." },
    ],
    frases: ["El inframundo no es el infierno — es el lugar donde viven las partes que dejaste atrás.", "¿Qué parte de ti fue dejada atrás en un momento difícil?", "Lo que recuperas en el viaje es algo que siempre fue tuyo."],
    recomendaciones: ["Esta es una de las dinámicas más intensas del libro — úsala solo cuando el grupo tiene alto nivel de confianza y apertura.", "Requiere experiencia facilitando trabajo chamánico o simbólico profundo.", "Ten siempre contención disponible y no apresures la integración."],
    materiales: ["Cojines o esterillas", "Música chamánica de tambores intensos", "Venda para los ojos", "Pañuelos", "Tiempo de integración generoso"]
  },
  {
    id: 28, titulo: "El Consejo de Ancianos", seccion: "Viajes chamánicos", duracion: "45–60", tipo: "Meditación", nivel: "Todos", energia: "Sabia",
    descripcion: "Encuentro meditativo con arquetipos de sabiduría para recibir orientación interior.",
    objetivo: "Acceder a la sabiduría arquetípica interior a través de la imaginación activa, convocando guías o ancianos internos que ofrecen perspectiva y orientación.",
    fases: [
      { nombre: "Apertura", tiempo: "5 min", desc: "Los ancianos son la sabiduría que ya existe en ti — que ha vivido muchas vidas y sabe más de lo que la mente cree." },
      { nombre: "El consejo", tiempo: "30–35 min", desc: "Guía al grupo a un espacio sagrado donde un consejo de ancianos los espera. Cada uno puede hacer una pregunta y recibir una respuesta." },
      { nombre: "Integración", tiempo: "10 min", desc: "Escribir la pregunta y la respuesta recibida. Reflexionar: ¿ya sabías esta respuesta en algún lugar?" },
    ],
    frases: ["La sabiduría que buscas ya existe en ti.", "¿Qué te diría la versión de ti que ya superó todo esto?", "El anciano interior no juzga — solo orienta."],
    recomendaciones: ["Esta dinámica funciona para personas con poca experiencia meditativa — la imagen del consejo es accesible y poderosa.", "Permite que los guías sean quienes quieran — ancestros, figuras históricas, seres imaginados.", "El mensaje recibido puede no tener sentido inmediatamente — con el tiempo suele revelarse."],
    materiales: ["Cojines", "Música suave y ancestral", "Papel y bolígrafos"]
  },
  {
    id: 29, titulo: "Baño de Bosque", seccion: "Conexión con la Naturaleza", duracion: "60–90", tipo: "Naturaleza", nivel: "Todos", energia: "Enraizante",
    descripcion: "Práctica japonesa de Shinrin-yoku: inmersión sensorial consciente en el bosque.",
    objetivo: "Activar la respuesta parasimpática del sistema nervioso y reducir el cortisol a través de la inmersión sensorial consciente en la naturaleza, siguiendo la práctica japonesa del Shinrin-yoku.",
    fases: [
      { nombre: "Orientación", tiempo: "5 min", desc: "Explica la práctica: no es senderismo, no es ejercicio. Es caminar muy despacio y recibir el bosque con todos los sentidos." },
      { nombre: "Inmersión", tiempo: "45–60 min", desc: "Silencio. Movimiento lento. Pausas frecuentes para observar, oler, tocar, escuchar. Sin teléfonos." },
      { nombre: "Círculo de cierre", tiempo: "10–15 min", desc: "Reunirse al final para compartir qué se notó, qué sorprendió, qué se sintió en el cuerpo." },
    ],
    frases: ["El bosque no te exige nada — solo te ofrece.", "Camina lo suficientemente lento como para notar lo que siempre estuvo ahí.", "El antídoto al estrés moderno lleva 400 millones de años en la Tierra."],
    recomendaciones: ["Sin teléfonos ni música — el entorno sonoro del bosque es parte de la medicina.", "Si no hay bosque, cualquier entorno natural funciona — jardín, río, campo.", "La práctica tiene efectos medibles en el sistema nervioso incluso con 20 minutos."],
    materiales: ["Bosque, jardín o naturaleza accesible", "Ropa cómoda para el clima", "Silencio total durante la práctica"]
  },
  {
    id: 30, titulo: "Meditación con los Elementos", seccion: "Conexión con la Naturaleza", duracion: "45–60", tipo: "Meditación", nivel: "Todos", energia: "Enraizante",
    descripcion: "Práctica meditativa en contacto directo con tierra, agua, fuego y aire en la naturaleza.",
    objetivo: "Restablecer la conexión con las fuerzas naturales primordiales a través de la experiencia sensorial directa con cada elemento.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Explica la intención: no observar los elementos desde afuera, sino entrar en relación con ellos." },
      { nombre: "Recorrido elemental", tiempo: "30–40 min", desc: "Cuatro estaciones al aire libre — cada una dedicada a un elemento. 8–10 minutos por elemento con presencia consciente y sensorial." },
      { nombre: "Integración", tiempo: "8–10 min", desc: "¿Qué elemento resonó más con tu estado actual? ¿Cuál te falta más en tu vida?" },
    ],
    frases: ["La tierra sostiene — permite que te sostenga.", "El agua fluye — ¿dónde necesitas más fluidez?", "El fuego transforma — ¿qué deseas que transforme en ti?"],
    recomendaciones: ["Prepara las estaciones con anticipación — cada una con un elemento real y accesible.", "La experiencia sensorial directa es más poderosa que la visualización.", "Permite tiempos libres entre estaciones para que la integración ocurra naturalmente."],
    materiales: ["Espacio exterior con acceso a tierra, agua, fuego e incienso o aire", "Vela o fogata pequeña para el fuego", "Recipiente con agua", "Tierra o piedras"]
  },
  {
    id: 31, titulo: "Carta a la Tierra", seccion: "Conexión con la Naturaleza", duracion: "30–45", tipo: "Escritura", nivel: "Todos", energia: "Reflexiva",
    descripcion: "Escritura de una carta de gratitud, compromiso y reconocimiento hacia la Tierra.",
    objetivo: "Cultivar la conciencia ecológica y la gratitud hacia la naturaleza a través de la escritura personal, conectando lo emocional con lo ambiental.",
    fases: [
      { nombre: "Apertura sensorial", tiempo: "5 min", desc: "Caminar descalzo unos minutos o simplemente sentarse en contacto con la tierra antes de escribir." },
      { nombre: "Escritura", tiempo: "20–25 min", desc: "Cada persona escribe su carta a la Tierra — gratitud, disculpa, compromiso, reconocimiento. Sin estructura impuesta." },
      { nombre: "Lectura en voz alta", tiempo: "8–10 min", desc: "Quienes lo deseen leen su carta al grupo — o la colocan en la tierra como ofrenda simbólica." },
    ],
    frases: ["¿Qué le deberías a la Tierra que todavía no le has dicho?", "Escríbele como le escribirías a alguien que te ha dado todo.", "El planeta no necesita tu carta — pero tú sí necesitas escribirla."],
    recomendaciones: ["La práctica al aire libre amplifica enormemente la conexión.", "Las cartas pueden enterrarse simbólicamente o guardarse como compromiso personal.", "Esta dinámica puede despertar conciencia ambiental y tristeza ecológica — acompáñala con presencia."],
    materiales: ["Papel y bolígrafos", "Espacio natural si es posible"]
  },
  {
    id: 32, titulo: "Ritual de Luna", seccion: "Conexión con la Naturaleza", duracion: "45–60", tipo: "Ritual", nivel: "Todos", energia: "Sagrada",
    descripcion: "Ceremonia nocturna de conexión con los ciclos lunares y la energía femenina de la naturaleza.",
    objetivo: "Reconectar con los ciclos naturales de la luna como espejo de los ciclos internos de vida, energía y transformación.",
    fases: [
      { nombre: "Apertura ceremonial", tiempo: "8 min", desc: "Reúne al grupo bajo el cielo nocturno. Presenta la fase lunar actual y su significado en el ciclo." },
      { nombre: "Práctica", tiempo: "25–35 min", desc: "Dependiendo de la fase: luna nueva = intención; luna llena = celebración y liberación; luna menguante = soltar. Cada una tiene su ritual específico." },
      { nombre: "Cierre", tiempo: "8 min", desc: "Respiración colectiva bajo la luna. Una palabra de intención o gratitud." },
    ],
    frases: ["La luna no brilla — refleja. ¿A quién estás reflejando tú en este momento?", "Los ciclos no son debilidad — son sabiduría.", "Lo que sueltas en luna llena, lo siembras en luna nueva."],
    recomendaciones: ["Adapta la práctica a la fase lunar actual — no es lo mismo una luna nueva que una llena.", "Si no es posible estar al aire libre, crear el ambiente con velas y oscuridad.", "Esta dinámica conecta especialmente con personas que trabajan con ciclos femeninos o menstruales."],
    materiales: ["Espacio exterior nocturno", "Velas", "Mantas si hace frío", "Calendario lunar"]
  },
  {
    id: 33, titulo: "La Crisálida", seccion: "Renacimiento y transformación", duracion: "60–75", tipo: "Meditación", nivel: "Profundo", energia: "Transformadora",
    descripcion: "Proceso guiado de soltar la identidad anterior y emerger como una nueva versión de uno mismo.",
    objetivo: "Facilitar una experiencia simbólica de transformación profunda usando la metáfora de la crisálida — el proceso de desintegración necesario antes del renacimiento.",
    fases: [
      { nombre: "Entrada en la crisálida", tiempo: "10 min", desc: "Invita a los participantes a envolverse en mantas. Música lenta. La crisálida es el espacio entre lo que eras y lo que serás." },
      { nombre: "Proceso", tiempo: "35–40 min", desc: "Meditación guiada dentro de la crisálida — observando qué se deshace, qué se transforma, qué emerge lentamente." },
      { nombre: "La emergencia", tiempo: "12–15 min", desc: "Lentamente, cada persona emerge. Movimientos suaves como el de una mariposa desplegando las alas. Silencio o música de apertura." },
    ],
    frases: ["Dentro de la crisálida, la oruga se disuelve completamente antes de transformarse.", "La transformación requiere no saber — por un tiempo — quién eres.", "Lo que emerge no es lo que entró — y eso está bien."],
    recomendaciones: ["Esta es una de las dinámicas más poderosas del libro — requiere un grupo con alto nivel de apertura.", "Permite que la emergencia sea lenta y personal — nadie puede apresurar el proceso de transformación.", "El tiempo después de la emergencia es sagrado — no lo llenes inmediatamente con palabras."],
    materiales: ["Mantas suficientes para todos", "Música de transformación (de oscura y lenta a luminosa)", "Espacio con suelo cómodo", "Pañuelos"]
  },
  {
    id: 34, titulo: "Quema de Limitaciones", seccion: "Renacimiento y transformación", duracion: "45–60", tipo: "Ritual", nivel: "Todos", energia: "Liberadora",
    descripcion: "Ritual de escribir y quemar simbólicamente las creencias y miedos que ya no sirven.",
    objetivo: "Crear un acto simbólico de liberación de creencias limitantes, miedos y patrones que obstaculizan el crecimiento personal.",
    fases: [
      { nombre: "Escritura", tiempo: "15–20 min", desc: "Cada persona escribe en un papel aquello que desea soltar — creencia, miedo, patrón, historia que ya no le sirve." },
      { nombre: "El ritual", tiempo: "15–20 min", desc: "De forma ordenada y ceremonial, cada persona quema su papel en el recipiente seguro. El facilitador sostiene el espacio." },
      { nombre: "La intención", tiempo: "10 min", desc: "Después de la quema: ¿qué deseas sembrar en el espacio que acabas de liberar?" },
    ],
    frases: ["El fuego no destruye — transforma.", "Lo que escribes ya tiene la mitad del camino recorrido.", "El espacio que dejas libre es el que puede llenarse de algo nuevo."],
    recomendaciones: ["Prepara el recipiente ignífugo con antelación y ten agua cerca por seguridad.", "El ritual funciona mejor con silencio o música muy suave — no con explicaciones.", "Puede combinarse con la dinámica de Intención al Amanecer como par complementario."],
    materiales: ["Papel", "Bolígrafos", "Recipiente metálico o cerámica ignífugo", "Cerillas o mechero", "Agua cerca por seguridad"]
  },
  {
    id: 35, titulo: "El Nuevo Nombre", seccion: "Renacimiento y transformación", duracion: "45–60", tipo: "Reflexión", nivel: "Todos", energia: "Transformadora",
    descripcion: "Elegir o crear un nombre simbólico que represente la versión que emerge del proceso.",
    objetivo: "Dar nombre a la identidad que está emergiendo a través del proceso de transformación, usando el poder simbólico del nombre como acto de reconocimiento.",
    fases: [
      { nombre: "Reflexión", tiempo: "15 min", desc: "¿Qué cualidad está emergiendo en ti durante este retiro? ¿Qué parte de ti todavía no ha sido nombrada?" },
      { nombre: "El nombre", tiempo: "20–25 min", desc: "Cada persona elige o inventa un nombre o palabra que represente esta nueva versión. Puede ser en cualquier idioma, real o inventado." },
      { nombre: "La proclamación", tiempo: "10 min", desc: "En círculo, cada persona dice su nombre nuevo en voz alta y el grupo lo recibe con una respiración o gesto de bienvenida." },
    ],
    frases: ["Los nombres tienen poder — el tuyo también.", "¿Qué nombre llevarías si pudieras elegirlo libremente?", "Nombrar algo es el primer paso para hacerlo real."],
    recomendaciones: ["El nombre no tiene que ser permanente — puede ser solo para este retiro.", "Permite que algunos elijan palabras o frases en lugar de nombres — lo que emerja es válido.", "Esta dinámica funciona muy bien al final de un proceso de trabajo profundo."],
    materiales: ["Papel y bolígrafos", "Tiempo de silencio reflexivo"]
  },
  {
    id: 36, titulo: "Mantras de Renacimiento", seccion: "Renacimiento y transformación", duracion: "30–45", tipo: "Práctica", nivel: "Todos", energia: "Activadora",
    descripcion: "Crear y repetir mantras personales que afirmen la nueva identidad que se construye.",
    objetivo: "Usar la repetición consciente de afirmaciones personalizadas como herramienta de reprogramación y afianzamiento de la nueva identidad emergente.",
    fases: [
      { nombre: "Creación", tiempo: "10 min", desc: "Cada persona crea su mantra personal — una frase corta, en primera persona, presente, que afirma quien está siendo." },
      { nombre: "Práctica colectiva", tiempo: "15–20 min", desc: "Repetición individual en voz alta o susurrada, seguida de ronda grupal donde cada uno comparte su mantra y el grupo lo repite." },
      { nombre: "Cierre", tiempo: "5 min", desc: "El mantra escrito en una tarjeta para llevar consigo." },
    ],
    frases: ["Un mantra no es una mentira que te cuentas — es una verdad que estás construyendo.", "Repítelo hasta que el cuerpo lo recuerde.", "Las palabras que te dices a ti mismo tienen más poder del que crees."],
    recomendaciones: ["El mantra debe ser en positivo y en tiempo presente — no 'ya no tengo miedo' sino 'soy valiente'.", "La repetición en voz alta tiene más impacto que la repetición mental.", "Lleva tarjetas para que cada persona se lleve su mantra escrito."],
    materiales: ["Tarjetas o papel pequeño", "Bolígrafos", "Música suave de fondo"]
  },
  {
    id: 37, titulo: "Reprogramación de Creencias", seccion: "Reprogramación mental", duracion: "60–75", tipo: "Reflexión", nivel: "Todos", energia: "Transformadora",
    descripcion: "Identificar creencias limitantes y construir creencias expansivas a través de preguntas guiadas.",
    objetivo: "Identificar creencias inconscientes que limitan el potencial y reemplazarlas conscientemente con perspectivas más expansivas y alineadas con quien se desea ser.",
    fases: [
      { nombre: "Identificación", tiempo: "15–20 min", desc: "¿Qué creencias tienes sobre ti mismo que te limitan? ¿De dónde vienen? ¿Qué edad tenías cuando las adoptaste?" },
      { nombre: "Cuestionamiento", tiempo: "20–25 min", desc: "Para cada creencia: ¿Es absolutamente cierta? ¿Tienes pruebas? ¿Qué pasaría si no fuera verdad?" },
      { nombre: "Reprogramación", tiempo: "15–20 min", desc: "Construir la creencia expansiva alternativa. Escribirla. Rehearsear la nueva historia." },
    ],
    frases: ["Una creencia limitante es solo un pensamiento que has repetido muchas veces.", "¿Quién serías si no creyeras eso sobre ti?", "La mente aprende por repetición — también se puede reprogramar por repetición."],
    recomendaciones: ["No apresures el proceso de cuestionamiento — es donde ocurre el trabajo real.", "Algunas creencias tienen raíces muy profundas — una sola sesión no las disuelve pero abre la puerta.", "Conecta esta dinámica con la neurociencia si el grupo tiene perfil más racional."],
    materiales: ["Papel y bolígrafos", "Pizarra opcional para el marco conceptual", "Música suave"]
  },
  {
    id: 38, titulo: "El Mapa Emocional", seccion: "Reprogramación mental", duracion: "45–60", tipo: "Reflexión", nivel: "Todos", energia: "Reflexiva",
    descripcion: "Identificar los patrones emocionales recurrentes y diseñar nuevas respuestas conscientes.",
    objetivo: "Aumentar la inteligencia emocional a través del mapeo de patrones de respuesta automática, creando consciencia y opciones de respuesta más elegidas.",
    fases: [
      { nombre: "Inventario", tiempo: "15 min", desc: "Listar situaciones que generan reacciones emocionales intensas y automáticas. ¿Cuál es la emoción? ¿Cuál es la reacción?" },
      { nombre: "El patrón", tiempo: "15–20 min", desc: "¿Cuándo empezó este patrón? ¿Qué necesidad emocional satisface? ¿Qué costo tiene?" },
      { nombre: "La nueva respuesta", tiempo: "12–15 min", desc: "Diseñar conscientemente una respuesta alternativa. ¿Qué harías diferente si pudieras elegir?" },
    ],
    frases: ["Entre el estímulo y la respuesta hay un espacio — y en ese espacio vive tu libertad.", "Un patrón no cambia cuando lo ves — cambia cuando eliges diferente.", "La emoción tiene información — la reacción automática no siempre tiene sabiduría."],
    recomendaciones: ["No uses esta dinámica como excusa para juzgar las reacciones — el objetivo es comprenderlas.", "El mapa emocional puede complementarse con escritura libre.", "Esta dinámica prepara muy bien para el trabajo de Reprogramación de Creencias."],
    materiales: ["Papel grande o cuaderno", "Bolígrafos", "Música suave"]
  },
  {
    id: 39, titulo: "El Espejo del Amor Propio", seccion: "Autoaceptación y amor propio", duracion: "30–45", tipo: "Práctica", nivel: "Todos", energia: "Amorosa",
    descripcion: "Práctica de mirarse al espejo y decirse palabras de amor, reconocimiento y aceptación.",
    objetivo: "Desarrollar la capacidad de recibir amor propio de manera directa y encarnada, usando el espejo como herramienta de autocompasión.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Explica la práctica — mirarse a los ojos en el espejo y decirse palabras de amor. Simple, pero profundamente incómodo para muchos." },
      { nombre: "Práctica individual", tiempo: "20–25 min", desc: "En privacidad, cada persona se enfrenta al espejo. Primero en silencio. Luego diciendo frases de amor y reconocimiento." },
      { nombre: "Compartir", tiempo: "8 min", desc: "¿Qué fue lo más difícil? ¿Qué emergió? ¿Hubo un momento en que se rompió la resistencia?" },
    ],
    frases: ["Los ojos que ves en el espejo han llevado mucho — merecen amor.", "Di lo que nunca te ha dicho nadie.", "La resistencia que sientes es exactamente la razón por la que esta práctica importa."],
    recomendaciones: ["Esta práctica puede ser muy incómoda — eso es parte de su poder.", "Asegura privacidad total para que la práctica sea auténtica.", "Normaliza la dificultad desde el inicio — casi nadie encuentra esto fácil."],
    materiales: ["Espejos — idealmente uno por persona", "Espacio privado", "Música suave y amorosa"]
  },
  {
    id: 40, titulo: "Las 100 Cualidades", seccion: "Autoaceptación y amor propio", duracion: "45–60", tipo: "Escritura", nivel: "Todos", energia: "Amorosa",
    descripcion: "Ejercicio de escribir 100 cualidades propias para romper la tendencia a la autocrítica.",
    objetivo: "Interrumpir el patrón de autocrítica e identificar el propio valor a través de un ejercicio de escritura extendida que desafía la resistencia del ego.",
    fases: [
      { nombre: "Instrucción", tiempo: "3 min", desc: "El objetivo: 100 cualidades propias. Pueden ser grandes o pequeñas. 'Sé hacer café rico' vale tanto como 'soy compasivo'." },
      { nombre: "Escritura", tiempo: "30–35 min", desc: "En silencio. Sin parar. Cuando parece que ya no hay más, continuar — los últimos 30 suelen ser los más honestos." },
      { nombre: "Reflexión", tiempo: "10–12 min", desc: "Leer la lista completa. ¿Cuántas ya sabías? ¿Cuántas te sorprendieron? ¿Cuáles fueron las más difíciles de escribir?" },
    ],
    frases: ["El autocrítico en ti puede listar 100 defectos en minutos — dale la misma oportunidad a tu valor.", "La dificultad de escribirlas dice más que las cualidades mismas.", "Cada cualidad que escribes es una que siempre estuvo ahí."],
    recomendaciones: ["Permite que la lista incluya cualidades físicas, emocionales, relacionales, prácticas, humorísticas.", "El desbloqueo suele ocurrir entre la cualidad 40 y la 70 — anima al grupo a continuar.", "Esta dinámica puede convertirse en una práctica regular de bienestar — no solo una vez."],
    materiales: ["Papel suficiente", "Bolígrafos", "Música suave"]
  },
  {
    id: 41, titulo: "Viaje al Futuro", seccion: "Viajes espirituales específicos", duracion: "45–60", tipo: "Meditación", nivel: "Todos", energia: "Esperanzadora",
    descripcion: "Visualización guiada hacia el mejor futuro posible para recibir mensajes del yo futuro.",
    objetivo: "Conectar con el potencial futuro a través de la visualización creativa, recibiendo perspectiva e inspiración del yo más completo y realizado.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Explicar que el viaje al futuro no es predictivo — es generativo. Visitamos el futuro que ya existe como potencial." },
      { nombre: "El viaje", tiempo: "28–35 min", desc: "Visualización guiada hacia un momento futuro en que el participante ha alcanzado lo que más desea. ¿Cómo se ve, cómo se siente, qué le dice el yo futuro?" },
      { nombre: "Integración", tiempo: "10 min", desc: "Escribir el mensaje del yo futuro. Compartir la imagen más poderosa que se recibió." },
    ],
    frases: ["El futuro que visualizas ya existe como posibilidad — tú decides cuánto te acercas.", "¿Qué te diría tu yo del futuro que más necesitas escuchar hoy?", "Visitar el futuro desde el presente cambia el presente."],
    recomendaciones: ["Presenta el futuro como la versión de mayor florecimiento — no como el futuro 'correcto'.", "El yo futuro siempre tiene algo que decir — aunque el mensaje sea simple.", "Esta dinámica funciona muy bien al final de un retiro como puente hacia la vida cotidiana."],
    materiales: ["Cojines o esterillas", "Música instrumental suave y luminosa", "Papel y bolígrafos"]
  },
  {
    id: 42, titulo: "Los 5 Ritmos", seccion: "Viajes espirituales específicos", duracion: "60–90", tipo: "Movimiento", nivel: "Todos", energia: "Expresiva",
    descripcion: "Danza basada en los 5 ritmos de Gabrielle Roth: fluido, staccato, caos, lírico, quietud.",
    objetivo: "Explorar los cinco estados del movimiento y la emoción a través de la danza libre, accediendo a diferentes dimensiones de la experiencia interior.",
    fases: [
      { nombre: "Presentación de los 5 ritmos", tiempo: "5 min", desc: "Fluido = agua, emoción. Staccato = fuego, límites. Caos = tierra, liberación. Lírico = aire, ligereza. Quietud = éter, integración." },
      { nombre: "Danza", tiempo: "50–70 min", desc: "Playlist específica para los 5 ritmos — cada uno con su música y su tiempo. El cuerpo encuentra su manera de habitar cada ritmo." },
      { nombre: "Cierre en quietud", tiempo: "8–10 min", desc: "El quinto ritmo es la integración — movimiento muy suave o quietud. Manos al corazón." },
    ],
    frases: ["El cuerpo conoce los 5 ritmos — solo necesita permiso para expresarlos.", "Fluye antes de definirte. Suéltate antes de ordenarte.", "La quietud no es el final de la danza — es su destino."],
    recomendaciones: ["Usa la playlist oficial de 5 ritmos si es posible — la secuencia musical está diseñada para inducir cada estado.", "El caos es el ritmo que más resistencia genera — y el que más libera.", "Permítete bailar también — tu movimiento autoriza el del grupo."],
    materiales: ["Espacio amplio sin obstáculos", "Sistema de sonido con buena calidad", "Playlist de 5 ritmos (disponible en plataformas de música)"]
  },
  {
    id: 43, titulo: "Encuentro con la Sombra", seccion: "Viajes espirituales específicos", duracion: "60–75", tipo: "Meditación", nivel: "Profundo", energia: "Integradora",
    descripcion: "Proceso jungiano para encontrar, dialogar e integrar las partes rechazadas del ser.",
    objetivo: "Facilitar el encuentro consciente con las partes rechazadas o negadas de la personalidad, iniciando el proceso de integración de la sombra junguiana.",
    fases: [
      { nombre: "Marco conceptual", tiempo: "8 min", desc: "La sombra no es lo malo — es lo rechazado. Todo lo que juzgas en otros existe en ti. Todo lo que niegas en ti tiene energía." },
      { nombre: "El encuentro", tiempo: "35–40 min", desc: "Meditación guiada hacia el encuentro con la sombra personal. Dialogar, escuchar, aceptar. ¿Qué necesita esta parte de ti?" },
      { nombre: "Integración", tiempo: "12–15 min", desc: "La sombra integrada se convierte en recurso. ¿Qué cualidad transformada aporta esta parte?" },
    ],
    frases: ["Tu sombra es la parte de ti que más necesita amor — y que menos lo recibe.", "Todo lo que rechazas en otro es lo que rechazas en ti.", "Integrar no es aprobar — es reconocer y reclamar."],
    recomendaciones: ["Esta es una de las dinámicas más avanzadas — solo con grupos con alto nivel de madurez psicológica y confianza.", "Ten contención individual disponible para quienes emerjan con material muy intenso.", "La integración de la sombra es un proceso, no una sesión — siembra la semilla."],
    materiales: ["Cojines o esterillas", "Música oscura y densa que se vuelve más luminosa", "Pañuelos", "Papel y bolígrafos para después"]
  },
  {
    id: 44, titulo: "El Oráculo Interior", seccion: "Viajes espirituales específicos", duracion: "45–60", tipo: "Meditación", nivel: "Todos", energia: "Intuitiva",
    descripcion: "Meditación para conectar con la sabiduría interior y recibir respuestas desde adentro.",
    objetivo: "Desarrollar la confianza en la intuición propia como fuente de orientación, accediendo al oráculo interior a través de la meditación guiada.",
    fases: [
      { nombre: "La pregunta", tiempo: "5 min", desc: "Cada persona formula en silencio la pregunta que más le importa en este momento de su vida." },
      { nombre: "El oráculo", tiempo: "28–35 min", desc: "Meditación guiada hacia un espacio interior de quietud donde la respuesta espera. No se busca — se recibe." },
      { nombre: "Integración", tiempo: "10 min", desc: "Escribir la respuesta recibida — aunque parezca pequeña, ambigua o inesperada." },
    ],
    frases: ["La respuesta que buscas ya vive en ti.", "No analices lo que recibes — recíbelo primero.", "El oráculo interior nunca dice lo que el ego quiere escuchar — dice lo que el alma necesita."],
    recomendaciones: ["Aclara que la respuesta puede venir como imagen, sensación, palabra o silencio — todas son válidas.", "Si alguien dice que 'no recibió nada', explorad juntos qué sí hubo — a veces el vacío es la respuesta.", "La pregunta que cada uno se lleva suele importar tanto como la respuesta."],
    materiales: ["Cojines", "Silencio o música muy suave", "Papel y bolígrafos"]
  },
  {
    id: 45, titulo: "Meditación de la Compasión Universal", seccion: "Compasión y bondad", duracion: "30–45", tipo: "Meditación", nivel: "Todos", energia: "Amorosa",
    descripcion: "Práctica Metta de amor bondadoso expandiendo la compasión en cinco círculos desde uno mismo.",
    objetivo: "Cultivar el amor bondadoso y la compasión de forma consciente y progresiva, expandiendo el círculo de cuidado desde uno mismo hacia todos los seres.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Sentarse cómodamente, manos sobre el corazón. Unas respiraciones para conectar con el pecho antes de comenzar." },
      { nombre: "Los 5 círculos Metta", tiempo: "20–30 min", desc: "1. Uno mismo. 2. Seres queridos. 3. Personas neutras. 4. Personas difíciles. 5. Todos los seres. 3-5 minutos por círculo con las frases Metta." },
      { nombre: "Integración", tiempo: "5–8 min", desc: "Silencio después del quinto círculo. Observar la sensación en el pecho. Compartir qué círculo fue el más difícil." },
    ],
    frases: ["Que seas feliz. Que estés en paz. Que estés libre de sufrimiento. Que tu vida esté llena de amor.", "La compasión que no empieza por uno mismo difícilmente puede alcanzar a los demás.", "El círculo de personas difíciles no es para aprobarlas — es para liberar tu propio corazón."],
    recomendaciones: ["Empieza siempre por uno mismo — es el paso más resistido y más necesario.", "El círculo 4 (personas difíciles) suele ser el más movilizador — dale tiempo.", "Ten pañuelos disponibles — el primer círculo (hacia uno mismo) suele ser el que más emociones mueve."],
    materiales: ["Cojines", "Música suave o silencio", "Pañuelos"]
  },
  {
    id: 46, titulo: "El Templo del Útero", seccion: "Compasión y bondad", duracion: "60–75", tipo: "Meditación", nivel: "Todos", energia: "Sagrada",
    descripcion: "Experiencia para reconectar con el centro creador, la intuición y la sabiduría femenina interior.",
    objetivo: "Reconectar a los participantes con su centro energético creador — el espacio interior de intuición, gestación y fuerza vital — a través de la meditación y la exploración simbólica.",
    fases: [
      { nombre: "Preparación sagrada", tiempo: "10 min", desc: "Crea un ambiente íntimo y ceremonial. Presenta el útero como centro creador universal — no exclusivo del género femenino." },
      { nombre: "Meditación guiada", tiempo: "25–30 min", desc: "Visualización hacia el centro energético — una llama, un lago o una flor en el vientre. Explorar las cuatro energías: creadora, intuitiva, nutricia, transformadora." },
      { nombre: "Reflexión escrita", tiempo: "10 min", desc: "Explorar las preguntas de reflexión en silencio. ¿Qué estoy gestando? ¿Qué intuición he ignorado?" },
    ],
    frases: ["Tu centro creador no necesita permiso para existir — solo necesita ser recordado y habitado.", "¿Qué estás gestando en este momento de tu vida?", "La intuición no necesita justificarse — solo necesita ser escuchada."],
    recomendaciones: ["Presenta desde el inicio que esta práctica es universal — la energía del útero como centro creador trasciende el género.", "Crea el ambiente con más cuidado que en otras dinámicas — flores, velas, aromas.", "Ten pañuelos disponibles — reconectar con el centro creador puede despertar memorias y emociones profundas."],
    materiales: ["Esterillas", "Música de cuencos o agua", "Velas rojas, rosas o blancas", "Elementos naturales: flores, cristales"]
  },
  {
    id: 47, titulo: "Danza Extática", seccion: "Compasión y bondad", duracion: "60–90", tipo: "Movimiento", nivel: "Todos", energia: "Gozosa",
    descripcion: "Movimiento libre, gozoso y consciente para liberar el cuerpo y elevar el espíritu.",
    objetivo: "Liberar tensiones físicas, emocionales y mentales a través del movimiento gozoso y libre, conectando con la alegría del cuerpo como práctica espiritual.",
    fases: [
      { nombre: "Apertura y acuerdos", tiempo: "8 min", desc: "Presenta los 4 acuerdos: sin sustancias, sin hablar durante la danza, respeto del espacio personal, no hay movimiento incorrecto." },
      { nombre: "La danza", tiempo: "50–70 min", desc: "El arco musical: Despertar (lento) → Activación (creciente) → Éxtasis (pico) → Integración (descenso). Tu rol: bailar también." },
      { nombre: "Cierre en el suelo", tiempo: "8–10 min", desc: "La música baja hasta el silencio. Invitar a recostarse y descansar completamente antes de regresar." },
    ],
    frases: ["Deja que el cuerpo baile — y que la mente simplemente observe.", "No te preocupes por cómo se ve — solo por cómo se siente.", "El gozo también es una práctica espiritual."],
    recomendaciones: ["Prepara la playlist con antelación — el arco musical es el facilitador invisible de toda la sesión.", "Baila tú también durante toda la sesión — tu movimiento libre da permiso al grupo.", "La fase de aterrizaje es tan importante como el movimiento — no la omitas nunca."],
    materiales: ["Espacio amplio sin obstáculos", "Sistema de sonido con buena calidad", "Playlist de 60–90 min", "Agua disponible"]
  },
  {
    id: 48, titulo: "Neurociencia de la Transformación", seccion: "Reprogramación mental", duracion: "60–75", tipo: "Reflexión", nivel: "Todos", energia: "Racional",
    descripcion: "Comprender cómo el cerebro cambia y diseñar intencionalmente nuevos patrones desde la neurociencia.",
    objetivo: "Usar el conocimiento de la neurociencia para comprender el cambio personal y diseñar hábitos concretos que apoyen la transformación más allá del retiro.",
    fases: [
      { nombre: "Marco conceptual", tiempo: "15–20 min", desc: "Presenta los 4 conceptos clave: neuroplasticidad, memoria de reconsolidación, neuronas espejo y estados/etapas de aprendizaje." },
      { nombre: "Reflexión personal", tiempo: "25–30 min", desc: "Explorar las preguntas de aplicación: ¿Qué patrón deseo reprogramar? ¿Qué hábito de 30 días cambiaría mi cerebro?" },
      { nombre: "Diseño del hábito", tiempo: "10 min", desc: "Escribir en una tarjeta el hábito elegido: qué harás, cuándo, cómo lo medirás. Esta tarjeta es el puente entre el retiro y la vida." },
    ],
    frases: ["Cambiar es biológicamente posible — siempre.", "El retiro es un estado óptimo para el cambio real — aprovéchalo.", "Un hábito pequeño que se sostiene vale más que una gran intención que se olvida."],
    recomendaciones: ["Usa lenguaje accesible — la neurociencia no necesita ser técnica para ser poderosa.", "Conecta cada concepto con algo que el grupo ya vivió durante el retiro.", "Insiste en que el hábito sea pequeño y concreto — mejor 5 minutos diarios que una hora imposible."],
    materiales: ["Papel y bolígrafos", "Tarjetas para el hábito", "Pizarra opcional", "Música suave"]
  },
  {
    id: 49, titulo: "Círculo de Vulnerabilidad", seccion: "Conexión y empatía", duracion: "45–60", tipo: "Círculo", nivel: "Profundo", energia: "Honesta",
    descripcion: "Espacio para mostrarse tal como se es y descubrir que en la vulnerabilidad estamos todos juntos.",
    objetivo: "Crear un espacio de expresión auténtica donde los participantes puedan mostrarse tal como se sienten, profundizando la confianza y la conexión humana.",
    fases: [
      { nombre: "Apertura y acuerdos", tiempo: "8 min", desc: "Lee los 3 acuerdos: confidencialidad absoluta, escucha sin interrumpir ni aconsejar, libertad de no compartir." },
      { nombre: "El círculo", tiempo: "30–40 min", desc: "Tú compartes primero — modela el nivel de apertura. Luego el espacio se abre a quien quiera compartir." },
      { nombre: "Cierre", tiempo: "8–10 min", desc: "Una respiración colectiva o palabra de cierre de cada persona — algo que se llevan de este espacio." },
    ],
    frases: ["La vulnerabilidad no es debilidad — es la puerta hacia la conexión real.", "Mostrarte tal como eres es un acto de valentía que inspira a los demás.", "Sentirse escuchado sin necesidad de arreglarse también puede transformar."],
    recomendaciones: ["Comparte tú primero y con autenticidad real — el nivel de apertura del facilitador establece el permiso del grupo.", "Nunca interrumpas ni intentes consolar mientras alguien habla.", "Esta dinámica requiere que el grupo tenga un nivel mínimo de confianza — no la uses en la primera sesión."],
    materiales: ["Espacio en círculo con iluminación cálida", "Vela central", "Pañuelos", "Música suave solo para la apertura"]
  },
  {
    id: 50, titulo: "Conexión con los Cuatro Elementos", seccion: "Conexión con la Naturaleza", duracion: "60–75", tipo: "Vivencial", nivel: "Todos", energia: "Sensorial",
    descripcion: "Experiencia sensorial para reconectar con las energías primordiales de los cuatro elementos.",
    objetivo: "Reconectar a los participantes con las cuatro energías elementales como espejo de su mundo interior, desarrollando presencia sensorial y autoconocimiento.",
    fases: [
      { nombre: "Preparación del espacio", tiempo: "10 min", desc: "Dispone las cuatro estaciones elementales — cada una con su objeto representativo. Presenta la intención de recorrerlas conscientemente." },
      { nombre: "Recorrido sensorial", tiempo: "30–40 min", desc: "El grupo recorre cada estación individualmente — 8 minutos mínimo por elemento. Observar sensaciones, emociones y pensamientos en cada espacio." },
      { nombre: "Reflexión y compartir", tiempo: "10 min", desc: "¿Qué elemento resonó más? ¿Cuál sientes que más te falta? ¿Cómo traerlo a tu vida cotidiana?" },
    ],
    frases: ["La naturaleza también puede ser un espejo de nuestro proceso interno.", "¿Dónde necesitas más tierra? ¿Más agua? ¿Más fuego? ¿Más aire?", "Los elementos no son metáforas — son experiencias reales en el cuerpo."],
    recomendaciones: ["Prepara las estaciones con cuidado y belleza — la calidad visual y sensorial de cada espacio comunica antes de que el participante llegue.", "Anima a los participantes a conectar con la experiencia sensorial más que con el análisis racional.", "Si es posible hacerlo al aire libre, la experiencia se amplifica enormemente."],
    materiales: ["Vela encendida (fuego)", "Cuenco con agua", "Tierra, piedra o plantas (tierra)", "Incienso o pluma (aire)"]
  },
  {
    id: 51, titulo: "Danza de Liberación Emocional", seccion: "Sanación emocional", duracion: "45–60", tipo: "Movimiento", nivel: "Todos", energia: "Catártica",
    descripcion: "Movimiento consciente para expresar y liberar lo que el cuerpo lleva guardado.",
    objetivo: "Permitir que los participantes expresen y liberen emociones acumuladas a través del movimiento corporal libre y consciente.",
    fases: [
      { nombre: "Apertura corporal", tiempo: "8 min", desc: "Respiraciones profundas, sacudir las manos, rotar el cuello. Intención: no hay movimiento correcto, solo movimiento honesto." },
      { nombre: "Movimiento libre", tiempo: "30–40 min", desc: "Música progresiva. Empieza lenta y sube gradualmente. Muévete tú también — tu presencia sostiene el espacio sin dirigirlo." },
      { nombre: "Aterrizaje e integración", tiempo: "8–10 min", desc: "Música desciende al silencio. Recostarse, manos al corazón, respirar conscientemente. Compartir opcional." },
    ],
    frases: ["Deja que el cuerpo encuentre su propia forma de expresarse.", "No te preocupes por cómo se ve — solo por cómo se siente.", "El movimiento auténtico siempre lleva algo hacia afuera."],
    recomendaciones: ["Recuerda al inicio que no es una clase de baile — es un espacio de expresión.", "Si alguien llora durante el movimiento, no intervengas — sostén el espacio con tu presencia tranquila.", "La fase de aterrizaje es esencial — sin ella el grupo puede quedar en un estado de alta energía sin integrar."],
    materiales: ["Espacio amplio", "Música progresiva instrumental", "Agua", "Pañuelos"]
  },
  {
    id: 52, titulo: "Meditación de la Gratitud", seccion: "Presencia y atención plena", duracion: "30–45", tipo: "Meditación", nivel: "Todos", energia: "Luminosa",
    descripcion: "Práctica de presencia consciente para reconectar con la abundancia que ya existe en la vida.",
    objetivo: "Cultivar un estado de presencia y apertura emocional a través de la gratitud consciente, conectando con personas, experiencias y aspectos de la vida que sostienen el camino.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Sentarse o recostarse. Respiraciones lentas para relajar el cuerpo y aquietar la mente antes de entrar en la meditación." },
      { nombre: "Meditación de gratitud", tiempo: "15–25 min", desc: "Recorrido por las 6 áreas de gratitud — personas, aprendizajes, momentos, cuerpo y salud, pequeñas cosas, hogar. Pausas largas en cada área." },
      { nombre: "Integración", tiempo: "5–8 min", desc: "Silencio para integrar. Escribir una palabra o frase sobre lo que emergió. Compartir opcional." },
    ],
    frases: ["Permite que la gratitud expanda tu atención más allá de lo que te preocupa.", "A veces, lo más valioso ya está presente.", "La gratitud no es negación del dolor — es la capacidad de ver también lo que sostiene."],
    recomendaciones: ["Diferencia gratitud de pensamiento positivo — la gratitud genuina puede coexistir con el dolor.", "Habla lento y deja pausas largas — la gratitud necesita tiempo para descender de la mente al corazón.", "Esta dinámica funciona muy bien como apertura del día — pone al grupo en un estado receptivo."],
    materiales: ["Cojines o esterillas", "Música suave e instrumental", "Iluminación cálida", "Papel opcional"]
  },
  {
    id: 53, titulo: "El Puente de la Confianza", seccion: "Conexión y empatía", duracion: "45–60", tipo: "Parejas", nivel: "Todos", energia: "Vincular",
    descripcion: "Ejercicios cooperativos para explorar la confianza, el apoyo mutuo y soltar el control.",
    objetivo: "Explorar la confianza interpersonal a través de ejercicios cooperativos donde los participantes practican sostener y ser sostenidos.",
    fases: [
      { nombre: "Presentación y seguridad", tiempo: "8 min", desc: "Presenta la intención. Forma las parejas. Recuerda la importancia de respetar los límites físicos y emocionales en todo momento." },
      { nombre: "Ejercicios cooperativos", tiempo: "25–35 min", desc: "Recorridos guiados, movimientos sincronizados o desafíos cooperativos. Una persona acompaña, la otra confía. Intercambio de roles." },
      { nombre: "Reflexión en parejas y cierre", tiempo: "10–15 min", desc: "Compartir entre sí cómo se sintieron en cada rol. Cierre grupal con las preguntas de integración." },
    ],
    frases: ["Ser sostenido por otro también requiere valentía — la valentía de soltar el control.", "Confiar implica aceptar que no controlas todo.", "La confianza se construye en los momentos más simples."],
    recomendaciones: ["Inspecciona el espacio antes — retira todo obstáculo que pueda representar riesgo.", "Forma las parejas con intención — a veces la confianza más significativa surge entre personas que poco se conocen.", "Si alguien no puede participar físicamente, ofrece el rol de observador consciente."],
    materiales: ["Espacio amplio sin obstáculos", "Pañuelos o vendas para los ojos (opcional)", "Música suave"]
  },
  {
    id: 54, titulo: "Ritual de Renacimiento", seccion: "Renacimiento y transformación", duracion: "60–75", tipo: "Ritual", nivel: "Todos", energia: "Transformadora",
    descripcion: "Espacio ceremonial para cerrar lo que ya no sirve y abrir intención hacia una nueva etapa.",
    objetivo: "Crear un espacio ceremonial para cerrar conscientemente lo que ya no sirve y abrir intención hacia una nueva etapa, usando el simbolismo del renacimiento.",
    fases: [
      { nombre: "Apertura ceremonial", tiempo: "10 min", desc: "Crea el ambiente íntimo. Presenta el concepto de renacimiento como proceso natural — como las estaciones, como la mariposa." },
      { nombre: "Reflexión y escritura", tiempo: "25–30 min", desc: "Explorar las preguntas y la tabla de soltar/abrir. Dos papeles: uno con lo que se desea soltar, otro con lo que se desea abrir." },
      { nombre: "Gesto ritual y cierre", tiempo: "15–20 min", desc: "Realizar el gesto simbólico elegido — quemar, enterrar, guardar en sobre, o silencio con el papel. Respiración colectiva de apertura." },
    ],
    frases: ["La intención no es convertirse en alguien diferente — sino reconocer que el cambio también forma parte natural del crecimiento.", "Un renacimiento no es borrón y cuenta nueva — es integrar lo vivido y abrir lo siguiente.", "Lo que sueltas hoy crea espacio para lo que llegará."],
    recomendaciones: ["Distingue desde el inicio que renacimiento no es olvidar — es integrar y avanzar.", "Si eliges el gesto del fuego, prepara un recipiente seguro con antelación.", "Esta dinámica es ideal como cierre del retiro — integra todo lo vivido."],
    materiales: ["Papel y bolígrafos", "Velas", "Recipiente ignífugo (si se usa fuego)", "Música suave y ceremonial", "Pañuelos"]
  },
  {
    id: 55, titulo: "Círculo de Presencia", seccion: "Presencia y atención plena", duracion: "30–45", tipo: "Meditación", nivel: "Todos", energia: "Quieta",
    descripcion: "Experiencia de conexión grupal en silencio consciente a través de los cuatro focos de la presencia.",
    objetivo: "Crear un espacio de reconexión con el momento presente a través de la observación consciente, el silencio compartido y la conexión grupal.",
    fases: [
      { nombre: "Apertura", tiempo: "5 min", desc: "Sentarse en círculo con ojos cerrados. Presentar los cuatro focos y guiar unas respiraciones para llegar al presente." },
      { nombre: "Silencio de presencia", tiempo: "15–25 min", desc: "Guiar suavemente por los cuatro focos — respiración, sensaciones, sonidos, energía compartida — con voz muy pausada y largos silencios." },
      { nombre: "Retorno y compartir", tiempo: "8 min", desc: "Invitar a regresar lentamente. Compartir una palabra o sensación." },
    ],
    frases: ["No necesitas hacer más de lo que ya estás haciendo.", "Permite que este momento exista tal como es.", "La presencia no es una técnica — es una elección que se renueva en cada respiración."],
    recomendaciones: ["Esta es una de las dinámicas más simples del libro — no la enriquezcas demasiado con contenido adicional.", "Habla más lento de lo que crees necesario — la presencia necesita espacio y silencio.", "Funciona excelente como transición entre dinámicas intensas."],
    materiales: ["Espacio en círculo", "Vela central o elemento natural", "Sin música — el silencio es el ambiente"]
  },
  {
    id: 56, titulo: "Caminata al Amanecer", seccion: "Conexión con la Naturaleza", duracion: "45–60", tipo: "Naturaleza", nivel: "Todos", energia: "Silenciosa",
    descripcion: "Caminata en silencio al amanecer para comenzar el día desde la presencia y la naturaleza.",
    objetivo: "Iniciar el día desde la presencia consciente y la conexión con la naturaleza, aprovechando la energía única del amanecer para enraizar el cuerpo y clarificar la mente.",
    fases: [
      { nombre: "Reunión en silencio", tiempo: "5 min", desc: "El grupo se reúne antes del amanecer. Breve presentación de la intención. El silencio comienza antes de caminar." },
      { nombre: "Caminata consciente", tiempo: "30–40 min", desc: "En silencio a ritmo lento. 2-3 pausas breves durante el recorrido para observar, respirar o simplemente estar." },
      { nombre: "Pausa final y compartir", tiempo: "10–12 min", desc: "Detenerse en un punto con buena vista. Minutos de quietud contemplativa. Compartir una reflexión o intención para el día." },
    ],
    frases: ["Permite que el día comience lentamente — sin prisa y sin destino.", "Observa cómo despierta la naturaleza… y también tu propia energía.", "El amanecer no necesita ser interpretado — solo recibido."],
    recomendaciones: ["Revisa el recorrido el día anterior — conocer el terreno te permite guiar con confianza sin interrumpir el silencio.", "Si el clima no acompaña, la caminata puede hacerse igual — la lluvia o el frío también son naturaleza.", "Esta dinámica es especialmente poderosa en los días intermedios del retiro."],
    materiales: ["Entorno natural", "Ropa abrigada", "Silencio total durante el recorrido"]
  },
  {
    id: 57, titulo: "Círculo de Reflexión Nocturna", seccion: "Presencia y atención plena", duracion: "30–45", tipo: "Círculo", nivel: "Todos", energia: "Calmada",
    descripcion: "Espacio de cierre consciente al final del día para integrar emociones y aprendizajes.",
    objetivo: "Crear un espacio de cierre consciente al final de cada día del retiro, donde el grupo pueda compartir reflexiones, emociones y aprendizajes desde la calma y la autenticidad.",
    fases: [
      { nombre: "Desaceleración", tiempo: "5 min", desc: "Sentarse en círculo. Minutos de silencio o respiración consciente para desacelerar después de las actividades del día." },
      { nombre: "Reflexión compartida", tiempo: "20–30 min", desc: "Espacio de conversación relajada. Cada persona habla cuando siente que quiere — sin turno forzado. Usar las categorías de compartir." },
      { nombre: "Cierre nocturno", tiempo: "5–8 min", desc: "Silencio, respiración colectiva o breve meditación relajante para preparar el cuerpo y la mente para el descanso." },
    ],
    frases: ["Cerrar el día con presencia transforma la manera en que integramos lo vivido.", "¿Qué momento del día dejó más huella en ti?", "Lo que dormimos también digiere."],
    recomendaciones: ["Mantén la energía baja y relajada — esta dinámica es un cierre, no una apertura.", "Si la fogata o el exterior son posibles, úsalos — el fuego y el cielo nocturno crean la atmósfera perfecta.", "No alargues demasiado — 30 a 40 minutos es suficiente. El grupo necesita descanso."],
    materiales: ["Velas o fogata", "Espacio en círculo íntimo", "Mantas si es exterior", "Sin música o muy suave"]
  },
  {
    id: 58, titulo: "Ritual de Agradecimiento al Cuerpo", seccion: "Autoaceptación y amor propio", duracion: "40–55", tipo: "Meditación", nivel: "Todos", energia: "Tierna",
    descripcion: "Recorrido corporal para cultivar gratitud y una relación amorosa con el propio cuerpo.",
    objetivo: "Desarrollar una relación más amorosa y consciente con el propio cuerpo, reconociendo todo lo que sostiene y expresa cada día.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Recostarse o sentarse. Respiraciones lentas para comenzar a soltar la tensión del cuerpo antes de dirigir la atención hacia él desde la gratitud." },
      { nombre: "Recorrido corporal", tiempo: "25–30 min", desc: "Recorrido por mente/cabeza, pecho/corazón, pulmones/respiración, manos/brazos, pies/piernas. 4-5 minutos por zona con frases de gratitud." },
      { nombre: "Variante e integración", tiempo: "8–10 min", desc: "Escritura de una carta breve al cuerpo, automasaje consciente, o silencio con manos al corazón. Compartir opcional." },
    ],
    frases: ["Agradece a tu cuerpo por todo lo que ha sostenido hasta hoy.", "Escucha tu cuerpo sin exigencia ni juicio — solo presencia.", "El cuerpo no es un obstáculo que superar — es el hogar desde donde vivimos cada experiencia."],
    recomendaciones: ["Habla desde la ternura — el tono de esta dinámica es el más suave y cuidadoso de todo el retiro.", "Personas con relaciones difíciles con su cuerpo pueden sentir emociones intensas — sostén el espacio con especial cuidado.", "Esta dinámica es especialmente poderosa para grupos con alta autoexigencia."],
    materiales: ["Esterillas o mantas", "Música suave instrumental", "Pañuelos"]
  },
  {
    id: 59, titulo: "Círculo de Cierre del Retiro", seccion: "Cierre y despedida", duracion: "45–60", tipo: "Círculo", nivel: "Todos", energia: "Gratitud",
    descripcion: "Espacio ceremonial para honrar el proceso vivido y despedirse con presencia y humanidad.",
    objetivo: "Crear un espacio ceremonial de cierre que permita al grupo honrar el proceso vivido, compartir desde la autenticidad y despedirse desde la presencia.",
    fases: [
      { nombre: "Apertura ceremonial", tiempo: "8 min", desc: "Reunir al grupo en círculo. Ambiente íntimo con velas. Comenzar con silencio compartido o respiración consciente." },
      { nombre: "El círculo de ofrendas", tiempo: "25–35 min", desc: "Cada persona comparte: un aprendizaje, una emoción presente, algo que agradece del grupo, y lo que se lleva más allá del retiro." },
      { nombre: "Gesto de cierre y despedida", tiempo: "10–15 min", desc: "Elegir un gesto de cierre — abrazo grupal, apagar la vela juntos, carta, respiración colectiva final." },
    ],
    frases: ["Todo proceso necesita tiempo para integrarse — lo vivido aquí seguirá transformándote.", "A veces, los encuentros más simples dejan las transformaciones más profundas.", "Un retiro no termina cuando el grupo se despide — termina cuando lo vivido se integra en la vida."],
    recomendaciones: ["Cuida especialmente tu propio estado en este cierre — los grupos tienden a espejear la emoción del facilitador.", "No apures el cierre — deja que el tiempo necesario fluya.", "Recuerda al grupo que la integración continúa después del retiro."],
    materiales: ["Velas o fogata", "Música suave o silencio ceremonial", "Tarjetas o papel opcional", "Elementos simbólicos del retiro"]
  },
  {
    id: 60, titulo: "Ritual de Intención al Amanecer", seccion: "Presencia y atención plena", duracion: "45–60", tipo: "Naturaleza", nivel: "Todos", energia: "Clara",
    descripcion: "Experiencia al amanecer para sembrar intenciones conscientes para la nueva etapa que comienza.",
    objetivo: "Crear un espacio de conexión interior al amanecer donde los participantes puedan clarificar y sembrar intenciones conscientes para la nueva etapa.",
    fases: [
      { nombre: "Silencio contemplativo", tiempo: "10–15 min", desc: "El grupo permanece en silencio observando cómo aparece la luz. Sin instrucciones — solo presencia. El silencio inicial es sagrado." },
      { nombre: "Respiración e introspección", tiempo: "10 min", desc: "Respiraciones conscientes. Dirigir la atención hacia adentro — observar qué emerge antes de hacer la pregunta de intención." },
      { nombre: "Escritura, gesto y compartir", tiempo: "20–25 min", desc: "Cada persona escribe su intención. Elige cómo sostenerla — compartir, guardar, enterrar o conservar en silencio." },
    ],
    frases: ["La intención no es un destino — es la forma en que eliges caminar.", "Permite que este amanecer sea el primer día de la versión de ti que estás eligiendo ser.", "El amanecer no pregunta si estás listo — simplemente llega. La intención también puede ser así."],
    recomendaciones: ["El silencio contemplativo inicial es sagrado — no lo interrumpas con explicaciones.", "Cuida la distinción entre intención y objetivo — esta diferencia libera la presión del logro.", "Esta dinámica funciona tanto al inicio como al final del retiro."],
    materiales: ["Espacio exterior con vista al horizonte", "Papel y bolígrafos", "Ropa abrigada", "Silencio como ambiente principal"]
  },
  {
    id: 61, titulo: "Meditación de Reconexión Interior", seccion: "Presencia y atención plena", duracion: "30–45", tipo: "Meditación", nivel: "Todos", energia: "Receptiva",
    descripcion: "Pausa consciente para reconectar con la respiración, emociones y necesidades reales del momento.",
    objetivo: "Crear un espacio de escucha interior profunda donde los participantes puedan reconectar con sus emociones, pensamientos y necesidades reales.",
    fases: [
      { nombre: "Preparación", tiempo: "5 min", desc: "Sentarse o recostarse. Respiraciones lentas y profundas para liberar tensión y entrar en el momento presente." },
      { nombre: "Meditación de escucha interior", tiempo: "20–28 min", desc: "Guiar por las cuatro capas: emociones, pensamientos, sensaciones corporales, y necesidades reales. 4-5 minutos por capa con largas pausas." },
      { nombre: "Transición lenta e integración", tiempo: "8 min", desc: "Regresar muy despacio. Escritura o compartir opcional sobre lo que emergió de la escucha interior." },
    ],
    frases: ["Permite que este momento sea un espacio para volver a ti.", "No necesitas resolverlo todo ahora — solo observarlo.", "Escucha aquello que tu interior lleva tiempo intentando decirte."],
    recomendaciones: ["Esta meditación funciona especialmente bien cuando el grupo necesita desacelerar y volver a sí mismo.", "No dirijas hacia lo que crees que el grupo necesita sentir — confía en el proceso de cada persona.", "La transición lenta al finalizar es esencial — el interior necesita tiempo para volver al exterior."],
    materiales: ["Cojines o esterillas", "Música suave o sonidos naturales o silencio", "Iluminación tenue"]
  },
  {
    id: 62, titulo: "Dinámica de Conexión Humana", seccion: "Conexión y empatía", duracion: "45–60", tipo: "Parejas", nivel: "Todos", energia: "Vincular",
    descripcion: "Conversaciones auténticas en parejas o grupos para sentirse genuinamente visto y escuchado.",
    objetivo: "Profundizar la conexión humana dentro del grupo a través de conversaciones auténticas que van más allá de la superficie.",
    fases: [
      { nombre: "Apertura y formato", tiempo: "8 min", desc: "Presenta la intención y el formato elegido. Recuerda el acuerdo: escuchar sin interrumpir ni intentar solucionar." },
      { nombre: "Conversaciones", tiempo: "30–40 min", desc: "Las parejas o grupos exploran las preguntas desde la autenticidad. Tu rol: sostener el espacio, no dirigir las conversaciones." },
      { nombre: "Cierre grupal", tiempo: "8–10 min", desc: "Reunir al grupo. Compartir sensaciones o aprendizajes emergidos. Respiración colectiva de reconocimiento por el encuentro vivido." },
    ],
    frases: ["¿Qué momento de tu vida te transformó más profundamente?", "¿Qué necesitas más en esta etapa de tu vida?", "Sentirse acompañado desde la autenticidad ya transforma la manera en que vivimos una experiencia grupal."],
    recomendaciones: ["Forma las parejas con intención — la conexión más significativa surge a veces entre quienes menos se han hablado.", "Recuerda el acuerdo de escucha antes de comenzar — es la habilidad más difícil y más transformadora.", "Esta dinámica puede cerrar cualquier retiro con la misma fuerza con la que lo abrió."],
    materiales: ["Espacio cálido con iluminación íntima", "Música suave de fondo", "Pañuelos disponibles"]
  },
  {
    id: 63, titulo: "Dinámica del Silencio Compartido", seccion: "Presencia y atención plena", duracion: "20–30", tipo: "Grupal", nivel: "Todos", energia: "Quieta",
    descripcion: "Práctica de presencia colectiva en silencio para profundizar la conexión sin necesidad de palabras.",
    objetivo: "Explorar la conexión grupal más allá del lenguaje verbal, descubriendo que el silencio compartido puede ser una de las formas más profundas de presencia mutua.",
    fases: [
      { nombre: "Entrada", tiempo: "3 min", desc: "Círculo. Ojos que pueden estar abiertos o cerrados. Una respiración colectiva para comenzar juntos." },
      { nombre: "Silencio", tiempo: "12–20 min", desc: "Sin instrucciones adicionales — solo presencia. Pueden mantenerse quietos o moverse suavemente. Sin hablar." },
      { nombre: "Emergencia", tiempo: "5 min", desc: "Salir del silencio lentamente. Una palabra de cada persona sobre cómo fue la experiencia." },
    ],
    frases: ["El silencio compartido es también un lenguaje.", "No hay nada que necesites hacer aquí — solo estar.", "Algunas conexiones no necesitan palabras para ser reales."],
    recomendaciones: ["Esta dinámica parece simple — y lo es. Esa es su poder.", "Algunos participantes encontrarán el silencio incómodo — eso también es información valiosa.", "Funciona especialmente bien al inicio del día o como transición entre momentos intensos."],
    materiales: ["Espacio en círculo", "Vela o elemento natural central", "Silencio total"]
  },
];

const SECCIONES = [...new Set(DINAMICAS.map(d => d.seccion))];
const TIPOS = [...new Set(DINAMICAS.map(d => d.tipo))];

const ACCENTS = {
  "Presencia y atención plena": "#b5a0d4",
  "Conexión y empatía": "#d4a0b5",
  "Sanación emocional": "#a0b5d4",
  "Experiencias filosóficas": "#a0d4a0",
  "Chakras y energía": "#c4a0d4",
  "Viajes chamánicos": "#d4b0a0",
  "Conexión con la Naturaleza": "#a0d4b0",
  "Renacimiento y transformación": "#d4a0a0",
  "Reprogramación mental": "#a0a0d4",
  "Autoaceptación y amor propio": "#d4a0c4",
  "Compasión y bondad": "#a0d4d4",
  "Viajes espirituales específicos": "#c4d4a0",
  "Cierre y despedida": "#d4c4a0",
};

const parseDur = (dur) => {
  const nums = dur.match(/\d+/g);
  if (!nums) return 45;
  return Math.round(nums.reduce((a, b) => a + parseInt(b), 0) / nums.length);
};

const fmtMin = (min) => {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

const fmtClock = (secs) => {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const G = "#c9a96e";
const GD = "rgba(201,169,110,0.5)";
const GF = "rgba(201,169,110,0.12)";
const TX = "#f0ebe8";
const TM = "rgba(240,235,232,0.65)";
const TD = "rgba(240,235,232,0.32)";
const BG = "#0d0810";
const BG2 = "#141018";
const BG3 = "#1b1224";

const SS = { background: BG2, border: `0.5px solid ${GF}`, borderRadius: "3px", color: TM, padding: "7px 10px", fontSize: "12px", cursor: "pointer", outline: "none", fontFamily: "Montserrat, sans-serif" };

function Badge({ text, color = G }) {
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: "3px", fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", background: `${color}22`, color, border: `0.5px solid ${color}44` }}>{text}</span>;
}

function NavBtn({ active, onClick, children }) {
  return <button onClick={onClick} style={{ padding: "6px 16px", background: active ? "rgba(201,169,110,0.12)" : "transparent", border: `0.5px solid ${active ? "rgba(201,169,110,0.3)" : "transparent"}`, borderRadius: "3px", color: active ? G : TD, fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", fontFamily: "Montserrat, sans-serif", transition: "all 0.15s" }}>{children}</button>;
}

function DynamicCard({ d, onClick, favoritos, toggleFav, onAddToPlan }) {
  const ac = ACCENTS[d.seccion] || G;
  const isFav = favoritos.includes(d.id);
  return (
    <div onClick={() => onClick(d)} style={{ background: BG2, border: `0.5px solid ${GF}`, borderTop: `2px solid ${ac}`, borderRadius: "4px", padding: "16px 16px 12px", cursor: "pointer", transition: "transform 0.15s, border-color 0.2s", position: "relative", display: "flex", flexDirection: "column", gap: "7px" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = `${ac}55`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = GF; }}>
      <button onClick={ev => { ev.stopPropagation(); toggleFav(d.id); }} style={{ position: "absolute", top: "10px", right: "10px", background: "none", border: "none", cursor: "pointer", color: isFav ? G : "rgba(201,169,110,0.25)", fontSize: "15px", padding: "2px" }}>{isFav ? "★" : "☆"}</button>
      <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "10px", color: ac, letterSpacing: "0.2em", opacity: 0.8 }}>#{String(d.id).padStart(2, "0")}</span>
      <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "17px", fontWeight: 400, color: TX, lineHeight: 1.2, margin: 0, paddingRight: "18px" }}>{d.titulo}</h3>
      <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "12.5px", fontStyle: "italic", color: TD, lineHeight: 1.4, margin: 0, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{d.descripcion}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "2px" }}>
        <Badge text={`${d.duracion} min`} color={ac} />
        <Badge text={d.tipo} color={GD} />
        <Badge text={d.energia} color="rgba(201,169,110,0.4)" />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "2px" }}>
        <span style={{ fontSize: "9px", letterSpacing: "0.1em", color: TD, textTransform: "uppercase" }}>{d.seccion}</span>
        {onAddToPlan && <button onClick={ev => { ev.stopPropagation(); onAddToPlan(d); }} style={{ background: `${G}15`, border: `0.5px solid ${G}44`, borderRadius: "3px", color: G, fontSize: "10px", fontWeight: 600, padding: "3px 8px", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em" }}>+ Plan</button>}
      </div>
    </div>
  );
}


function Modal({ d, onClose, favoritos, toggleFav, onAddToPlan }) {
  if (!d) return null;
  const ac = ACCENTS[d.seccion] || G;
  const isFav = favoritos.includes(d.id);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "20px", overflowY: "auto" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: BG, border: `1px solid ${ac}44`, borderTop: `3px solid ${ac}`, borderRadius: "6px", padding: "32px", maxWidth: "720px", width: "100%", marginTop: "20px", marginBottom: "20px", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", color: TD, fontSize: "22px", cursor: "pointer", lineHeight: 1 }}>×</button>

        {/* Número y sección */}
        <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "10px", color: ac, letterSpacing: "0.35em", textTransform: "uppercase", marginBottom: "10px", opacity: 0.8 }}>
          Dinámica #{String(d.id).padStart(2, "0")} · {d.seccion}
        </div>

        {/* Título */}
        <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "36px", fontWeight: 300, color: "#f5efe8", lineHeight: 1.08, margin: "0 0 16px" }}>{d.titulo}</h2>

        {/* Badges */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
          <Badge text={`⏱ ${d.duracion} min`} color={ac} />
          <Badge text={d.tipo} color={ac} />
          <Badge text={d.nivel} color={GD} />
          <Badge text={d.energia} color="rgba(201,169,110,0.5)" />
        </div>

        {/* Descripción / narrativa */}
        <div style={{ background: "rgba(255,255,255,0.03)", borderLeft: `2px solid ${ac}`, borderRadius: "0 4px 4px 0", padding: "16px 20px", marginBottom: "20px" }}>
          <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "17px", fontStyle: "italic", color: "rgba(240,235,232,0.82)", lineHeight: 1.65, margin: 0 }}>{d.descripcion}</p>
        </div>

        {/* Objetivo */}
        {d.objetivo && (
          <div style={{ marginBottom: "20px" }}>
            <SectionLabel text="Objetivo" color={ac} />
            <div style={{ background: `${ac}10`, border: `0.5px solid ${ac}22`, borderRadius: "3px", padding: "14px 16px" }}>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "16px", fontStyle: "italic", color: "rgba(240,235,232,0.78)", lineHeight: 1.6, margin: 0 }}>{d.objetivo}</p>
            </div>
          </div>
        )}

        {/* Materiales */}
        <div style={{ marginBottom: "20px" }}>
          <SectionLabel text="Materiales sugeridos" color={ac} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5px" }}>
            {d.materiales.map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", background: "rgba(255,255,255,0.03)", border: "0.5px solid rgba(255,255,255,0.06)", borderRadius: "3px", fontSize: "12px", color: TM }}>
                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: ac, flexShrink: 0, opacity: 0.7 }} />{m}
              </div>
            ))}
          </div>
        </div>

        {/* Fases / Desarrollo */}
        {d.fases && d.fases.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <SectionLabel text="Desarrollo de la dinámica" color={ac} />
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {d.fases.map((f, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "160px 1fr", border: "0.5px solid rgba(255,255,255,0.06)", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ background: `${ac}10`, borderRight: `0.5px solid ${ac}22`, padding: "12px 14px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "3px" }}>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: TX, letterSpacing: "0.03em" }}>{f.nombre}</div>
                    <div style={{ fontSize: "10px", color: ac, letterSpacing: "0.04em" }}>{f.tiempo}</div>
                  </div>
                  <div style={{ padding: "12px 16px" }}>
                    <p style={{ fontSize: "12.5px", color: TM, lineHeight: 1.55, margin: 0 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Frases guía */}
        {d.frases && d.frases.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <SectionLabel text="Frases para acompañar" color={ac} />
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              {d.frases.map((f, i) => (
                <div key={i} style={{ padding: "10px 14px", background: "rgba(72,37,50,0.2)", borderLeft: `1.5px solid ${ac}55`, borderRadius: "0 3px 3px 0" }}>
                  <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "15px", fontStyle: "italic", color: `${ac}cc`, lineHeight: 1.5, margin: 0 }}>{f}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recomendaciones */}
        {d.recomendaciones && d.recomendaciones.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <SectionLabel text="Recomendaciones para facilitar" color={ac} />
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {d.recomendaciones.map((r, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "12.5px", color: TM, lineHeight: 1.5 }}>
                  <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.1em", color: ac, minWidth: "22px", marginTop: "3px" }}>0{i + 1}</span>
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Botones de acción */}
        <div style={{ display: "flex", gap: "8px", paddingTop: "16px", borderTop: `0.5px solid ${GF}` }}>
          {onAddToPlan && (
            <button onClick={() => { onAddToPlan(d); onClose(); }} style={{ flex: 1, padding: "10px", background: `${G}20`, border: `0.5px solid ${G}55`, borderRadius: "3px", color: G, fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", cursor: "pointer", textTransform: "uppercase" }}>
              + Agregar al planificador
            </button>
          )}
          <button onClick={() => toggleFav(d.id)} style={{ flex: 1, padding: "10px", background: isFav ? `${ac}22` : "transparent", border: `0.5px solid ${ac}44`, borderRadius: "3px", color: ac, fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", cursor: "pointer", textTransform: "uppercase" }}>
            {isFav ? "★ Favorito" : "☆ Agregar a favoritos"}
          </button>
          <button onClick={onClose} style={{ padding: "10px 16px", background: "transparent", border: `0.5px solid ${GF}`, borderRadius: "3px", color: TD, fontSize: "11px", cursor: "pointer" }}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ text, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
      <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: color, whiteSpace: "nowrap" }}>{text}</span>
      <div style={{ flex: 1, height: "0.5px", background: "rgba(201,169,110,0.18)" }} />
    </div>
  );
}

function ModoFacilitador({ planDias }) {
  const [diaIdx, setDiaIdx] = useState(0);
  const [bloqueIdx, setBloqueIdx] = useState(0);
  const [segundos, setSegundos] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const [mostrarInfo, setMostrarInfo] = useState(true);
  const [pantallaCompleta, setPantallaCompleta] = useState(false);
  const intervalRef = useRef(null);
  const containerRef = useRef(null);

  const diasConDins = planDias.filter(d => d.bloques.length > 0);

  useEffect(() => {
    if (corriendo) {
      intervalRef.current = setInterval(() => setSegundos(s => s + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [corriendo]);

  const resetTimer = () => { setSegundos(0); setCorriendo(false); };

  const diaActual = diasConDins[diaIdx];
  const bloqueActual = diaActual?.bloques[bloqueIdx];
  const dinActual = DINAMICAS.find(d => d.id === bloqueActual?.dinamicaId);
  const ac = dinActual ? (ACCENTS[dinActual.seccion] || G) : G;
  const durMin = dinActual ? parseDur(dinActual.duracion) : 0;
  const pctTiempo = durMin > 0 ? Math.min((segundos / (durMin * 60)) * 100, 100) : 0;

  const irAnterior = () => {
    if (bloqueIdx > 0) { setBloqueIdx(bloqueIdx - 1); resetTimer(); }
    else if (diaIdx > 0) { setDiaIdx(diaIdx - 1); setBloqueIdx(diasConDins[diaIdx - 1].bloques.length - 1); resetTimer(); }
  };
  const irSiguiente = () => {
    if (diaActual && bloqueIdx < diaActual.bloques.length - 1) { setBloqueIdx(bloqueIdx + 1); resetTimer(); }
    else if (diaIdx < diasConDins.length - 1) { setDiaIdx(diaIdx + 1); setBloqueIdx(0); resetTimer(); }
  };

  const hayAnterior = diaIdx > 0 || bloqueIdx > 0;
  const haySiguiente = diaActual && (bloqueIdx < diaActual.bloques.length - 1 || diaIdx < diasConDins.length - 1);

  const bloqueSiguiente = () => {
    if (!diaActual) return null;
    if (bloqueIdx < diaActual.bloques.length - 1) return DINAMICAS.find(d => d.id === diaActual.bloques[bloqueIdx + 1]?.dinamicaId);
    if (diaIdx < diasConDins.length - 1) return DINAMICAS.find(d => d.id === diasConDins[diaIdx + 1]?.bloques[0]?.dinamicaId);
    return null;
  };
  const proxima = bloqueSiguiente();

  if (diasConDins.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "calc(100vh - 58px)", textAlign: "center", padding: "40px" }}>
        <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "28px", fontWeight: 300, color: TD, fontStyle: "italic", marginBottom: "16px" }}>
          No hay dinámicas en el planificador
        </div>
        <div style={{ fontSize: "13px", color: TD, marginBottom: "24px" }}>
          Agrega dinámicas en el Planificador para usar el Modo Facilitador
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          {DINAMICAS.slice(0, 3).map(d => {
            const ac = ACCENTS[d.seccion] || G;
            return (
              <div key={d.id} style={{ padding: "12px 16px", background: BG2, border: `0.5px solid ${GF}`, borderLeft: `2px solid ${ac}`, borderRadius: "3px", textAlign: "left", maxWidth: "200px" }}>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "14px", color: TX, marginBottom: "4px" }}>{d.titulo}</div>
                <div style={{ fontSize: "10px", color: TD }}>{d.duracion} min</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (!dinActual) return null;

  return (
    <div ref={containerRef} style={{ background: BG, minHeight: "calc(100vh - 58px)", display: "flex", flexDirection: "column" }}>

      {/* Barra superior del facilitador */}
      <div style={{ padding: "10px 24px", borderBottom: `0.5px solid ${GF}`, display: "flex", alignItems: "center", gap: "16px", background: BG }}>

        {/* Selector de día */}
        <div style={{ display: "flex", gap: "4px" }}>
          {diasConDins.map((d, i) => (
            <button key={d.id} onClick={() => { setDiaIdx(i); setBloqueIdx(0); resetTimer(); }} style={{ padding: "4px 10px", background: diaIdx === i ? `${G}20` : "transparent", border: `0.5px solid ${diaIdx === i ? G + "55" : GF}`, borderRadius: "3px", color: diaIdx === i ? G : TD, fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>
              {d.nombre}
            </button>
          ))}
        </div>

        {/* Progreso del día */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1 }}>
          <div style={{ flex: 1, height: "3px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${((bloqueIdx + 1) / diaActual.bloques.length) * 100}%`, background: `linear-gradient(90deg, ${ac}, ${G})`, transition: "width 0.4s" }} />
          </div>
          <span style={{ fontSize: "10px", color: TD, whiteSpace: "nowrap" }}>{bloqueIdx + 1} / {diaActual.bloques.length}</span>
        </div>

        {/* Toggle info */}
        <button onClick={() => setMostrarInfo(v => !v)} style={{ ...SS, padding: "5px 10px", fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: mostrarInfo ? G : TD, border: `0.5px solid ${mostrarInfo ? G + "44" : GF}` }}>
          {mostrarInfo ? "Ocultar info" : "Ver info"}
        </button>
      </div>

      {/* Cuerpo principal */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 24px", position: "relative" }}>

        {/* Línea de acento superior */}
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "120px", height: "2px", background: `linear-gradient(90deg, transparent, ${ac}, transparent)` }} />

        {/* Número y sección */}
        <div style={{ textAlign: "center", marginBottom: "12px" }}>
          <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "13px", color: ac, letterSpacing: "0.35em", textTransform: "uppercase", opacity: 0.8 }}>
            #{String(dinActual.id).padStart(2, "0")} · {dinActual.seccion}
          </span>
        </div>

        {/* Título grande */}
        <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 300, color: "#f5efe8", lineHeight: 1.05, margin: "0 0 24px", textAlign: "center", maxWidth: "900px" }}>
          {dinActual.titulo}
        </h1>

        {/* Badges */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", marginBottom: "32px" }}>
          <Badge text={`${dinActual.duracion} min`} color={ac} />
          <Badge text={dinActual.tipo} color={GD} />
          <Badge text={dinActual.nivel} color={GD} />
          <Badge text={dinActual.energia} color="rgba(201,169,110,0.45)" />
        </div>

        {/* Info expandible */}
        {mostrarInfo && (
          <div style={{ maxWidth: "720px", width: "100%", marginBottom: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ background: "rgba(255,255,255,0.03)", borderLeft: `2px solid ${ac}`, padding: "16px 20px", borderRadius: "0 4px 4px 0" }}>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "18px", fontStyle: "italic", color: "rgba(240,235,232,0.78)", lineHeight: 1.6, margin: 0 }}>{dinActual.descripcion}</p>
            </div>

            <div>
              <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: ac, marginBottom: "8px" }}>Materiales</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {dinActual.materiales.map((m, i) => (
                  <span key={i} style={{ padding: "5px 12px", background: "rgba(255,255,255,0.04)", border: `0.5px solid ${GF}`, borderRadius: "3px", fontSize: "12px", color: TM }}>{m}</span>
                ))}
              </div>
            </div>

            {bloqueActual?.nota && (
              <div style={{ background: `${ac}10`, border: `0.5px solid ${ac}33`, borderRadius: "4px", padding: "12px 16px" }}>
                <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: ac, marginBottom: "5px" }}>Nota del facilitador</div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "15px", fontStyle: "italic", color: TM, lineHeight: 1.5 }}>{bloqueActual.nota}</div>
              </div>
            )}
          </div>
        )}

        {/* Cronómetro */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
          {/* Barra de progreso circular texto */}
          <div style={{ position: "relative", width: "160px", height: "160px" }}>
            <svg viewBox="0 0 160 160" style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
              <circle cx="80" cy="80" r="72" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
              <circle cx="80" cy="80" r="72" fill="none" stroke={ac} strokeWidth="4"
                strokeDasharray={`${2 * Math.PI * 72}`}
                strokeDashoffset={`${2 * Math.PI * 72 * (1 - pctTiempo / 100)}`}
                strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 0.5s" }}
              />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px" }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "32px", fontWeight: 300, color: TX, lineHeight: 1, letterSpacing: "0.02em" }}>
                {fmtClock(segundos)}
              </div>
              <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: TD, textTransform: "uppercase" }}>
                / {fmtMin(durMin)}
              </div>
            </div>
          </div>

          {/* Controles cronómetro */}
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button onClick={() => setCorriendo(v => !v)} style={{ width: "44px", height: "44px", borderRadius: "50%", background: corriendo ? `${ac}22` : `${G}18`, border: `0.5px solid ${corriendo ? ac + "55" : G + "44"}`, color: corriendo ? ac : G, fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {corriendo ? "⏸" : "▶"}
            </button>
            <button onClick={resetTimer} style={{ width: "36px", height: "36px", borderRadius: "50%", background: "transparent", border: `0.5px solid ${GF}`, color: TD, fontSize: "14px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>↺</button>
          </div>
        </div>

        {/* Navegación */}
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <button onClick={irAnterior} disabled={!hayAnterior} style={{ padding: "10px 22px", background: "transparent", border: `0.5px solid ${hayAnterior ? GF : "rgba(255,255,255,0.04)"}`, borderRadius: "3px", color: hayAnterior ? TM : "rgba(255,255,255,0.12)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: hayAnterior ? "pointer" : "default" }}>
            ← Anterior
          </button>

          {/* Progreso puntitos */}
          <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
            {diaActual.bloques.map((_, i) => (
              <button key={i} onClick={() => { setBloqueIdx(i); resetTimer(); }} style={{ width: i === bloqueIdx ? "20px" : "6px", height: "6px", borderRadius: "3px", background: i === bloqueIdx ? ac : (i < bloqueIdx ? `${ac}55` : "rgba(255,255,255,0.1)"), border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }} />
            ))}
          </div>

          <button onClick={irSiguiente} disabled={!haySiguiente} style={{ padding: "10px 22px", background: haySiguiente ? `${ac}18` : "transparent", border: `0.5px solid ${haySiguiente ? ac + "44" : "rgba(255,255,255,0.04)"}`, borderRadius: "3px", color: haySiguiente ? ac : "rgba(255,255,255,0.12)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: haySiguiente ? "pointer" : "default" }}>
            Siguiente →
          </button>
        </div>

        {/* Próxima dinámica */}
        {proxima && (
          <div style={{ marginTop: "24px", padding: "10px 16px", background: "rgba(255,255,255,0.02)", border: `0.5px solid ${GF}`, borderRadius: "3px", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: TD }}>A continuación</span>
            <span style={{ width: "0.5px", height: "14px", background: GF }} />
            <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "14px", color: TM }}>{proxima.titulo}</span>
            <span style={{ fontSize: "10px", color: TD }}>· {proxima.duracion} min</span>
          </div>
        )}

        {!haySiguiente && (
          <div style={{ marginTop: "24px", padding: "10px 20px", background: `${G}12`, border: `0.5px solid ${G}33`, borderRadius: "3px" }}>
            <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "14px", fontStyle: "italic", color: GD }}>Última dinámica del programa</span>
          </div>
        )}
      </div>

      {/* Miniatura lateral — lista del día */}
      <div style={{ padding: "12px 24px", borderTop: `0.5px solid ${GF}`, display: "flex", gap: "6px", overflowX: "auto", background: BG }}>
        {diaActual.bloques.map((b, i) => {
          const d = DINAMICAS.find(x => x.id === b.dinamicaId);
          if (!d) return null;
          const bac = ACCENTS[d.seccion] || G;
          const isActive = i === bloqueIdx;
          return (
            <button key={b.id} onClick={() => { setBloqueIdx(i); resetTimer(); }} style={{ flexShrink: 0, padding: "8px 12px", background: isActive ? `${bac}18` : "transparent", border: `0.5px solid ${isActive ? bac + "55" : GF}`, borderTop: `2px solid ${bac}`, borderRadius: "3px", color: isActive ? TX : TD, fontSize: "11px", textAlign: "left", cursor: "pointer", minWidth: "130px", maxWidth: "160px", transition: "all 0.2s" }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "13px", color: isActive ? TX : TM, lineHeight: 1.2, marginBottom: "3px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.titulo}</div>
              <div style={{ fontSize: "9px", color: TD }}>{d.duracion} min</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── PLANIFICADOR ─────────────────────────────────────────────
function Planificador({ favoritos, toggleFav, onDiasChange }) {
  const [dias, setDias] = useState([{ id: 1, nombre: "Día 1", bloques: [] }]);
  const [diaActivo, setDiaActivo] = useState(1);
  const [busqueda, setBusqueda] = useState("");
  const [filtroSeccion, setFiltroSeccion] = useState("Todas");
  const [seleccionada, setSeleccionada] = useState(null);
  const [nombreRetiro, setNombreRetiro] = useState("Mi Retiro");
  const [editandoNombre, setEditandoNombre] = useState(false);

  useEffect(() => { onDiasChange && onDiasChange(dias, nombreRetiro); }, [dias, nombreRetiro]);

  const diaActual = dias.find(d => d.id === diaActivo) || dias[0];
  const totalMinDia = diaActual.bloques.reduce((s, b) => s + parseDur(DINAMICAS.find(d => d.id === b.dinamicaId)?.duracion || "0"), 0);
  const totalMinTodo = dias.reduce((s, d) => s + d.bloques.reduce((ss, b) => ss + parseDur(DINAMICAS.find(x => x.id === b.dinamicaId)?.duracion || "0"), 0), 0);
  const totalDins = dias.reduce((s, d) => s + d.bloques.length, 0);

  const agregarDia = () => {
    const newId = Math.max(...dias.map(d => d.id)) + 1;
    const nd = { id: newId, nombre: `Día ${newId}`, bloques: [] };
    setDias(prev => [...prev, nd]);
    setDiaActivo(newId);
  };
  const eliminarDia = (id) => {
    if (dias.length === 1) return;
    const rest = dias.filter(d => d.id !== id);
    setDias(rest);
    if (diaActivo === id) setDiaActivo(rest[0]?.id || 1);
  };
  const agregarAlPlan = (din) => {
    setDias(prev => prev.map(d => d.id === diaActivo ? { ...d, bloques: [...d.bloques, { id: Date.now(), dinamicaId: din.id, nota: "" }] } : d));
  };
  const eliminarBloque = (bid) => setDias(prev => prev.map(d => d.id === diaActivo ? { ...d, bloques: d.bloques.filter(b => b.id !== bid) } : d));
  const moverBloque = (bid, dir) => {
    setDias(prev => prev.map(d => {
      if (d.id !== diaActivo) return d;
      const idx = d.bloques.findIndex(b => b.id === bid);
      const arr = [...d.bloques];
      const sw = idx + dir;
      if (sw < 0 || sw >= arr.length) return d;
      [arr[idx], arr[sw]] = [arr[sw], arr[idx]];
      return { ...d, bloques: arr };
    }));
  };
  const actualizarNota = (bid, nota) => setDias(prev => prev.map(d => d.id === diaActivo ? { ...d, bloques: d.bloques.map(b => b.id === bid ? { ...b, nota } : b) } : d));

  const dinsFiltradas = useMemo(() => DINAMICAS.filter(d => {
    const mb = busqueda === "" || d.titulo.toLowerCase().includes(busqueda.toLowerCase());
    const ms = filtroSeccion === "Todas" || d.seccion === filtroSeccion;
    return mb && ms;
  }), [busqueda, filtroSeccion]);

  return (
    <div style={{ display: "flex", height: "calc(100vh - 58px)", overflow: "hidden" }}>
      {/* Panel izquierdo */}
      <div style={{ width: "320px", flexShrink: 0, borderRight: `0.5px solid ${GF}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "14px", borderBottom: `0.5px solid ${GF}`, display: "flex", flexDirection: "column", gap: "7px" }}>
          <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: GD }}>Biblioteca</div>
          <input value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Buscar..." style={{ ...SS, padding: "7px 10px", width: "100%", boxSizing: "border-box" }} />
          <select value={filtroSeccion} onChange={e => setFiltroSeccion(e.target.value)} style={{ ...SS, width: "100%" }}>
            <option>Todas</option>
            {SECCIONES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
          {dinsFiltradas.map(d => {
            const ac = ACCENTS[d.seccion] || G;
            const yaEsta = diaActual.bloques.some(b => b.dinamicaId === d.id);
            return (
              <div key={d.id} style={{ display: "flex", alignItems: "center", gap: "9px", padding: "9px 10px", marginBottom: "3px", background: yaEsta ? `${ac}08` : BG2, border: `0.5px solid ${yaEsta ? ac + "33" : GF}`, borderLeft: `2px solid ${ac}`, borderRadius: "3px", cursor: "pointer" }}
                onClick={() => setSeleccionada(d)}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "14px", color: TX, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.titulo}</div>
                  <div style={{ fontSize: "10px", color: TD, marginTop: "2px" }}>{d.duracion} min · {d.tipo}</div>
                </div>
                <button onClick={ev => { ev.stopPropagation(); agregarAlPlan(d); }} style={{ background: yaEsta ? `${ac}22` : `${G}15`, border: `0.5px solid ${yaEsta ? ac + "55" : G + "44"}`, borderRadius: "3px", color: yaEsta ? ac : G, fontSize: "16px", width: "26px", height: "26px", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Panel derecho */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "12px 20px", borderBottom: `0.5px solid ${GF}`, display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
          {editandoNombre ? (
            <input autoFocus value={nombreRetiro} onChange={e => setNombreRetiro(e.target.value)} onBlur={() => setEditandoNombre(false)} onKeyDown={e => e.key === "Enter" && setEditandoNombre(false)} style={{ ...SS, fontFamily: "Cormorant Garamond, serif", fontSize: "18px", fontWeight: 300, color: TX, background: "transparent", border: `0.5px solid ${G}55`, padding: "3px 8px" }} />
          ) : (
            <span onClick={() => setEditandoNombre(true)} title="Clic para editar" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "20px", fontWeight: 300, color: TX, cursor: "text", borderBottom: `0.5px dashed ${GF}` }}>{nombreRetiro}</span>
          )}
          <div style={{ display: "flex", gap: "12px", marginLeft: "auto", alignItems: "center" }}>
            {[{ v: totalDins, l: "dinámicas" }, { v: fmtMin(totalMinTodo), l: "total" }, { v: fmtMin(totalMinDia), l: "este día" }].map((s, i) => (
              <div key={i} style={{ textAlign: "center", padding: "0 10px", borderLeft: i > 0 ? `0.5px solid ${GF}` : "none" }}>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "20px", color: G, lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: "8px", letterSpacing: "0.15em", textTransform: "uppercase", color: TD }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "3px", padding: "10px 20px 0", borderBottom: `0.5px solid ${GF}`, overflowX: "auto" }}>
          {dias.map(d => (
            <div key={d.id} style={{ display: "flex", alignItems: "center" }}>
              <button onClick={() => setDiaActivo(d.id)} style={{ padding: "6px 14px", background: diaActivo === d.id ? BG3 : "transparent", border: `0.5px solid ${diaActivo === d.id ? G + "44" : "transparent"}`, borderBottom: diaActivo === d.id ? `2px solid ${G}` : "2px solid transparent", borderRadius: "3px 3px 0 0", color: diaActivo === d.id ? G : TD, fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", fontFamily: "Montserrat, sans-serif", whiteSpace: "nowrap" }}>
                {d.nombre} {d.bloques.length > 0 && <span style={{ opacity: 0.5, fontSize: "9px" }}>({d.bloques.length})</span>}
              </button>
              {dias.length > 1 && <button onClick={() => eliminarDia(d.id)} style={{ background: "none", border: "none", color: TD, cursor: "pointer", fontSize: "11px", padding: "0 3px", opacity: 0.5 }}>×</button>}
            </div>
          ))}
          <button onClick={agregarDia} style={{ padding: "6px 12px", background: "transparent", border: `0.5px solid ${GF}`, borderRadius: "3px", color: GD, fontSize: "11px", cursor: "pointer", marginLeft: "4px" }}>+ Día</button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
          {diaActual.bloques.length === 0 ? (
            <div style={{ textAlign: "center", padding: "50px 20px", border: `1px dashed ${GF}`, borderRadius: "6px", marginTop: "8px" }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "20px", color: TD, fontStyle: "italic", marginBottom: "6px" }}>Este día está vacío</div>
              <div style={{ fontSize: "11px", color: TD }}>Usa el + en el panel izquierdo</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {diaActual.bloques.map((bloque, idx) => {
                const din = DINAMICAS.find(d => d.id === bloque.dinamicaId);
                if (!din) return null;
                const ac = ACCENTS[din.seccion] || G;
                return (
                  <div key={bloque.id} style={{ background: BG2, border: `0.5px solid ${GF}`, borderLeft: `3px solid ${ac}`, borderRadius: "0 4px 4px 0", padding: "12px 14px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", flexShrink: 0, width: "24px" }}>
                      <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "16px", color: ac }}>{idx + 1}</span>
                      <button onClick={() => moverBloque(bloque.id, -1)} disabled={idx === 0} style={{ background: "none", border: "none", color: idx === 0 ? "rgba(255,255,255,0.08)" : TD, cursor: idx === 0 ? "default" : "pointer", fontSize: "11px", padding: "1px", lineHeight: 1 }}>▲</button>
                      <button onClick={() => moverBloque(bloque.id, 1)} disabled={idx === diaActual.bloques.length - 1} style={{ background: "none", border: "none", color: idx === diaActual.bloques.length - 1 ? "rgba(255,255,255,0.08)" : TD, cursor: idx === diaActual.bloques.length - 1 ? "default" : "pointer", fontSize: "11px", padding: "1px", lineHeight: 1 }}>▼</button>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "8px", marginBottom: "6px" }}>
                        <div>
                          <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "16px", color: TX, lineHeight: 1.2, marginBottom: "4px" }}>{din.titulo}</div>
                          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                            <Badge text={`${din.duracion} min`} color={ac} />
                            <Badge text={din.tipo} color={GD} />
                            <Badge text={din.energia} color="rgba(201,169,110,0.4)" />
                          </div>
                        </div>
                        <button onClick={() => eliminarBloque(bloque.id)} style={{ background: "none", border: "none", color: "rgba(255,80,80,0.4)", cursor: "pointer", fontSize: "16px", flexShrink: 0, padding: "0 2px", lineHeight: 1 }}>×</button>
                      </div>
                      <input value={bloque.nota} onChange={e => actualizarNota(bloque.id, e.target.value)} placeholder="Nota para este momento..." onClick={e => e.stopPropagation()} style={{ ...SS, width: "100%", boxSizing: "border-box", fontSize: "11px", background: "rgba(255,255,255,0.03)", border: "0.5px solid rgba(255,255,255,0.06)", padding: "5px 8px", color: TM }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {seleccionada && <Modal d={seleccionada} onClose={() => setSeleccionada(null)} favoritos={favoritos} toggleFav={toggleFav} onAddToPlan={(din) => { agregarAlPlan(din); setSeleccionada(null); }} />}
    </div>
  );
}

// ── EXPLORAR ─────────────────────────────────────────────────
function Explorar({ favoritos, toggleFav, soloFavoritos }) {
  const [busqueda, setBusqueda] = useState("");
  const [filtroSeccion, setFiltroSeccion] = useState("Todas");
  const [filtroTipo, setFiltroTipo] = useState("Todos");
  const [filtroNivel, setFiltroNivel] = useState("Todos");
  const [seleccionada, setSeleccionada] = useState(null);

  const filtradas = useMemo(() => DINAMICAS.filter(d => {
    const mb = busqueda === "" || d.titulo.toLowerCase().includes(busqueda.toLowerCase()) || d.descripcion.toLowerCase().includes(busqueda.toLowerCase()) || d.seccion.toLowerCase().includes(busqueda.toLowerCase());
    const ms = filtroSeccion === "Todas" || d.seccion === filtroSeccion;
    const mt = filtroTipo === "Todos" || d.tipo === filtroTipo;
    const mn = filtroNivel === "Todos" || d.nivel === filtroNivel;
    const mf = !soloFavoritos || favoritos.includes(d.id);
    return mb && ms && mt && mn && mf;
  }), [busqueda, filtroSeccion, filtroTipo, filtroNivel, soloFavoritos, favoritos]);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "22px 24px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "22px" }}>
        {[{ label: "Dinámicas", valor: "63" }, { label: "Secciones", valor: SECCIONES.length }, { label: "Resultados", valor: filtradas.length }, { label: "Favoritos", valor: favoritos.length }].map((s, i) => (
          <div key={i} style={{ background: BG2, border: `0.5px solid ${GF}`, borderRadius: "4px", padding: "12px 14px", textAlign: "center" }}>
            <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "26px", fontWeight: 300, color: G }}>{s.valor}</div>
            <div style={{ fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: TD, marginTop: "2px" }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "18px", alignItems: "center" }}>
        <input type="text" placeholder="Buscar dinámicas..." value={busqueda} onChange={e => setBusqueda(e.target.value)} style={{ ...SS, flex: "1", minWidth: "180px", padding: "7px 12px" }} />
        <select value={filtroSeccion} onChange={e => setFiltroSeccion(e.target.value)} style={SS}>
          <option>Todas</option>
          {SECCIONES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={filtroTipo} onChange={e => setFiltroTipo(e.target.value)} style={SS}>
          <option>Todos</option>
          {TIPOS.map(t => <option key={t}>{t}</option>)}
        </select>
        <select value={filtroNivel} onChange={e => setFiltroNivel(e.target.value)} style={SS}>
          <option>Todos</option>
          <option>Intermedio</option>
          <option>Profundo</option>
        </select>
        {(busqueda || filtroSeccion !== "Todas" || filtroTipo !== "Todos" || filtroNivel !== "Todos") && (
          <button onClick={() => { setBusqueda(""); setFiltroSeccion("Todas"); setFiltroTipo("Todos"); setFiltroNivel("Todos"); }} style={{ ...SS, color: GD, border: `0.5px solid ${GF}` }}>Limpiar</button>
        )}
      </div>
      {filtradas.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "20px", color: TD, fontStyle: "italic" }}>No se encontraron dinámicas</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "12px" }}>
          {filtradas.map(d => <DynamicCard key={d.id} d={d} onClick={setSeleccionada} favoritos={favoritos} toggleFav={toggleFav} />)}
        </div>
      )}
      {seleccionada && <Modal d={seleccionada} onClose={() => setSeleccionada(null)} favoritos={favoritos} toggleFav={toggleFav} />}
    </div>
  );
}


// ── EXPORTAR ─────────────────────────────────────────────────
function Exportar({ planDias, nombreRetiro, favoritos }) {
  const [copiado, setCopiado] = useState(false);
  const previewRef = useRef(null);

  const parseDurLocal = (dur) => {
    const nums = dur.match(/\d+/g);
    if (!nums) return 45;
    return Math.round(nums.reduce((a, b) => a + parseInt(b), 0) / nums.length);
  };
  const fmtMinLocal = (min) => {
    if (min < 60) return `${min} min`;
    const h = Math.floor(min / 60);
    const m = min % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  };

  const diasConDins = planDias.filter(d => d.bloques.length > 0);
  const totalDins = diasConDins.reduce((s, d) => s + d.bloques.length, 0);
  const totalMin = diasConDins.reduce((s, d) => s + d.bloques.reduce((ss, b) => ss + parseDurLocal(DINAMICAS.find(x => x.id === b.dinamicaId)?.duracion || "0"), 0), 0);

  const todosLosMateriales = useMemo(() => {
    const mats = new Set();
    diasConDins.forEach(d => d.bloques.forEach(b => {
      const din = DINAMICAS.find(x => x.id === b.dinamicaId);
      din?.materiales.forEach(m => mats.add(m));
    }));
    return [...mats].sort();
  }, [diasConDins]);

  const generarTexto = useCallback(() => {
    let txt = `PROGRAMA DE RETIRO\n${nombreRetiro}\n${"─".repeat(50)}\n\n`;
    txt += `Total: ${totalDins} dinámicas · ${fmtMinLocal(totalMin)}\n\n`;
    diasConDins.forEach(dia => {
      const minDia = dia.bloques.reduce((s, b) => s + parseDurLocal(DINAMICAS.find(d => d.id === b.dinamicaId)?.duracion || "0"), 0);
      txt += `${dia.nombre.toUpperCase()} · ${fmtMinLocal(minDia)}\n${"─".repeat(30)}\n`;
      dia.bloques.forEach((b, i) => {
        const din = DINAMICAS.find(d => d.id === b.dinamicaId);
        if (!din) return;
        txt += `${i + 1}. ${din.titulo}\n`;
        txt += `   ${din.duracion} min · ${din.tipo} · ${din.energia}\n`;
        txt += `   ${din.descripcion}\n`;
        if (b.nota) txt += `   Nota: ${b.nota}\n`;
        txt += `   Materiales: ${din.materiales.join(", ")}\n\n`;
      });
    });
    txt += `\nLISTA DE MATERIALES\n${"─".repeat(30)}\n`;
    todosLosMateriales.forEach(m => { txt += `• ${m}\n`; });
    return txt;
  }, [diasConDins, nombreRetiro, totalDins, totalMin, todosLosMateriales]);

  const copiarTexto = () => {
    navigator.clipboard.writeText(generarTexto()).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    });
  };


  const vacio = diasConDins.length === 0;

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 24px" }}>

      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "11px", color: GD, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "8px" }}>Exportar</div>
        <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "36px", fontWeight: 300, color: TX, margin: "0 0 8px" }}>{nombreRetiro}</h2>
        <div style={{ fontSize: "12px", color: TD }}>Genera el programa de tu retiro en distintos formatos para compartir o imprimir</div>
      </div>

      {vacio ? (
        <div style={{ textAlign: "center", padding: "60px 24px", border: `1px dashed ${GF}`, borderRadius: "6px" }}>
          <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "22px", color: TD, fontStyle: "italic", marginBottom: "8px" }}>El planificador está vacío</div>
          <div style={{ fontSize: "12px", color: TD }}>Agrega dinámicas en el Planificador para generar el programa</div>
        </div>
      ) : (
        <>
          {/* Stats resumen */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "32px" }}>
            {[
              { v: totalDins, l: "Dinámicas" },
              { v: diasConDins.length, l: "Días" },
              { v: fmtMinLocal(totalMin), l: "Duración total" },
              { v: todosLosMateriales.length, l: "Materiales únicos" },
            ].map((s, i) => (
              <div key={i} style={{ background: BG2, border: `0.5px solid ${GF}`, borderRadius: "4px", padding: "14px", textAlign: "center" }}>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "28px", fontWeight: 300, color: G }}>{s.v}</div>
                <div style={{ fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: TD, marginTop: "3px" }}>{s.l}</div>
              </div>
            ))}
          </div>

          {/* Botón de exportación */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "12px", marginBottom: "36px" }}>

            {/* Copiar texto */}
            <div style={{ background: BG2, border: `0.5px solid ${GF}`, borderRadius: "4px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div>
                <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: GD, marginBottom: "6px" }}>Compartir programa</div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "18px", color: TX, marginBottom: "6px" }}>Copiar al portapapeles</div>
                <div style={{ fontSize: "12px", color: TD, lineHeight: 1.5 }}>Copia todo el programa como texto para pegar en WhatsApp, email o cualquier documento.</div>
              </div>
              <button onClick={copiarTexto} style={{ padding: "11px 16px", background: copiado ? "rgba(160,212,176,0.15)" : `${G}18`, border: `0.5px solid ${copiado ? "#a0d4b0" : G + "55"}`, borderRadius: "3px", color: copiado ? "#a0d4b0" : G, fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                {copiado ? "✓ Copiado" : "⎘ Copiar texto"}
              </button>
            </div>
          </div>

          {/* Preview del programa */}
          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: GD, marginBottom: "16px" }}>Vista previa del programa</div>

            {diasConDins.map(dia => {
              const minDia = dia.bloques.reduce((s, b) => s + parseDurLocal(DINAMICAS.find(d => d.id === b.dinamicaId)?.duracion || "0"), 0);
              return (
                <div key={dia.id} style={{ marginBottom: "28px" }}>
                  {/* Cabecera día */}
                  <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "12px", paddingBottom: "10px", borderBottom: `0.5px solid ${GF}` }}>
                    <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "22px", fontWeight: 300, color: TX }}>{dia.nombre}</div>
                    <div style={{ fontSize: "10px", color: TD, letterSpacing: "0.1em" }}>{dia.bloques.length} dinámicas · {fmtMinLocal(minDia)}</div>
                  </div>

                  {/* Lista de dinámicas */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {dia.bloques.map((b, i) => {
                      const din = DINAMICAS.find(d => d.id === b.dinamicaId);
                      if (!din) return null;
                      const ac = ACCENTS[din.seccion] || G;
                      return (
                        <div key={b.id} style={{ display: "flex", gap: "0", background: BG2, border: `0.5px solid ${GF}`, borderLeft: `2px solid ${ac}`, borderRadius: "0 3px 3px 0", overflow: "hidden" }}>
                          {/* Número */}
                          <div style={{ width: "36px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: `${ac}10`, borderRight: `0.5px solid ${ac}22` }}>
                            <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "14px", color: ac, opacity: 0.8 }}>{i + 1}</span>
                          </div>
                          {/* Info */}
                          <div style={{ flex: 1, padding: "10px 14px", display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                            <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "15px", color: TX, flex: "1", minWidth: "160px" }}>{din.titulo}</div>
                            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                              <span style={{ fontSize: "10px", color: ac, padding: "1px 7px", background: `${ac}15`, border: `0.5px solid ${ac}33`, borderRadius: "3px", letterSpacing: "0.05em" }}>{din.duracion} min</span>
                              <span style={{ fontSize: "10px", color: TD, padding: "1px 7px", background: "rgba(255,255,255,0.04)", border: `0.5px solid ${GF}`, borderRadius: "3px" }}>{din.tipo}</span>
                              <span style={{ fontSize: "10px", color: TD, padding: "1px 7px", background: "rgba(255,255,255,0.04)", border: `0.5px solid ${GF}`, borderRadius: "3px" }}>{din.energia}</span>
                            </div>
                          </div>
                          {/* Nota indicador */}
                          {b.nota && (
                            <div style={{ width: "4px", background: `${G}40`, flexShrink: 0 }} title={b.nota} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lista de materiales */}
          <div style={{ background: BG2, border: `0.5px solid ${GF}`, borderRadius: "4px", padding: "20px 24px" }}>
            <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: GD, marginBottom: "14px" }}>
              Lista de materiales · {todosLosMateriales.length} ítems
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "6px" }}>
              {todosLosMateriales.map((m, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 10px", background: "rgba(255,255,255,0.03)", border: `0.5px solid ${GF}`, borderRadius: "3px", fontSize: "12px", color: TM }}>
                  <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: G, flexShrink: 0, opacity: 0.6 }} />
                  {m}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ── APP ──────────────────────────────────────────────────────
export default function App() {
  const [vista, setVista] = useState("explorar");
  const [favoritos, setFavoritos] = useState([]);
  const [planDias, setPlanDias] = useState([{ id: 1, nombre: "Día 1", bloques: [] }]);
  const [nombreRetiro, setNombreRetiro] = useState("Mi Retiro");

  const toggleFav = (id) => setFavoritos(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  const totalPlan = planDias.reduce((s, d) => s + d.bloques.length, 0);

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "Montserrat, sans-serif", color: TX }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap'); *{box-sizing:border-box} ::-webkit-scrollbar{width:4px;height:4px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:rgba(201,169,110,0.2);border-radius:2px} input,select,button{font-family:Montserrat,sans-serif}`}</style>

      <div style={{ background: BG, borderBottom: `0.5px solid ${GF}`, padding: "0 24px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: vista === "planificador" || vista === "facilitador" ? "100%" : "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "58px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "3px", height: "26px", background: `linear-gradient(180deg, ${G}, #7a3a5a)` }} />
            <div>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "17px", fontWeight: 300, color: "#f5efe8", lineHeight: 1 }}>Retiros Holísticos</div>
              <div style={{ fontSize: "8px", letterSpacing: "0.3em", textTransform: "uppercase", color: GD, marginTop: "2px" }}>Guía de Dinámicas</div>
            </div>
          </div>
          <nav style={{ display: "flex", gap: "4px" }}>
            <NavBtn active={vista === "explorar"} onClick={() => setVista("explorar")}>Explorar</NavBtn>
            <NavBtn active={vista === "favoritos"} onClick={() => setVista("favoritos")}>
              Favoritos {favoritos.length > 0 && `(${favoritos.length})`}
            </NavBtn>
            <NavBtn active={vista === "planificador"} onClick={() => setVista("planificador")}>
              Planificador {totalPlan > 0 && `(${totalPlan})`}
            </NavBtn>
            <NavBtn active={vista === "facilitador"} onClick={() => setVista("facilitador")}>
              <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: vista === "facilitador" ? G : (totalPlan > 0 ? "#a0d4b0" : TD), display: "inline-block", flexShrink: 0 }} />
                Facilitador
              </span>
            </NavBtn>
            <NavBtn active={vista === "exportar"} onClick={() => setVista("exportar")}>
              <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                Exportar {totalPlan > 0 && <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#a0d4b0", display: "inline-block" }} />}
              </span>
            </NavBtn>
          </nav>
        </div>
      </div>

      {vista === "explorar" && <Explorar favoritos={favoritos} toggleFav={toggleFav} soloFavoritos={false} />}
      {vista === "favoritos" && <Explorar favoritos={favoritos} toggleFav={toggleFav} soloFavoritos={true} />}
      {vista === "planificador" && (
        <Planificador
          favoritos={favoritos}
          toggleFav={toggleFav}
          onDiasChange={(d, n) => { setPlanDias(d); if (n) setNombreRetiro(n); }}
        />
      )}
      {vista === "facilitador" && <ModoFacilitador planDias={planDias} />}
      {vista === "exportar" && <Exportar planDias={planDias} nombreRetiro={nombreRetiro} favoritos={favoritos} />}

      {vista !== "planificador" && vista !== "facilitador" && (
        <div style={{ borderTop: `0.5px solid ${GF}`, padding: "14px 24px", textAlign: "center", marginTop: vista === "exportar" ? "0" : "40px" }}>
          <div style={{ fontSize: "8px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(201,169,110,0.22)" }}>
            Retiros Holísticos · Guía de Dinámicas · v4.0 · App completa
          </div>
        </div>
      )}
    </div>
  );
}
