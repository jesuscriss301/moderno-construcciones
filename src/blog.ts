/** Artículos del blog. Cada bloque: { h?: subtítulo, p?: párrafo, list?: viñetas } */
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // AAAA-MM-DD
  cover: string; // nombre de la foto en public/img sin extensión
  body: { h?: string; p?: string; list?: string[] }[];
};

export const POSTS: Post[] = [
  {
    slug: 'acabados-para-arrendar-o-habitar',
    title: '¿Arrendar o habitar? Cómo escoger los acabados de tu vivienda',
    description:
      'Cómo elegir los acabados de una vivienda según su uso: resistencia y colores neutros para arrendar, más inversión en lo cotidiano para habitar.',
    date: '2026-11-20',
    cover: 'remodelacion-sala',
    body: [
      {
        h: 'Antes de elegir, define para qué es la vivienda',
        p: 'Elegir acabados no empieza en el almacén ni en la foto que viste en redes. Empieza con una pregunta sencilla: ¿esta vivienda es para arrendar o para habitar? No es lo mismo un espacio que va a pasar por varias manos que una casa donde vas a vivir por mucho tiempo. Santiago Ramírez, quien dirige Moderno Construcciones, ha compartido una idea que sirve como punto de partida: los acabados dependen del uso que le vayas a dar a la vivienda. Cuando eso está claro, las decisiones se vuelven más fáciles y evitas gastos que no aportan.'
      },
      {
        h: 'Si la idea es arrendar: resistencia y mantenimiento fácil',
        p: 'Cuando el objetivo es arrendar, conviene pensar como quien cuida el inmueble a largo plazo. Los materiales deben resistir el uso diario, limpiarse sin complicaciones y verse bien con el paso del tiempo. También ayuda elegir colores neutros, porque combinan con cualquier mueble y no obligan a redecorar entre un inquilino y otro. En baños y cocinas, por ejemplo, un enchape de buena calidad y una grifería resistente dan menos dolores de cabeza que una pieza muy llamativa pero delicada.',
        list: [
          'Pisos y enchapes resistentes al uso y a la humedad.',
          'Superficies lisas, fáciles de limpiar y sin rincones que acumulen suciedad.',
          'Colores neutros en muros, pisos y muebles, para que el espacio se adapte a distintos gustos.',
          'Carpintería sencilla, con herrajes firmes y mantenimiento básico.',
          'Iluminación suficiente, que haga ver bien cada espacio.'
        ]
      },
      {
        h: 'Si la idea es habitar: invierte en lo que usas todos los días',
        p: 'Cuando la vivienda es para ti, la conversación cambia. Vale la pena poner más presupuesto en lo que usas a diario: la cocina, los baños y la carpintería a medida. Son los espacios donde pasas más tiempo y donde una buena decisión se nota con el uso. Una cocina con cajones que abren suave, un baño con buena luz y una ducha cómoda, o un closet que de verdad se ajusta a tu ropa, hacen más por tu día a día que un detalle decorativo que solo se ve al entrar.'
      },
      {
        h: 'El equilibrio también es una decisión inteligente',
        p: 'No todo tiene que ser lujo ni todo tiene que ser lo más económico. Puedes invertir en las piezas que más se usan y elegir opciones sencillas en las zonas de paso. Lo importante es que cada decisión tenga una razón: que el material aguante, que sea fácil de mantener y que te guste de verdad. Así evitas cambiar algo dos veces por haberlo elegido solo por el precio o solo por la apariencia.'
      },
      {
        h: 'Hazte estas preguntas antes de comprar',
        p: 'Antes de decidir, revisa cómo vives. ¿Cuántas personas usan la cocina? ¿Hay niños o mascotas? ¿Recibes visitas con frecuencia? ¿Piensas arrendar más adelante? ¿Qué te molesta hoy de tu casa? Las respuestas te dicen dónde conviene gastar y dónde puedes ahorrar. También te ayudan a conversar con quien va a ejecutar la obra, porque no es lo mismo cotizar con un rumbo claro que cambiar de idea sobre la marcha.'
      },
      {
        h: 'Conversemos sobre tu proyecto',
        p: 'En Moderno Construcciones te acompañamos en esa decisión: revisamos el espacio, entendemos si la vivienda es para arrendar o para habitar y te proponemos acabados que tengan sentido para tu caso. No hay una fórmula única, pero sí decisiones más acertadas cuando se piensan con calma. Escríbenos por WhatsApp al +57 301 601 5779 y cuéntanos qué tienes en mente. Con gusto te orientamos y, si lo necesitas, agendamos una visita a tu casa en Medellín, el Valle de Aburrá o el Oriente Antioqueño.'
      }
    ]
  },
  {
    slug: 'antes-de-remodelar-tu-bano',
    title: 'Qué revisar antes de remodelar tu baño',
    description:
      'Qué revisar antes de remodelar un baño: redes y desagües, impermeabilización, ventilación, enchapes, grifería, divisiones y muebles.',
    date: '2026-11-27',
    cover: 'bano-despues',
    body: [
      {
        h: 'El baño se remodela desde abajo',
        p: 'Cuando pensamos en remodelar un baño, lo primero que viene a la mente son los enchapes y la grifería. Sin embargo, la parte que más importa está debajo y detrás de lo que se ve. Antes de tumbar el primer azulejo, conviene revisar cómo están las redes hidráulicas y los desagües: si hay fugas, si el agua sale con buena presión, si los sifones están bien ubicados y si la pendiente lleva el agua hacia donde debe. Cambiar una tubería después de terminar la obra es mucho más costoso que hacerlo al principio.'
      },
      {
        h: 'La impermeabilización no es un detalle',
        p: 'Un baño recibe agua todos los días, y la humedad es una de las causas más frecuentes de daños en muros, pisos y cielos de otros espacios. Por eso la impermeabilización debe hacerse con el material adecuado y siguiendo las indicaciones del fabricante. También hay que revisar los encuentros entre piso y muro, las esquinas, la zona de la ducha y el desagüe. Si esa base queda bien hecha, el enchape y la grifería lucen y duran como se espera.'
      },
      {
        h: 'Ventilación y luz natural: un baño que respira',
        p: 'La humedad necesita salir. Si el baño tiene ventana, aprovéchala; si no, conviene revisar la extracción mecánica y dejar una ruta de aire. La luz natural también cambia por completo la sensación del espacio, así que vale la pena pensar si se puede ampliar una ventana o si la iluminación artificial debe compensar esa ausencia. Un baño bien ventilado se mantiene más seco y se siente más agradable.'
      },
      {
        h: 'Materiales y piezas que sí hacen diferencia',
        p: 'Cuando la base está resuelta, llega el momento de elegir lo visible. Estas son algunas decisiones que conviene tener claras:',
        list: [
          'Enchape de gran formato: menos juntas, una superficie más limpia y una lectura más amplia del espacio.',
          'Grifería empotrada: deja la pared despejada y facilita la limpieza, siempre que la instalación se haga con cuidado.',
          'División en vidrio: separa la ducha sin cerrar la luz ni hacer que el baño se sienta pequeño.',
          'Mueble de lavamanos: resuelve el almacenamiento y debe ir de acuerdo con el espacio disponible.',
          'Espejo con luz LED: ilumina el rostro sin sombras y ayuda a que el baño se vea más amplio.'
        ]
      },
      {
        h: 'Piensa en el uso diario y en el mantenimiento',
        p: 'Antes de comprar, pregúntate quién usa el baño y cómo lo usa. Si hay niños, personas mayores o visitas frecuentes, la seguridad y la comodidad pesan. También piensa en la limpieza: entre menos rincones y juntas tenga el diseño, más fácil será mantenerlo. Y no olvides la iluminación general, la del espejo y la de la ducha; una buena distribución de la luz evita sombras incómodas.'
      },
      {
        h: 'Organicemos el proyecto con calma',
        p: 'En Moderno Construcciones revisamos el baño completo antes de proponer: redes, impermeabilización, ventilación, materiales y carpintería. Así se evita improvisar y se puede cotizar con claridad. Si estás pensando en remodelar tu baño, escríbenos por WhatsApp al +57 301 601 5779 y cuéntanos cómo es el espacio y qué te gustaría cambiar. Agendamos una visita en Medellín, el Valle de Aburrá o el Oriente Antioqueño y revisamos juntos el siguiente paso.'
      }
    ]
  },
  {
    slug: 'carpinteria-a-medida-vs-muebles-prefabricados',
    title: 'Carpintería a medida o muebles prefabricados: ¿qué te conviene?',
    description:
      'Carpintería a medida o muebles prefabricados: cómo comparar aprovechamiento del espacio, durabilidad, diseño y tiempos para acertar.',
    date: '2026-12-04',
    cover: 'casa-premium-vestier',
    body: [
      {
        h: 'No es una competencia: es una decisión de uso',
        p: 'Cuando llega el momento de amueblar un espacio, aparece la misma duda: ¿compro un mueble prefabricado o mando a hacer carpintería a medida? Ninguna opción es mejor en todos los casos. La respuesta depende del espacio, de cuánto lo uses y de lo que esperes del mueble. Piensa también en cuántas personas viven allí, en si recibes visitas y en si el espacio debe cambiar de función con el tiempo. Lo importante es comparar con criterio, sin dejarse llevar solo por el precio de la etiqueta ni por una foto bonita.'
      },
      {
        h: 'Aprovechamiento del espacio: ahí está la gran diferencia',
        p: 'Un mueble prefabricado viene con medidas estándar y debe adaptarse a lo que hay. A veces encaja bien; muchas otras deja huecos, obliga a sacrificar un rincón o no llega hasta el techo. La carpintería a medida se diseña para el lugar: aprovecha muros, columnas, techos inclinados y espacios pequeños. En un apartamento con medidas difíciles, esa diferencia se nota en cada centímetro y en la cantidad de cosas que puedes guardar.'
      },
      {
        h: 'Durabilidad: materiales y ensamble',
        p: 'La duración no depende solo de si el mueble es a medida o prefabricado, sino de los materiales, los herrajes y la forma como se arma. Un mueble a medida con buen tablero, cantos bien protegidos y herrajes de calidad puede acompañarte por mucho tiempo. Uno prefabricado también puede durar si es de buena factura, aunque conviene revisar cómo se comporta con la humedad y el peso. La diferencia suele estar en el detalle: un canto mal terminado o una bisagra débil se notan con el uso.'
      },
      {
        h: 'Diseño: cuando quieres algo que no existe en el almacén',
        p: 'Si tienes una idea clara de cómo quieres tu closet, tu cocina o tu mueble de televisión, la carpintería a medida te permite decidir distribución, colores, materiales y detalles. Puedes integrar iluminación, esconder cables, resolver un paso o hacer que el mueble dialogue con la arquitectura del lugar. Los prefabricados ofrecen opciones prácticas y probadas, pero no siempre permiten esa personalización.'
      },
      {
        h: 'Tiempos y cuándo sí sirve lo prefabricado',
        p: 'La carpintería a medida requiere diseño, medición en obra, fabricación e instalación. Por eso no es la opción más rápida si necesitas resolver un espacio de un día para otro. Los muebles prefabricados tienen sentido en varios escenarios:',
        list: [
          'Cuando el espacio es estándar y el mueble ya encaja bien.',
          'Cuando necesitas una solución rápida o provisional.',
          'Cuando el presupuesto es limitado y buscas algo funcional.',
          'Cuando encontraste una pieza que resuelve tu necesidad sin obras.'
        ]
      },
      {
        h: 'Un taller propio hace la diferencia',
        p: 'En Moderno Construcciones fabricamos la carpintería en nuestro taller propio y medimos en obra antes de cortar. Eso nos permite ajustar el diseño al espacio real y controlar el proceso de principio a fin. Si estás comparando opciones, escríbenos por WhatsApp al +57 301 601 5779 y cuéntanos qué necesitas. Revisamos tu espacio, te mostramos alternativas y te ayudamos a decidir qué conviene de verdad para tu casa, tu oficina o tu proyecto en Medellín, el Valle de Aburrá o el Oriente Antioqueño.'
      }
    ]
  }
];
