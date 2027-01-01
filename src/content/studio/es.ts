import type { StudioCopy } from "./types";

export const es: StudioCopy = {
  metaTitle: "Estudio de animación 3D de máquinas",
  metaDescription: "Brifion crea animaciones 3D en corte que muestran cómo funcionan las máquinas, además de vídeos de seguridad laboral, explicativos, anuncios y cortometrajes.",
  ui: { skip: "Ir al contenido", language: "Elegir idioma", play: "Reproducir {title}, {duration}", chat: "Escribir por WhatsApp", email: "Enviar un correo", consult: "Contacto", footer: "Animación 3D para fabricantes y constructores de maquinaria.", mainSite: "Sitio principal (en indonesio)" },
  hero: { eyebrow: "Estudio de animación", title: "¿Difícil de explicar?", accent: "Lo animamos.", intro: "Hacemos vídeos animados para empresas: cortes 3D de máquinas, inducciones de seguridad, anuncios y cortometrajes. Júzguenos por los trabajos de esta página.", cta: "Hablar de su vídeo", watch: "Ver los trabajos", reel: "Avance sin sonido de ocho cortometrajes animados de Brifion", reelPlay: "Reproducir avance", reelPause: "Pausar avance" },
  machines: {
    eyebrow: "Máquinas en corte 3D", title: "Vea cómo funciona la máquina por dentro", intro: "Para fabricantes que necesitan explicar sus equipos a compradores, operarios o visitantes de ferias. Aceptamos proyectos del Reino Unido, Estados Unidos, Indonesia y otros países.",
    process: "Equipos de proceso", marine: "Barcos e ingeniería naval",
    note: "Son películas conceptuales de Brifion, no proyectos de clientes. Los mezcladores y la bomba son ilustraciones generales, no modelos concretos. Hechas con código y ayuda de IA; algunas usan narración de IA. Los vídeos están en inglés.",
    items: {
      "z-blade-mixer": { title: "Mezclador de doble brazo con palas en Z", synopsis: "Algunos materiales son demasiado densos para removerlos. Dos palas giran a distinta velocidad para estirarlos y plegarlos.", alt: "Corte de un mezclador con dos palas rojas que pliegan material blanco y rojo." },
      "rotor-stator-mixer": { title: "Mezclador rotor-estátor", synopsis: "El líquido sube, sale despedido y se corta en las ranuras del anillo. Entran gotas grandes y salen gotas pequeñas.", alt: "Cabezal mezclador que gira dentro de un anillo ranurado, rodeado de gotas amarillas." },
      "piston-pump": { title: "Bomba de pistón neumática", synopsis: "Demasiado espeso para verterlo. El aire empuja un pistón ancho, dos bolas pequeñas hacen de válvulas y sale la misma cantidad en ambas carreras.", alt: "Corte de una bomba de pistón con dos bolas de acero como válvulas." },
      "steam-engine": { title: "Máquina de vapor de triple expansión", synopsis: "Un solo suministro de vapor, usado tres veces, para girar un eje de hélice.", alt: "Corte de los cilindros de una máquina de vapor naval con pistón y válvulas." },
      submarine: { title: "Cómo se sumerge y emerge un submarino", synopsis: "Dos cascos con tanques vacíos entre ellos. Si sale el aire, se hunde. Si vuelve a entrar, sube.", alt: "Submarino cortado a lo largo bajo el agua, con las salas interiores a la vista." },
      lighthouse: { title: "De una pequeña lámpara al destello de un faro", synopsis: "La lámpara nunca parpadea. Siga su luz por la lente de Fresnel y descubra el peso que, al caer, lo hace girar todo.", alt: "Engranajes de latón que hacen girar la lente del faro." },
      "ship-steering": { title: "Cómo la rueda del timón mueve la pala", synopsis: "Siga el cabo: desde la rueda, alrededor del tambor, a través de la cubierta y hasta el timón de un gran velero.", alt: "Corte de la popa de un barco de madera con cabos y caña del timón." },
    },
  },
  films: {
    eyebrow: "Cortometrajes", title: "Ocho películas originales, completas de principio a fin", intro: "Cada una dura más de un minuto y tiene su propia historia, personajes, música y efectos de sonido.",
    method: "Cada imagen está dibujada con código escrito con ayuda de IA, sin generadores de imágenes ni de vídeo. Las personas marcan la dirección y aprueban el resultado.", methodLink: "Vea cómo se hacen en ALL CAPS",
    items: {
      gong: { synopsis: "Un carnero enorme demuestra cariño a cabezazos. Su pequeña amiga busca algo lo bastante fuerte para aguantarlos.", alt: "Carnero de grandes cuernos frente a una niña con un gong en un campo de té." },
      "wrong-poncho": { synopsis: "Noche de lluvia, dos motos, dos ponchos rojos idénticos. Dos niños se suben detrás del padre equivocado.", alt: "Padre con casco en moto con su hijo en una noche lluviosa de ciudad." },
      "big-breath": { synopsis: "Un niño pequeño se cae y toma tanto aire que arrastra toda la sala. Su hermana tiene que hacerlo reír.", alt: "Dos hermanos sentados en la alfombra del salón, rodeados de juguetes." },
      "everyone-stands-still": { synopsis: "Rara usa muletas y no puede correr tras el tren de su amiga. Se pinta a sí misma caminando, tabla a tabla, junto a la vía.", alt: "Niña con abrigo rojo y muletas que sostiene un martillo en un prado." },
      "last-delivery-east": { synopsis: "El cartero y el perro del pueblo son enemigos desde hace años, hasta que la última carta va dirigida a la casa del perro.", alt: "Cartero de azul y un perro detrás de una valla en un día de nieve." },
      forte: { synopsis: "Durante nueve años ha golpeado el techo por el piano del piso de arriba. Una noche, a las siete, no suena nada.", alt: "Hombre en pijama que sonríe y levanta una escoba hacia el techo entre notas musicales." },
      "wolf-side": { synopsis: "Un niño miente dos veces sobre un lobo. La tercera vez el lobo es real y no acude nadie.", alt: "Niño que grita que viene el lobo junto a la valla de un prado." },
      "no-dog-has-ever-died": { synopsis: "Ella le cuenta las películas a su marido ciego y, en su versión, nunca muere nadie.", alt: "Pareja mayor en un sofá de noche con un perro dormido delante." },
    },
  },
  explainers: {
    eyebrow: "Vídeos explicativos", title: "También explicamos datos, ciencia y procedimientos", intro: "El mismo método sirve para su producto, sus cifras o sus procedimientos de trabajo.",
    science: { title: "Ask for a Friend", synopsis: "Hay veinte vacunas, cien desconocidos y ningún mapa de quién conoce a quién. ¿A quién se las da? Un corto sobre la paradoja de la amistad.", alt: "Multitud con faroles en la noche, unida por líneas de luz." },
    clips: {
      "cara-kerja-drone": { title: "Cómo funciona un dron", note: "Explicación técnica, en indonesio", alt: "Animación de píxeles de un dron rojo sobre arrozales." },
      "how-a-watch-keeps-time": { title: "Dentro de un reloj de bolsillo", note: "Corte del tren de engranajes", alt: "Animación de píxeles de los engranajes de un reloj de bolsillo." },
      "buffett-snowball": { title: "La bola de nieve de Buffett", note: "Cifras convertidas en historia", alt: "Animación de píxeles de una bola de nieve con dinero y fábricas." },
      "oyen-popcorn": { title: "Oyen: Popcorn", note: "Un personaje para redes sociales", alt: "Animación de píxeles de un gato naranja en una máquina de palomitas." },
    },
  },
  cinematic: {
    title: "Estilo cinematográfico para aperturas y campañas", intro: "Para cuando su marca necesita atmósfera más que explicación. Avances sin sonido.",
    clips: {
      "black-hole": { title: "Caída a un agujero negro", alt: "Astronauta flotando frente a un agujero negro brillante." },
      "hurricane-galaxy": { title: "Una tormenta con forma de galaxia", alt: "Tormenta blanca en espiral sobre el mar azul, vista desde arriba." },
      "everything-is-connected": { title: "Todo está conectado", alt: "Raíces de árbol que brillan bajo tierra al atardecer." },
    },
  },
  services: {
    eyebrow: "Servicios", title: "Vídeos que podemos hacer para usted",
    items: [
      { title: "Cortes de máquinas y explicación de productos", body: "Mostramos el interior de su producto y cómo funciona, incluso lo que una cámara no puede grabar.", points: ["Secciones con componentes rotulados", "Para reuniones de venta, ferias y sitios web", "Texto y narración en inglés o indonesio"] },
      { title: "Vídeos de seguridad y procedimientos", body: "Explicamos las normas, los equipos de protección y las rutas de evacuación a personal nuevo, visitas y contratistas.", points: ["El guion sigue sus propios procedimientos", "Contenido revisado y aprobado por su equipo de seguridad", "Texto y narración en inglés o indonesio"] },
      { title: "Anuncios y contenido vertical", body: "Vídeos cortos para Reels, TikTok y Shorts que van al grano desde el primer segundo.", points: ["9:16, 1:1 o 16:9", "Un personaje propio para su marca", "Música y efectos de sonido"] },
      { title: "Cortometrajes de marca", body: "Una historia de uno a dos minutos para una campaña, un lanzamiento o la presentación de la empresa.", points: ["Historia y personajes originales", "Storyboard aprobado antes de producir", "Entrega en MP4 Full HD"] },
    ],
  },
  steps: {
    eyebrow: "Cómo trabajamos", title: "Usted aprueba la historia antes de que dibujemos",
    items: [
      { title: "Brief", body: "Acordamos el objetivo, el público, la duración y dónde se mostrará el vídeo." },
      { title: "Guion y storyboard", body: "Usted revisa las palabras y el orden de las imágenes antes de empezar la producción." },
      { title: "Producción por etapas", body: "Primero ve un fragmento inicial y luego seguimos hasta completar el vídeo." },
      { title: "Revisión y entrega", body: "Hacemos los cambios acordados y entregamos los archivos finales, listos para publicar." },
    ],
  },
  closing: { title: "¿Tiene una máquina, un procedimiento o una historia que explicar?", body: "Envíenos un breve resumen. Acordamos alcance, plazos y coste antes de producir." },
  waMessage: "Hola, Brifion. He visto la página de su estudio de animación y me gustaría hablar de un vídeo para nuestra empresa.",
};
