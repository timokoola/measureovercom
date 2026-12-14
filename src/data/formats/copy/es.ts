import type { FormatId } from '../catalog.ts';
import type { Editorial, HubCopy } from '../editorial.ts';

const BRAND = ' | MeasureOver';

export const esHub: HubCopy = {
  title: `Tamaños de papel en mm, cm y píxeles${BRAND}`,
  description:
    'Medidas de la serie A y B, carta, tabloide, pósteres (50×70, 70×100) y fotos de laboratorio. Milímetros, centímetros, pulgadas y píxeles a 300, 150 y 72 ppp.',
  h1: 'Tamaños de papel',
  intro: [
    'Aquí están las hojas que se piden en España y las que aparecen en un pedido sueco de póster o de foto: la serie A, la serie B, carta, legal y tabloide, los pósteres de centímetros exactos y los tamaños de laboratorio. Cada ficha da milímetros, centímetros, pulgadas y los píxeles a 300, 150 y 72 ppp, y dice con qué hoja vecina se confunde.',
    'La serie A y la B salen de ISO 216:2007, los tamaños recortados en milímetros. Un póster de 50×70 no es un A2 ni un B2, y una foto de 10×15 no es un 4×6 pulgadas: la diferencia son unos milímetros, los justos para que el papel no entre en el marco. El folio, en España, casi nunca significa una sola medida.',
    'MeasureOver, la herramienta, mide una foto contra los A (del A6 al A0) y contra carta, legal y tabloide. El resto de esta lista es referencia para encargar el papel: la herramienta no tiene un botón de 50×70 ni de B2.',
  ],
  groups: {
    'iso-a': {
      title: 'Serie A',
      blurb:
        'Del A0 al A6. Cada hoja es la mitad de la anterior, con la proporción √2. El A4 es el folio de uso diario.',
    },
    'iso-b': {
      title: 'Serie B',
      blurb:
        'Tamaños intermedios de ISO 216. El B1 y el B2 se parecen al 70×100 y al 50×70, y no son lo mismo: sobran 7 mm.',
    },
    na: {
      title: 'Carta, legal y tabloide',
      blurb:
        'Hojas definidas en pulgadas. Carta es el Letter de Estados Unidos; legal no es el oficio latinoamericano.',
    },
    poster: {
      title: 'Pósteres',
      blurb:
        'Centímetros justos, los de los marcos: 30×40, 40×50, 50×70, 70×100 y el 61×91.',
    },
    photo: {
      title: 'Fotos de laboratorio',
      blurb:
        'Del 9×13 al 20×30. Son centímetros de copistería, no los tamaños en pulgadas de nombre parecido.',
    },
    folio: {
      title: 'Folio',
      blurb:
        'En la papelería es un A4. En una tabla antigua, en una imprenta o en un controlador de impresora, son otras tres hojas.',
    },
  },
  faqs: [
    {
      q: '¿El folio es un A4?',
      a: 'En una papelería de España, sí: un paquete de folios es papel A4, 210 × 297 mm. El folio tradicional medía 215 × 315 mm, algunas imprentas anuncian 22 × 32 cm, y muchos controladores llaman Folio a una hoja de 8,5 × 13 pulgadas. La ficha del folio separa las cuatro.',
    },
    {
      q: '¿Qué póster se pide en España?',
      a: 'El habitual es el 50×70 cm (500 × 700 mm). Por encima está el 70×100 cm. Ninguno de los dos es un formato ISO: el B2 mide 500 × 707 mm y el B1, 707 × 1000 mm.',
    },
    {
      q: '¿La herramienta mide todos estos tamaños?',
      a: 'No. Mide contra A6, A5, A4, A3, A2, A1, A0, carta, legal y tabloide, que son los diez tamaños del programa. Las fichas de la serie B, de los pósteres y de las fotos sirven para encargar el papel o el marco con la cifra correcta.',
    },
  ],
};

export const esCopy: Record<FormatId, Editorial> = {
  a0: {
    label: 'A0',
    h1: 'Tamaño A0',
    title: `¿Cuánto mide el A0? 841 × 1189 mm${BRAND}`,
    description:
      'El A0 mide 841 × 1189 mm (84,1 × 118,9 cm). La norma lo define como 1 m²; recortado se queda en 999.949 mm². Píxeles a 300, 150 y 72 ppp.',
    summary:
      'El A0 mide 841 × 1189 mm. Es el pliego de partida de la serie A: 1 m² antes de redondear, 999.949 mm² ya recortado.',
    lead: [
      'El A0 mide 841 × 1189 mm, es decir 84,1 × 118,9 cm o 33,11 × 46,81 pulgadas. ISO 216 lo define como una hoja de 1 m² con proporción √2; al dejar los lados en milímetros enteros, la superficie pasa a 999.949 mm², 51 mm² por debajo del metro exacto. Esa es la cifra que hay que dar a la imprenta, no «un metro cuadrado» a ojo.',
      'De este pliego sale el resto de la serie: dos A1, cuatro A2, ocho A3 y dieciséis A4. En la pared es un plano a escala generosa o el fondo de una exposición. En una impresora de casa no cabe, y a 300 ppp el archivo ronda los 9.933 × 14.043 píxeles.',
    ],
    uses: [
      'Planos de arquitectura e ingeniería cuando el detalle no cabe en un A1',
      'Plantillas a tamaño real y bocetos de mural',
      'Fondos de exposición y pruebas de color de gran formato',
      'Pliego madre: dieciséis A4 salen de un solo A0',
    ],
    watchout:
      'No es el póster de 70×100 cm ni el B0. El 70×100 mide 700 × 1000 mm, más estrecho y más bajo. El B0 mide 1000 × 1414 mm: gana en los dos lados y es otra fila de la norma. Si el archivo dice A0, el corte es 841 × 1189 mm.',
    faqs: [
      {
        q: '¿Cuánto mide un A0 en centímetros y en pulgadas?',
        a: '84,1 × 118,9 cm, que son 33,11 × 46,81 pulgadas. La medida que manda, la de ISO 216, es 841 × 1189 mm.',
      },
      {
        q: '¿Cuántos A4 entran en un A0?',
        a: 'Dieciséis. Cada paso parte la hoja por la mitad y del A0 al A4 hay cuatro pasos: 2 elevado a 4.',
      },
      {
        q: '¿Se puede exportar un A0 a 300 ppp?',
        a: 'MeasureOver parte de 300 ppp y baja la resolución si el navegador no puede generar un archivo tan grande. En un A0 eso pasa casi siempre. Para un pliego que se ve de lejos, muchas imprentas aceptan 150 ppp.',
      },
    ],
  },
  a1: {
    label: 'A1',
    h1: 'Tamaño A1',
    title: `Tamaño A1: 594 × 841 mm, planos y póster${BRAND}`,
    description:
      'El A1 mide 594 × 841 mm (59,4 × 84,1 cm), la mitad de un A0. No es un 61×91 ni un 70×100. Píxeles a 300, 150 y 72 ppp.',
    summary:
      'El A1 mide 594 × 841 mm, la mitad de un A0. Es hoja de planos y de póster técnico, más pequeña que un 70×100.',
    lead: [
      'El A1 mide 594 × 841 mm (59,4 × 84,1 cm, 23,39 × 33,11 pulgadas). Es un A0 partido por el lado largo: misma proporción de la serie, mitad de superficie. Dos A2 juntos lo reconstruyen.',
      'En un estudio es la hoja del plano que aún se puede colgar sin ocupar la pared entera, y el póster técnico de una feria. No es el 61×91 ni el 70×100: esos son centímetros de marco, más anchos y, en el 70×100, también más altos.',
    ],
    uses: [
      'Planos que ya no caben en un A2 y sobran en un A0',
      'Pósteres de congreso y láminas de presentación',
      'Patrones grandes de costura o de carpintería',
      'Rotafolio en algunos soportes europeos, si el caballete admite 594 mm de ancho',
    ],
    watchout:
      'Un marco de 61×91 cm tiene 610 × 910 mm de hueco. El A1, con 594 × 841 mm, queda holgado y con otra proporción: sobra marco, no es que «entre justito». El 70×100 es otra liga, 700 × 1000 mm.',
    faqs: [
      {
        q: '¿Cuánto mide el A1 en centímetros?',
        a: '59,4 × 84,1 cm. En pulgadas, 23,39 × 33,11. La medida de corte es 594 × 841 mm.',
      },
      {
        q: '¿El A1 es la mitad del A0?',
        a: 'Sí. El lado largo del A1 (841 mm) es el lado corto del A0, y el lado corto del A1 es la mitad del lado largo del A0, redondeada al milímetro.',
      },
      {
        q: '¿Cabe un A1 en un marco de 70×100?',
        a: 'Cabe con mucho aire: el A1 es 106 mm más estrecho y 159 mm más bajo. No es el póster para el que se fabrica ese marco. Si quieres llenarlo, el archivo tiene que ser 700 × 1000 mm.',
      },
    ],
  },
  a2: {
    label: 'A2',
    h1: 'Tamaño A2',
    title: `Tamaño A2 en píxeles y mm: 420 × 594${BRAND}`,
    description:
      'El A2 mide 420 × 594 mm (42 × 59,4 cm). Más pequeño que un póster de 50×70. Sirve para láminas y dibujo. Píxeles a 300, 150 y 72 ppp.',
    summary:
      'El A2 mide 420 × 594 mm. Es la lámina grande de dibujo, y es claramente más pequeña que un póster de 50×70 cm.',
    lead: [
      'El A2 mide 420 × 594 mm (42 × 59,4 cm, 16,54 × 23,39 pulgadas). Doblado por el lado largo da un A3; dos A2 hacen un A1. Es la hoja en la que un dibujo de figura o un cartel de escaparate aún se maneja sobre la mesa.',
      'Quien pide «un póster» en una tienda de marcos suele recibir un 50×70, no un A2. El 50×70 mide 500 × 700 mm: 80 mm más ancho y 106 mm más alto. No es un redondeo, es otra pieza.',
    ],
    uses: [
      'Dibujo de figura y láminas de portafolio',
      'Carteles de escaparate cuando el A3 se queda corto',
      'Planos de un detalle, a una escala en la que el A3 ya comprime',
      'Pruebas de imprenta antes de subir a A1',
    ],
    watchout:
      'Ni el 40×50 ni el 50×70 sustituyen a un A2. El 40×50 (400 × 500 mm) es más pequeño y más cuadrado, proporción 4:5. El 50×70 es más grande. Si el PDF está maquetado a 420 × 594 mm, pídele a la imprenta un A2, no «el póster de siempre».',
    faqs: [
      {
        q: '¿Cuánto mide un A2 en centímetros y en pulgadas?',
        a: '42 × 59,4 cm, o 16,54 × 23,39 pulgadas. En milímetros, que es como lo corta la norma: 420 × 594.',
      },
      {
        q: '¿Cuántos píxeles tiene un A2 a 300 ppp?',
        a: '4.961 × 7.016 px a 300 ppp. A 150 ppp la cifra cae a la mitad, más o menos, y es lo que muchas imprentas piden si el cartel se ve de pie, no en la mano.',
      },
      {
        q: '¿Un A2 entra en un marco de 50×70?',
        a: 'Entra, pero flotando: le sobran 80 mm de ancho y 106 mm de alto al marco. Con un paspartú ancho puede quedar bien; sin él, se ve el cartón.',
      },
    ],
  },
  a3: {
    label: 'A3',
    h1: 'Tamaño A3',
    title: `Tamaño A3 en milímetros: 297 × 420 mm${BRAND}`,
    description:
      'El A3 mide 297 × 420 mm (29,7 × 42 cm), el doble de un A4. No es un tabloide ni un 30×40. Tabla en cm, pulgadas y píxeles.',
    summary:
      'El A3 mide 297 × 420 mm, el doble de un A4. En España es el «doble folio» de uso diario y no coincide con el tabloide ni con el 30×40.',
    lead: [
      'El A3 mide 297 × 420 mm (29,7 × 42 cm, 11,69 × 16,54 pulgadas). Es el doble de un A4: el lado corto del A3 es el lado largo del A4. Quien en España pide un doble folio, en la práctica, se refiere a esto.',
      'Sirve para un dibujo que en A4 se queda pequeño, un menú, un póster de mostrador o un plano de mobiliario. No llega al A2 (420 × 594 mm) y no coincide con las hojas americanas ni con el marco de 30×40.',
    ],
    uses: [
      'Dibujos, láminas de portafolio y planos de una estancia',
      'Pósteres de mostrador y cartas de restaurante',
      'Dos páginas A4 enfrentadas, en una sola hoja',
      'Pruebas de un cartel antes de pasarlo a A2 o a 50×70',
    ],
    watchout:
      'El tabloide mide 279,4 × 431,8 mm: 17,6 mm más estrecho y 11,8 mm más alto que el A3. El marco de 30×40 cm es 300 × 400 mm, 3 mm más ancho y 20 mm más bajo. Un A3 no entra en ese marco sin recortar los 20 mm de alto. Si el archivo es A3, no marques «tabloide» en el controlador.',
    faqs: [
      {
        q: '¿Cuánto mide un A3 en centímetros y en pulgadas?',
        a: '29,7 × 42 cm, o 11,69 × 16,54 pulgadas. La medida de la norma es 297 × 420 mm.',
      },
      {
        q: '¿El A3 es el doble de un A4?',
        a: 'Sí. Dos A4 por el lado largo hacen un A3, y un A3 doblado devuelve un A4 con la misma proporción.',
      },
      {
        q: '¿Cuántos píxeles tiene un A3 a 300 ppp?',
        a: '3.508 × 4.961 px. Es un archivo que un ordenador de mesa exporta sin drama. A 150 ppp basta si el cartel se cuelga y no se lee de cerca.',
      },
    ],
  },
  a4: {
    label: 'A4',
    h1: 'Tamaño A4',
    title: `Tamaño A4 estándar: 210 × 297 mm${BRAND}`,
    description:
      'El A4 mide 210 × 297 mm (21 × 29,7 cm). En España se pide como folio, aunque el folio antiguo era mayor. No es igual que la carta estadounidense.',
    summary:
      'El A4 mide 210 × 297 mm. Es el folio de la papelería en España y el tamaño de impresora por defecto, distinto de la carta y del 20×30.',
    lead: [
      'El A4 mide 210 × 297 mm (21 × 29,7 cm, 8,27 × 11,69 pulgadas). Es la hoja de la impresora, del informe y de la fotocopia. En una papelería española, «un paquete de folios» es esto. El folio anterior a la norma, 215 × 315 mm, es otra hoja: la ficha del folio las separa.',
      'Dos A5 salen de un A4, y dos A4 hacen un A3. La proporción es la de la serie, √2, recortada al milímetro. A 300 ppp son 2.480 × 3.508 px, la exportación que MeasureOver usa en esta hoja cuando el navegador puede generar el archivo.',
    ],
    uses: [
      'Impresión diaria, informes y formularios',
      'Bocetos, patrones y plantillas que luego se pasan a limpio',
      'Láminas que se archivan en una carpeta estándar',
      'La referencia: casi cualquier «¿de qué tamaño es?» en España acaba comparándose con esta hoja',
    ],
    watchout:
      'La carta estadounidense mide 215,9 × 279,4 mm. Es 5,9 mm más ancha y 17,6 mm más baja. Un PDF maquetado en carta, impreso en A4 sin escalar, pierde los lados o encoge. Una foto de 20×30 cm (200 × 300 mm) tampoco es un A4: le faltan 10 mm de ancho y le sobran 3 mm de alto. Y el folio del controlador, 8,5 × 13 pulgadas, es más largo.',
    faqs: [
      {
        q: '¿Cuánto mide un A4 en centímetros y en pulgadas?',
        a: '21 × 29,7 cm, o 8,27 × 11,69 pulgadas. En milímetros, 210 × 297. Ni 21 × 30 cm ni 8,5 × 11 pulgadas.',
      },
      {
        q: '¿El folio y el A4 son lo mismo?',
        a: 'En el habla diaria de España, sí. En una tabla antigua, no: el folio tradicional mide 215 × 315 mm. En un controlador de impresora, «Folio» suele ser 8,5 × 13 pulgadas (215,9 × 330,2 mm).',
      },
      {
        q: '¿Cuántos píxeles tiene un A4 a 300 ppp?',
        a: '2.480 × 3.508 px. A 150 ppp, la mitad aproximada; a 72 ppp, el tamaño de verlo en pantalla, no de imprimirlo.',
      },
    ],
  },
  a5: {
    label: 'A5',
    h1: 'Tamaño A5',
    title: `Tamaño A5: 148 × 210 mm, la cuartilla${BRAND}`,
    description:
      'El A5 mide 148 × 210 mm (14,8 × 21 cm), la mitad de un A4. En España se llama cuartilla en el uso diario. No es una foto de 15×20.',
    summary:
      'El A5 mide 148 × 210 mm, la mitad de un A4. En el habla diaria es la cuartilla; la cuartilla antigua medía 157,5 × 215 mm.',
    lead: [
      'El A5 mide 148 × 210 mm (14,8 × 21 cm, 5,83 × 8,27 pulgadas). Es un A4 partido por la mitad, y dos A5 reconstruyen el A4. Cabe en una mano, en un cuaderno y en un sobre sin doblar el A4.',
      'En España, cuartilla suele querer decir esta hoja. La cuartilla del sistema antiguo, mitad del folio de 215 × 315 mm, medía 157,5 × 215 mm. No es el mismo corte, igual que una foto de 15×20 cm (150 × 200 mm) no es un A5.',
    ],
    uses: [
      'Cuadernos, diarios y libretas de bocetos',
      'Invitaciones, folletos y programas de mano',
      'Fichas y medias páginas de un informe en A4',
      'Pruebas de un dibujo antes de pasarlo a A4 o A3',
    ],
    watchout:
      'El B5 (176 × 250 mm) es más grande y sigue siendo ISO; algunos libros usan B5 y no A5. La foto de 15×20 es 2 mm más ancha y 10 mm más baja, proporción 3:4 en vez de la √2 de la serie. Un marco de foto de 15×20 no es un marco A5.',
    faqs: [
      {
        q: '¿Cuánto mide un A5 en centímetros?',
        a: '14,8 × 21 cm. En pulgadas, 5,83 × 8,27. En milímetros, 148 × 210.',
      },
      {
        q: '¿La cuartilla es un A5?',
        a: 'Hoy, en el habla diaria, sí. La cuartilla tradicional era la mitad del folio de 215 × 315 mm, o sea 157,5 × 215 mm. Si el encargo dice «cuartilla» a secas, pregunta cuál de las dos.',
      },
      {
        q: '¿Cuántos A5 salen de un A4?',
        a: 'Dos, cortando el A4 por el lado largo. La proporción se mantiene, que es la gracia de la serie frente al folio antiguo.',
      },
    ],
  },
  a6: {
    label: 'A6',
    h1: 'Tamaño A6',
    title: `Tamaño A6: 105 × 148 mm, postal${BRAND}`,
    description:
      'El A6 mide 105 × 148 mm (10,5 × 14,8 cm), la mitad de un A5. Es la postal clásica. Una foto de 10×15 cm es otra pieza, 5 mm más estrecha.',
    summary:
      'El A6 mide 105 × 148 mm. Es la postal y la ficha pequeña, parecida a una foto de 10×15 cm pero no intercambiable.',
    lead: [
      'El A6 mide 105 × 148 mm (10,5 × 14,8 cm, 4,13 × 5,83 pulgadas). Es un A5 doblado. De un A4 salen cuatro A6 y de un A2 salen dieciséis. Cabe en un bolsillo y es la postal que aún se imprime sin llamarla «foto».',
      'La foto de laboratorio de 10×15 cm mide 100 × 150 mm. Al A6 le sobran 5 mm de ancho y le faltan 2 mm de alto. En la mano parecen gemelas; en una guillotina, no.',
    ],
    uses: [
      'Postales y notas',
      'Fichas, etiquetas grandes y estudios en miniatura',
      'La cara de un A5 doblado en un díptico',
      'Pruebas de un motivo antes de ampliarlo',
    ],
    watchout:
      'No pidas un 10×15 si el diseño está a 105 × 148 mm, ni al revés. Tampoco es un 9×13 (90 × 130 mm), que es la copia antigua, más pequeña por los dos lados. Y el A7, el siguiente corte de la norma, mide 74 × 105 mm: existe, pero no es una hoja de oficina y no tiene ficha propia.',
    faqs: [
      {
        q: '¿Cuánto mide un A6 en centímetros?',
        a: '10,5 × 14,8 cm. En pulgadas, 4,13 × 5,83. En milímetros, 105 × 148.',
      },
      {
        q: '¿Una postal es un A6?',
        a: 'La postal clásica europea, sí. Una foto revelada de 10×15 cm es 100 × 150 mm, cinco milímetros más estrecha y dos más alta.',
      },
      {
        q: '¿Cuántos A6 entran en un A4?',
        a: 'Cuatro. El A4 se parte en dos A5 y cada A5 en dos A6.',
      },
    ],
  },
  b0: {
    label: 'B0',
    h1: 'Tamaño B0',
    title: `Tamaño B0: 1000 × 1414 mm, serie B${BRAND}`,
    description:
      'El B0 mide 1000 × 1414 mm (100 × 141,4 cm), el mayor de la serie B de ISO 216. Más grande que el A0. Superficie recortada: 1,414 m².',
    summary:
      'El B0 mide 1000 × 1414 mm. Es el pliego mayor de la serie B, pensado como paso intermedio de la serie A, y mide 1,414 m² ya recortado.',
    lead: [
      'El B0 mide 1000 × 1414 mm (100 × 141,4 cm, 39,37 × 55,67 pulgadas). ISO 216 lo publica en la tabla de la serie B, la fila de tamaños intermedios entre los A. La hoja recortada tiene 1.414.000 mm², o sea 1,414 m².',
      'Es más grande que el A0 (841 × 1189 mm) en los dos lados. En una pared española o sueca casi no se pide por su nombre: el póster grande de tienda es el 70×100 cm, que cabe dentro de un B0 con holgura. El B0 aparece en mapas, en fondos de escenario y en imprentas que aún cortan la serie completa.',
    ],
    uses: [
      'Mapas murales y fondos que superan el A0',
      'El pliego del que salen dos B1',
      'Impresión de gran formato cuando el A0 se queda corto de verdad',
      'Referencia para no llamar B0 a un 70×100',
    ],
    watchout:
      'Un 70×100 cm mide 700 × 1000 mm. Le faltan 300 mm de ancho y 414 mm de alto para ser un B0. No es «el B0 redondeado». Si alguien te pasa un PDF en B0, el papel tiene que medir un metro por 1,414 metros.',
    faqs: [
      {
        q: '¿Cuánto mide el B0 en centímetros?',
        a: '100 × 141,4 cm. En pulgadas, 39,37 × 55,67. En milímetros, 1000 × 1414, que es la cifra de la tabla ISO.',
      },
      {
        q: '¿Por qué existe la serie B si ya está la A?',
        a: 'ISO 216 la reserva para cuando hace falta un tamaño a medio camino entre dos A consecutivos. El B0 es el mayor de esa fila, no un A0 mal medido.',
      },
      {
        q: '¿Tiene sentido pedirlo a 300 ppp?',
        a: 'El archivo a 300 ppp pasa de 11.000 × 16.000 píxeles. Para un fondo que se ve a distancia, 150 ppp es la cifra que suele aceptar el taller. MeasureOver no ofrece el B0 como hoja de medición.',
      },
    ],
  },
  b1: {
    label: 'B1',
    h1: 'Tamaño B1',
    title: `Tamaño B1: 707 × 1000 mm, no es 70×100${BRAND}`,
    description:
      'El B1 mide 707 × 1000 mm. El póster de 70×100 cm mide 700 × 1000 mm: misma altura, 7 mm menos de ancho. No los intercambies.',
    summary:
      'El B1 mide 707 × 1000 mm. Se parece al póster de 70×100 cm, pero ese mide 700 mm de ancho: siete milímetros menos.',
    lead: [
      'El B1 mide 707 × 1000 mm (70,7 × 100 cm, 27,83 × 39,37 pulgadas). Es la mitad de un B0 y el doble de un B2. En la intención de la norma, cae entre el A0 y el A1.',
      'El póster que sí se vende en marcos, el 70×100, mide 700 × 1000 mm. Misma altura, siete milímetros menos de ancho. Siete milímetros no se notan en una foto del producto y estropean un corte o un marco a sangre.',
    ],
    uses: [
      'Pósteres y cubiertas cuando el encargo dice B1 y no «70×100»',
      'Hojas de imprenta entre el A0 y el A1',
      'El doble de un B2, si el taller trabaja la serie B',
      'Mapas y láminas que no cuadran con el A1 (594 × 841 mm)',
    ],
    watchout:
      'Si el marco o el papel dicen 70×100 cm, el archivo tiene que ir a 700 × 1000 mm, no a 707 × 1000. Al revés igual: un B1 no entra en un marco de 70×100 sin perder 7 mm. El A1, además, es bastante más pequeño. MeasureOver no mide contra el B1.',
    faqs: [
      {
        q: '¿El B1 y el 70×100 son el mismo póster?',
        a: 'No. Los dos miden 1000 mm de alto. El B1 mide 707 mm de ancho y el 70×100 mide 700 mm. Esos 7 mm son el error clásico.',
      },
      {
        q: '¿Cuánto mide el B1 en pulgadas?',
        a: '27,83 × 39,37 pulgadas. No es un 27×40 ni un 24×36.',
      },
      {
        q: '¿De dónde sale el 707?',
        a: 'De la tabla de ISO 216, que redondea al milímetro. No hace falta recalcular la media geométrica: 707 × 1000 mm es el pliego que hay que pedir.',
      },
    ],
  },
  b2: {
    label: 'B2',
    h1: 'Tamaño B2',
    title: `Tamaño B2: 500 × 707 mm, ojo con el 50×70${BRAND}`,
    description:
      'El B2 mide 500 × 707 mm. El póster de 50×70 cm mide 500 × 700 mm: mismo ancho, 7 mm menos de alto. La diferencia estropea el marco.',
    summary:
      'El B2 mide 500 × 707 mm. El póster de 50×70 cm mide 500 × 700 mm: misma anchura y siete milímetros menos de altura.',
    lead: [
      'El B2 mide 500 × 707 mm (50 × 70,7 cm, 19,69 × 27,83 pulgadas). Mitad de un B1, doble de un B3. Sobre el papel, es el hermano ISO del póster más vendido.',
      'El 50×70 de las tiendas mide 500 × 700 mm. Mismo ancho, 7 mm menos de alto. Quien exporta un B2 y lo manda a un marco de 50×70 descubre el roce en el taller, no en el catálogo.',
    ],
    uses: [
      'Impresos que especifican B2: carteles de imprenta, no de tienda de marcos',
      'Hojas entre el A1 y el A2',
      'El pliego del que salen dos B3',
      'Comprobar un archivo antes de «redondearlo» a 50×70',
    ],
    watchout:
      '¡No redondees 707 a 700! Esos 7 mm son el alto de un marco que no cierra o de una sangre que se corta. El A2 (420 × 594 mm) tampoco es un B2 encogido: le faltan 80 mm de ancho y 113 mm de alto. Si el cliente dice «el póster normal», en España y en Suecia es el 50×70, no el B2.',
    faqs: [
      {
        q: '¿El B2 es un 50×70?',
        a: 'No. Los dos miden 500 mm de ancho. El B2 mide 707 mm de alto y el 50×70 mide 700 mm. Siete milímetros.',
      },
      {
        q: '¿Cuánto mide el B2 en centímetros?',
        a: '50 × 70,7 cm. El «70,7» es lo que lo separa del póster de 70 cm justos. En pulgadas, 19,69 × 27,83.',
      },
      {
        q: '¿MeasureOver tiene B2?',
        a: 'No. La herramienta mide contra la serie A y tres hojas de Estados Unidos. Esta ficha es para encargar el papel con la cifra de ISO 216.',
      },
    ],
  },
  b3: {
    label: 'B3',
    h1: 'Tamaño B3',
    title: `Tamaño B3: 353 × 500 mm entre A3 y A2${BRAND}`,
    description:
      'El B3 mide 353 × 500 mm (35,3 × 50 cm). Queda entre el A3 y el A2, y no es un póster de 30×40 ni de 40×50.',
    summary:
      'El B3 mide 353 × 500 mm. Es el tamaño ISO entre el A3 y el A2, poco habitual en una tienda de marcos.',
    lead: [
      'El B3 mide 353 × 500 mm (35,3 × 50 cm, 13,9 × 19,69 pulgadas). En la serie B es la mitad de un B2 y el doble de un B4. Por superficie, 176.500 mm², cae entre el A3 (124.740 mm²) y el A2 (249.480 mm²): para eso existe la serie.',
      'En una papelería no está en el estante de las resmas. Aparece cuando un dibujo no cabe en A3 y un A2 deja demasiado blanco, o en cuadernillos de imprenta que aún nombran la serie B.',
    ],
    uses: [
      'Láminas que se pasan del A3 y no justifican un A2',
      'Cuadernillos y cubiertas en talleres que cortan B',
      'Paso intermedio al ampliar un A4 (no es el doble exacto: el doble del A4 es el A3)',
      'Comprobar que un «50 cm de alto» no es, por sí solo, un B3: al B3 le faltan o le sobran milímetros según con qué se compare',
    ],
    watchout:
      'El 40×50 cm mide 400 × 500 mm: misma altura, 47 mm más ancho, y la proporción es 4:5, no la de la serie. El 30×40 mide 300 × 400 mm, más pequeño. Ningún marco de esos dos es un marco B3.',
    faqs: [
      {
        q: '¿Cuánto mide el B3 en centímetros?',
        a: '35,3 × 50 cm. En pulgadas, 13,9 × 19,69. En milímetros, 353 × 500.',
      },
      {
        q: '¿Entre qué tamaños A cae el B3?',
        a: 'Entre el A3 (297 × 420 mm) y el A2 (420 × 594 mm). No es la mitad de ninguno de los dos: la mitad del A2 es el A3.',
      },
      {
        q: '¿Se compra suelto con facilidad?',
        a: 'Menos que el A3 o el 40×50. Si el diseño está a 353 × 500 mm, dilo así en el pedido; «un póster mediano» te devolverá otra cosa.',
      },
    ],
  },
  b4: {
    label: 'B4',
    h1: 'Tamaño B4',
    title: `Tamaño B4: 250 × 353 mm, entre A4 y A3${BRAND}`,
    description:
      'El B4 mide 250 × 353 mm (25 × 35,3 cm). Está entre el A4 y el A3. No es una carta ni una carpeta A4 genérica.',
    summary:
      'El B4 mide 250 × 353 mm, el paso ISO entre el A4 y el A3. Una carpeta de A4 no es, por defecto, un B4.',
    lead: [
      'El B4 mide 250 × 353 mm (25 × 35,3 cm, 9,84 × 13,9 pulgadas). Mitad de un B3, doble de un B5. Por tamaño cae entre el A4 (210 × 297 mm) y el A3 (297 × 420 mm).',
      'Se ve en periódicos antiguos, en algunos cuadernos y en sobres que tienen que guardar un A4 con margen. El margen no es automático: hay que medirlo. Un A4 dentro de un B4 deja 40 mm de ancho libre (250 − 210) y 56 mm de alto (353 − 297), repartidos en los dos bordes.',
    ],
    uses: [
      'Sobres y carpetas que deben tragar un A4 sin doblarlo',
      'Cuadernos y revistas de ese corte',
      'Hojas de periódico en la nomenclatura antigua',
      'Un paso intermedio cuando el A4 se queda justo y el A3 sobra',
    ],
    watchout:
      'La carta mide 215,9 × 279,4 mm, bastante más pequeña. Llamar «B4» a una carpeta de anillas solo porque entra un A4 es un atajo: muchas carpetas son A4 con lomo, no 250 × 353 mm. Mira el milímetro del fabricante.',
    faqs: [
      {
        q: '¿Cuánto mide el B4 en centímetros?',
        a: '25 × 35,3 cm. En pulgadas, 9,84 × 13,9. En milímetros, 250 × 353.',
      },
      {
        q: '¿Cabe un A4 en un B4?',
        a: 'Sí, con margen: el B4 es 40 mm más ancho y 56 mm más alto. Ese margen se reparte entre los bordes; no es un marco a sangre.',
      },
      {
        q: '¿Es el doble de un A4?',
        a: 'No. El doble de un A4 es el A3, 297 × 420 mm. El B4 es otro corte, el de la serie B.',
      },
    ],
  },
  b5: {
    label: 'B5',
    h1: 'Tamaño B5',
    title: `Tamaño B5 según ISO: 176 × 250 mm${BRAND}`,
    description:
      'El B5 mide 176 × 250 mm (17,6 × 25 cm). Está entre el A5 y el A4. Una foto de 18×24 cm se le parece y no coincide.',
    summary:
      'El B5 mide 176 × 250 mm. Es un corte de libro entre el A5 y el A4, distinto de la foto de 18×24 cm.',
    lead: [
      'El B5 mide 176 × 250 mm (17,6 × 25 cm, 6,93 × 9,84 pulgadas). Es la mitad de un B4. En la estantería es un libro: más alto que un A5 (148 × 210 mm) y más pequeño que un A4 (210 × 297 mm).',
      'Una foto de 18×24 cm mide 180 × 240 mm. Se acerca: 4 mm más ancha y 10 mm más baja. Un libro en B5 no entra en un marco de 18×24 sin recortar, y la foto no reproduce el alto del libro.',
    ],
    uses: [
      'Libros, cuadernos y revistas de ese corte',
      'Manuales que quieren más aire que un A5 sin llegar al A4',
      'El doble de un B6 (125 × 176 mm), que la norma también define y aquí no tiene ficha',
      'Comparar un encargo «tipo libro» con la foto de 18×24 antes de pedir el marco',
    ],
    watchout:
      'No lo redondees a 18×25 cm ni a A5. El A5 es 28 mm más estrecho y 40 mm más bajo. Si la portada está maquetada a 176 × 250 mm, el papel y el marco tienen que decir B5.',
    faqs: [
      {
        q: '¿Cuánto mide el B5 en centímetros?',
        a: '17,6 × 25 cm. En pulgadas, 6,93 × 9,84. En milímetros, 176 × 250.',
      },
      {
        q: '¿El B5 y el 18×24 son iguales?',
        a: 'No. El 18×24 cm mide 180 × 240 mm: 4 mm más ancho y 10 mm más bajo que el B5.',
      },
      {
        q: '¿Dónde cae respecto al A5 y al A4?',
        a: 'En medio. El A5 es 148 × 210 mm y el A4 es 210 × 297 mm. El B5 no es la mitad de ninguno de los dos.',
      },
    ],
  },
  letter: {
    label: 'Carta',
    h1: 'Tamaño carta',
    title: `Tamaño carta (Letter): 215,9 × 279,4 mm${BRAND}`,
    description:
      'La carta mide 8,5 × 11 pulgadas, o sea 215,9 × 279,4 mm. Es 5,9 mm más ancha y 17,6 mm más baja que el A4. No las intercambies.',
    summary:
      'La carta (US Letter) mide 215,9 × 279,4 mm, esto es 8,5 × 11 pulgadas. No es un A4: sobra ancho y falta alto.',
    lead: [
      'La carta mide 8,5 × 11 pulgadas. A 25,4 mm por pulgada, sin redondear, son 215,9 × 279,4 mm (21,59 × 27,94 cm). Es el Letter de Estados Unidos, y en Word en español se llama carta.',
      'Al lado de un A4 (210 × 297 mm) es 5,9 mm más ancha y 17,6 mm más baja. Un informe maquetado en carta, impreso en A4 sin escalar, pierde un filo o encoge la página. MeasureOver sí mide contra esta hoja: es uno de los diez tamaños de la herramienta.',
    ],
    uses: [
      'Documentos que vienen de Estados Unidos o de una plantilla en carta',
      'Imprimir un PDF que ya está a 8,5 × 11 pulgadas, en papel carta de verdad',
      'Comparar un diseño con el A4 antes de decidir si se escala',
      'La hoja por defecto de muchos programas cuando el idioma no es el de España',
    ],
    watchout:
      'No la llames folio. El folio de la papelería es un A4. El folio del controlador (8,5 × 13 pulgadas) es más largo, y el folio tradicional mide 215 × 315 mm: casi el mismo ancho que la carta (0,9 mm menos) y 35,6 mm más alto. Tres nombres, tres cortes.',
    faqs: [
      {
        q: '¿Cuánto mide la carta en milímetros?',
        a: '215,9 × 279,4 mm. Sale de 8,5 × 25,4 y de 11 × 25,4, exacto, sin redondear el milímetro.',
      },
      {
        q: '¿Puedo imprimir carta en papel A4?',
        a: 'Solo escalando o aceptando un recorte. Sobran 5,9 mm de ancho y faltan 17,6 mm de alto. «Ajustar a la página» cambia el tamaño real del dibujo.',
      },
      {
        q: '¿Cuántos píxeles tiene a 300 ppp?',
        a: '2550 × 3300 px, justos, porque 8,5 × 300 y 11 × 300 no necesitan redondeo.',
      },
    ],
  },
  legal: {
    label: 'US Legal',
    h1: 'Tamaño US Legal',
    title: `Tamaño US Legal: 215,9 × 355,6 mm${BRAND}`,
    description:
      'El US Legal mide 8,5 × 14 pulgadas (215,9 × 355,6 mm). No es el oficio de 8,5 × 13 pulgadas ni un A4 alargado. Queda tres pulgadas por encima de la carta.',
    summary:
      'El US Legal mide 215,9 × 355,6 mm (8,5 × 14 pulgadas). Es 25,4 mm más alto que el folio de los controladores, que mide 8,5 × 13.',
    lead: [
      'El US Legal mide 8,5 × 14 pulgadas, es decir 215,9 × 355,6 mm (21,59 × 35,56 cm). Misma anchura que la carta, 76,2 mm más alto: esas 3 pulgadas de más son 14 − 11.',
      'En América Latina, «oficio» suele ser otra hoja, a menudo 8,5 × 13 pulgadas (215,9 × 330,2 mm), que es exactamente una pulgada — 25,4 mm — más corta que el Legal. En España, un controlador puede llamar Folio a esa de 13 pulgadas. Si el PDF dice Legal, son 14 pulgadas de alto, no 13.',
    ],
    uses: [
      'Contratos y documentos largos maquetados en Estados Unidos',
      'Plantillas que ya están a 8,5 × 14 pulgadas',
      'Comparar con la carta antes de «aprovechar el papel»',
      'Medir una foto contra esta hoja en MeasureOver, que sí la incluye',
    ],
    watchout:
      'No lo sustituyas por un A4 ni por un A3. El A4 es mucho más bajo (297 mm contra 355,6). El A3 es más ancho (297 mm contra 215,9) y más alto todavía (420 mm). Y no marques Folio en el controlador creyendo que es Legal: te quedas 25,4 mm corto.',
    faqs: [
      {
        q: '¿Cuánto mide el US Legal en milímetros?',
        a: '215,9 × 355,6 mm. Es 8,5 × 14 pulgadas por 25,4, sin redondear.',
      },
      {
        q: '¿Legal y oficio son lo mismo?',
        a: 'No en general. Legal, en el sistema de Estados Unidos, es 8,5 × 14 pulgadas. El oficio de muchos países de América Latina, y el Folio de muchos controladores, es 8,5 × 13 pulgadas.',
      },
      {
        q: '¿Cuántos píxeles tiene a 300 ppp?',
        a: '2550 × 4200 px. El ancho coincide con la carta; el alto es 14 × 300.',
      },
    ],
  },
  tabloid: {
    label: 'Tabloide',
    h1: 'Tamaño tabloide',
    title: `Tamaño tabloide: 279,4 × 431,8 mm${BRAND}`,
    description:
      'El tabloide mide 11 × 17 pulgadas (279,4 × 431,8 mm). No es un A3: es 17,6 mm más estrecho y 11,8 mm más alto. En horizontal se llama ledger.',
    summary:
      'El tabloide mide 279,4 × 431,8 mm, o 11 × 17 pulgadas. Se parece al A3 y no coincide: otra anchura y otro alto.',
    lead: [
      'El tabloide mide 11 × 17 pulgadas, esto es 279,4 × 431,8 mm (27,94 × 43,18 cm). Es la hoja grande de Estados Unidos. Girada, 17 × 11 pulgadas, muchos programas la llaman ledger: mismo papel, otra orientación.',
      'El A3 mide 297 × 420 mm. El tabloide es 17,6 mm más estrecho y 11,8 mm más alto. Parecen intercambiables en una miniatura y no lo son en la guillotina. MeasureOver mide contra el tabloide en vertical, 279,4 × 431,8 mm.',
    ],
    uses: [
      'Periódicos y dosieres en formato estadounidense',
      'Láminas que vienen de una plantilla tabloide o ledger',
      'Pósteres pequeños de ese sistema, no de 30×40 cm',
      'Comprobar un archivo de A3 antes de mandarlo a una impresora configurada en tabloide',
    ],
    watchout:
      'El marco de 30×40 cm mide 300 × 400 mm. El tabloide es 20,6 mm más estrecho y 31,8 mm más alto: el alto no entra. Tampoco es un A3 «en pulgadas». Si el diseño está a 297 × 420 mm, el papel es A3.',
    faqs: [
      {
        q: '¿Cuánto mide el tabloide en milímetros?',
        a: '279,4 × 431,8 mm. Sale de 11 × 25,4 y de 17 × 25,4, exacto.',
      },
      {
        q: '¿Tabloide y ledger son distintos?',
        a: 'Es el mismo papel. Tabloide se usa para 11 × 17 (alto mayor) y ledger para 17 × 11. Las pulgadas no cambian.',
      },
      {
        q: '¿Cuántos píxeles tiene a 300 ppp?',
        a: '3300 × 5100 px, justos: 11 × 300 y 17 × 300.',
      },
    ],
  },
  '30x40': {
    label: '30×40 cm',
    h1: 'Póster 30×40 cm',
    title: `Póster 30×40 cm: 300 × 400 mm justos${BRAND}`,
    description:
      'El 30×40 cm mide 300 × 400 mm, proporción 3:4. Un A3 no entra: es 20 mm más alto. Tamaño de lámina y de marco, no un formato ISO.',
    summary:
      'El póster de 30×40 cm mide 300 × 400 mm, proporción 3:4. Un A3 es 20 mm más alto y no entra en el marco.',
    lead: [
      'El 30×40 cm mide 300 × 400 mm justos (11,81 × 15,75 pulgadas), proporción 3:4. Es un tamaño de marco y de lámina, de los que se apilan en una tienda de pósteres, no una hoja ISO.',
      'El A3 mide 297 × 420 mm. Se queda 3 mm corto de ancho y 20 mm largo de alto. Esos 20 mm son los que asoman o los que hay que cortar. Una foto de 20×30 cm, con paspartú, es lo que suele ir en este marco; el papel del póster en sí es el 30×40.',
    ],
    uses: [
      'Láminas pequeñas y pósteres de escritorio o de recibidor',
      'El marco en el que una 20×30 descansa con paspartú',
      'Series de pared junto a un 40×50 y un 50×70',
      'Impresión a 300 ppp cuando la lámina se mira de cerca: 3543 × 4724 px',
    ],
    watchout:
      'No lo pidas como A3 ni como tabloide. El tabloide (279,4 × 431,8 mm) es más estrecho y más alto. La proporción 3:4 tampoco es la √2 de la serie A: una imagen en A3, metida aquí sin recorte, deja bandas o pierde cielo.',
    faqs: [
      {
        q: '¿Cuánto mide un 30×40 en milímetros y en pulgadas?',
        a: '300 × 400 mm, o 11,81 × 15,75 pulgadas. No es un 12×16 pulgadas (304,8 × 406,4 mm).',
      },
      {
        q: '¿Cabe un A3 en un marco de 30×40?',
        a: 'No, por el alto. El A3 mide 420 mm y el marco 400. Le sobran 20 mm, aunque le falten 3 de ancho.',
      },
      {
        q: '¿A cuántos píxeles se imprime?',
        a: 'A 300 ppp, 3543 × 4724 px. A 150 ppp, la mitad aproximada, suficiente si cuelga y no se lee como un texto.',
      },
    ],
  },
  '40x50': {
    label: '40×50 cm',
    h1: 'Póster 40×50 cm',
    title: `Póster 40×50 cm: 400 × 500 mm, proporción 4:5${BRAND}`,
    description:
      'El 40×50 cm mide 400 × 500 mm, proporción 4:5. Está entre el 30×40 y el 50×70. No es un A2, que mide 420 × 594 mm.',
    summary:
      'El póster de 40×50 cm mide 400 × 500 mm, proporción 4:5. No es un A2: el A2 es más grande y más alargado.',
    lead: [
      'El 40×50 cm mide 400 × 500 mm (15,75 × 19,69 pulgadas), proporción 4:5. Es el peldaño de marco entre el 30×40 y el 50×70, y el tamaño en el que un 30×40 con paspartú queda centrado.',
      'El A2 mide 420 × 594 mm. Es 20 mm más ancho y 94 mm más alto, y su proporción es la de la serie A, no 4:5. Un archivo en A2 no llena este marco sin recorte, y un 40×50 no sustituye a un plano en A2.',
    ],
    uses: [
      'Láminas de pared de tamaño medio',
      'Marco con paspartú para un 30×40',
      'Fotografías ampliadas que ya no caben en un 30×40',
      'Series de tres, con un 30×40 y un 50×70, en la misma proporción de tienda',
    ],
    watchout:
      'No lo confundas con un 16×20 pulgadas (406,4 × 508 mm): ese es unos 6 mm más grande por lado. Tampoco con el B3 (353 × 500 mm), que comparte el alto de 500 mm y es 47 mm más estrecho.',
    faqs: [
      {
        q: '¿Cuánto mide un 40×50 en milímetros?',
        a: '400 × 500 mm. En pulgadas, 15,75 × 19,69. Proporción 4:5.',
      },
      {
        q: '¿Es un A2 redondeado?',
        a: 'No. El A2 mide 420 × 594 mm. El 40×50 es más pequeño y más cuadrado.',
      },
      {
        q: '¿Cuántos píxeles tiene a 300 ppp?',
        a: '4724 × 5906 px. A 150 ppp el archivo pesa bastante menos y suele bastar en la pared.',
      },
    ],
  },
  '50x70': {
    label: '50×70 cm',
    h1: 'Póster 50×70 cm',
    title: `Póster 50×70: medidas reales, 500 × 700 mm${BRAND}`,
    description:
      'El póster de 50×70 cm mide 500 × 700 mm, proporción 5:7. No es un B2 (500 × 707 mm) ni un A2. Es el póster habitual en España y en Suecia.',
    summary:
      'El 50×70 cm mide 500 × 700 mm. Es el póster habitual, 7 mm más bajo que el B2 y bastante más grande que el A2.',
    lead: [
      'El 50×70 cm mide 500 × 700 mm (19,69 × 27,56 pulgadas), proporción 5:7. En España es el póster que se pide en una tienda de marcos; en Suecia, el póster de 50×70 es igual de habitual. Sirve para láminas, citas y fotos de pared.',
      'El B2 de ISO mide 500 × 707 mm. Mismo ancho, 7 mm más alto. El A2 mide 420 × 594 mm, claramente más pequeño. Si el pedido de la tienda dice 50×70, el archivo va a 500 × 700 mm, no «al A2 de siempre» ni al B2.',
    ],
    uses: [
      'El póster estándar de salón y de dormitorio',
      'Marco en el que un 40×50 entra con paspartú',
      'Láminas de serie, junto al 30×40 y al 70×100',
      'Impresión a 150 ppp vista de pie; a 300 ppp si hay texto pequeño',
    ],
    watchout:
      'Esos 7 mm contra el B2 son el fallo que más se repite: el PDF a 707 mm de alto no entra en el marco de 700, o entra rozando y abarquilla. Tampoco es un 20×30 pulgadas (508 × 762 mm). Mide el hueco del marco, no el exterior de la moldura.',
    faqs: [
      {
        q: '¿Cuánto mide un póster de 50×70?',
        a: '500 × 700 mm, o 19,69 × 27,56 pulgadas. Proporción 5:7. No hace falta redondear: los centímetros del nombre ya son exactos.',
      },
      {
        q: '¿Es lo mismo que un B2?',
        a: 'No. El B2 mide 500 × 707 mm. Siete milímetros más alto, el mismo ancho.',
      },
      {
        q: '¿Cuántos píxeles pido a la imprenta?',
        a: 'A 150 ppp, unos 2953 × 4134 px, que es lo habitual en un póster de pared. A 300 ppp son 5906 × 8268 px, útiles si el texto se lee de cerca.',
      },
    ],
  },
  '70x100': {
    label: '70×100 cm',
    h1: 'Póster 70×100 cm',
    title: `Póster 70×100 cm: 700 × 1000 mm, no es el B1${BRAND}`,
    description:
      'El 70×100 cm mide 700 × 1000 mm. El B1 mide 707 × 1000 mm: misma altura, 7 mm más de ancho. Es el póster grande de tienda.',
    summary:
      'El 70×100 cm mide 700 × 1000 mm. Es el póster grande, 7 mm más estrecho que el B1 y mayor que el A1.',
    lead: [
      'El 70×100 cm mide 700 × 1000 mm (27,56 × 39,37 pulgadas), proporción 7:10. Es el póster grande de una tienda de láminas, el que ya no cabe en el hueco de la escalera si no lo mides antes.',
      'El B1 mide 707 × 1000 mm: misma altura, 7 mm más de ancho. El A1 mide 594 × 841 mm, bastante menor. El A0, 841 × 1189 mm, es más grande y de otra proporción. El nombre del marco manda: 700 × 1000 mm, no «el A más cercano».',
    ],
    uses: [
      'Pósteres grandes, de los que se cuelgan sobre un sofá o en un recibidor alto',
      'Marco con paspartú para un 50×70',
      'Fotografía ampliada que en 50×70 se queda corta',
      'Impresión a 150 ppp: a 300 ppp el archivo pasa de 8000 × 11.000 píxeles',
    ],
    watchout:
      'Los mismos 7 mm de la pareja B2 / 50×70, aquí en el ancho: un archivo a 707 mm no entra en el marco de 700. Un A1 tampoco lo llena. Mide 594 × 841 mm, así que sobran 106 mm de ancho y 159 mm de alto, en total, no «un dedo». El margen se ve.',
    faqs: [
      {
        q: '¿Cuánto mide un 70×100 en milímetros?',
        a: '700 × 1000 mm. En pulgadas, 27,56 × 39,37. Proporción 7:10.',
      },
      {
        q: '¿Es un B1?',
        a: 'No. El B1 mide 707 × 1000 mm. Siete milímetros más ancho, el mismo alto.',
      },
      {
        q: '¿A qué resolución lo imprimo?',
        a: 'A 150 ppp son 4134 × 5906 px, cifra razonable para verlo de pie. A 300 ppp, 8268 × 11.811 px, un archivo pesado que solo compensa si hay detalle fino.',
      },
    ],
  },
  '61x91': {
    label: '61×91 cm',
    h1: 'Póster 61×91 cm',
    title: `Póster 61×91 cm: 610 × 910 mm, no es 24×36${BRAND}`,
    description:
      'El 61×91 cm mide 610 × 910 mm. Un póster de 24×36 pulgadas mide 609,6 × 914,4 mm: 0,4 mm más estrecho y 4,4 mm más alto. No es el mismo corte.',
    summary:
      'El 61×91 cm del catálogo mide 610 × 910 mm. Se acerca a las 24×36 pulgadas (609,6 × 914,4 mm) y no es el mismo corte.',
    lead: [
      'Cuando un catálogo dice 61×91 cm, la hoja es 610 × 910 mm (24,02 × 35,83 pulgadas). La proporción del rectángulo es 61:91, cerca de 2:3 pero no igual: 910 / 610 = 1,492, y 3/2 es 1,5.',
      'El póster de 24×36 pulgadas mide 24 × 25,4 = 609,6 mm de ancho y 36 × 25,4 = 914,4 mm de alto. Es 0,4 mm más estrecho y 4,4 mm más alto que el 610 × 910. Además, 24×36 sí es 2:3 exacto. Quien redondea «da lo mismo» acumula esos 4,4 mm en el alto, que en un marco a sangre se notan.',
    ],
    uses: [
      'Pósteres grandes de proporción casi 2:3 en catálogos europeos',
      'Marcos rotulados 61×91, medidos por el hueco y no por la moldura',
      'Comparar un archivo nacido en 24×36 pulgadas antes de recortarlo',
      'Una alternativa al 50×70 cuando se quiere más alto y más ancho a la vez',
    ],
    watchout:
      'No es un A1 (594 × 841 mm) ni un B1 (707 × 1000 mm) ni un 70×100. Tampoco es el cartel de cine estadounidense de una hoja, de 27×41 pulgadas. Si el marco dice 61×91, corta a 610 × 910 mm. Si el archivo nació a 24×36 pulgadas, decide si recortas 4,4 mm de alto o buscas un marco que indique 24×36.',
    faqs: [
      {
        q: '¿Cuánto mide el 61×91 en milímetros?',
        a: '610 × 910 mm. En pulgadas redondeadas, 24,02 × 35,83. Esa cifra ya no es 24 × 36.',
      },
      {
        q: '¿Es un 24×36 pulgadas?',
        a: 'No del todo. 24×36 pulgadas son 609,6 × 914,4 mm: 0,4 mm menos de ancho y 4,4 mm más de alto que 610 × 910 mm.',
      },
      {
        q: '¿La proporción es 2:3?',
        a: 'La de 24×36 pulgadas, sí. La de 610 × 910 mm, no: 910/610 vale 1,492, no 1,5.',
      },
    ],
  },
  '9x13': {
    label: '9×13 cm',
    h1: 'Foto 9×13 cm',
    title: `Foto 9×13 cm: 90 × 130 mm, la copia antigua${BRAND}`,
    description:
      'La foto de 9×13 cm mide 90 × 130 mm. Es la copia pequeña anterior al 10×15, más chica por los dos lados. No es un A6.',
    summary:
      'La foto de 9×13 cm mide 90 × 130 mm. Es la copia de álbum anterior al 10×15, y no coincide con el A6.',
    lead: [
      'La foto de 9×13 cm mide 90 × 130 mm (3,54 × 5,12 pulgadas). Fue la copia pequeña de muchos álbumes antes de que el laboratorio pasara al 10×15. Sigue haciendo falta cuando se repone una hoja antigua o se encarga un marco para ella.',
      'El 10×15 mide 100 × 150 mm: 10 mm más ancho y 20 mm más alto. El A6 mide 105 × 148 mm, más grande también. Ninguno de los dos sustituye a un 9×13 en un álbum con esquineras de esa medida.',
    ],
    uses: [
      'Reponer copias de un álbum antiguo',
      'Marcos y hojas de álbum rotulados 9×13',
      'La referencia pequeña antes de ampliar a 10×15 o 13×18',
      'Escanear una copia vieja sabiendo el tamaño físico real',
    ],
    watchout:
      'No lo pidas como 10×15 «un poco más pequeño» sin cambiar el archivo: la proporción tampoco es idéntica (130/90 = 1,444; 150/100 = 1,5). Una imagen a 2:3, metida en 9×13, se recorta o deja banda.',
    faqs: [
      {
        q: '¿Cuánto mide una foto de 9×13?',
        a: '90 × 130 mm. En pulgadas, 3,54 × 5,12. No es un 3,5×5 pulgadas (88,9 × 127 mm), aunque se le parece.',
      },
      {
        q: '¿Sigue existiendo en los laboratorios?',
        a: 'Menos que el 10×15. Muchos talleres lo hacen bajo pedido precisamente porque los álbumes viejos lo usan. Conviene decir 90 × 130 mm y no «la pequeña».',
      },
      {
        q: '¿Cuántos píxeles necesita a 300 ppp?',
        a: '1063 × 1535 px. Es un archivo modesto: en una copia que se mira en la mano, 300 ppp se notan y 150 ppp se ven blandos.',
      },
    ],
  },
  '10x15': {
    label: '10×15 cm',
    h1: 'Foto 10×15 cm',
    title: `Foto 10×15 cm: 100 × 150 mm, no es 4×6${BRAND}`,
    description:
      'La foto de 10×15 cm mide 100 × 150 mm, proporción 2:3. Un 4×6 pulgadas mide 101,6 × 152,4 mm. No es la foto de carnet ni un A6.',
    summary:
      'La foto de 10×15 cm mide 100 × 150 mm, proporción 2:3. No es un 4×6 pulgadas (101,6 × 152,4 mm) ni la foto de carnet.',
    lead: [
      'La foto de 10×15 cm mide 100 × 150 mm (3,94 × 5,91 pulgadas), proporción 2:3 exacta. Es la copia estándar de laboratorio en España y en Suecia, la que se pide sin explicar nada más.',
      'Un 4×6 pulgadas mide 101,6 × 152,4 mm. Es 1,6 mm más ancho y 2,4 mm más alto. En un marco barato, esos milímetros deciden si la copia entra o abarquilla. Doblar los dos lados del 10×15 da, exacto, un 20×30 cm.',
    ],
    uses: [
      'La copia de carrete o de revelado que se entrega en un sobre',
      'Álbumes y marcos rotulados 10×15',
      'El original del que sale, al doble lineal, un 20×30',
      'Pruebas de color antes de ampliar a 13×18',
    ],
    watchout:
      'No es la foto de carnet ni la del DNI: esas son un retrato pequeño de identificación, no una copia de 10×15. Tampoco es un A6 (105 × 148 mm) ni un 9×13 (90 × 130 mm). Y «tamaño postal», en una copistería, suele ser este 10×15, no una postal A6. Si el encargo es para un documento oficial, mira el requisito del trámite, no esta ficha.',
    faqs: [
      {
        q: '¿Cuánto mide una foto de 10×15?',
        a: '100 × 150 mm. En pulgadas, 3,94 × 5,91. Proporción 2:3.',
      },
      {
        q: '¿Es un 4×6 pulgadas?',
        a: 'No. 4×6 pulgadas son 101,6 × 152,4 mm: 1,6 mm más de ancho y 2,4 mm más de alto.',
      },
      {
        q: '¿Cuántos píxeles a 300 ppp?',
        a: '1.181 × 1.772 px. Es la resolución que un laboratorio da por sentada en una copia que se mira en la mano.',
      },
    ],
  },
  '13x18': {
    label: '13×18 cm',
    h1: 'Foto 13×18 cm',
    title: `Foto 13×18 cm: 130 × 180 mm, no es 5×7${BRAND}`,
    description:
      'La foto de 13×18 cm mide 130 × 180 mm. Un 5×7 pulgadas mide 127 × 177,8 mm: la copia en centímetros es 3 mm más ancha y 2,2 mm más alta.',
    summary:
      'La foto de 13×18 cm mide 130 × 180 mm. Es la ampliación habitual, distinta del 5×7 pulgadas (127 × 177,8 mm).',
    lead: [
      'La foto de 13×18 cm mide 130 × 180 mm (5,12 × 7,09 pulgadas). Es la primera ampliación seria después del 10×15: ya se enmarca, todavía se sostiene con una mano.',
      'El 5×7 pulgadas mide 127 × 177,8 mm. La copia en centímetros es 3 mm más ancha y 2,2 mm más alta. Los marcos se fabrican para una o para la otra. La proporción, 180/130 = 1,385, no es 2:3 ni 3:4.',
    ],
    uses: [
      'Ampliaciones de una foto que en 10×15 se queda justa',
      'Marcos de mesa rotulados 13×18',
      'Hojas de portafolio pequeñas',
      'El paso anterior a un 15×20 o un 18×24',
    ],
    watchout:
      'No pidas un 5×7 en un laboratorio europeo esperando este corte, ni al revés si el marco viene de Estados Unidos. Tres milímetros de ancho bastan para que la copia no entre. El 15×20, además, cambia de proporción: es 3:4.',
    faqs: [
      {
        q: '¿Cuánto mide una foto de 13×18?',
        a: '130 × 180 mm. En pulgadas, 5,12 × 7,09.',
      },
      {
        q: '¿Es un 5×7 pulgadas?',
        a: 'No. 5×7 pulgadas son 127 × 177,8 mm. El 13×18 es 3 mm más ancho y 2,2 mm más alto.',
      },
      {
        q: '¿Qué resolución pido?',
        a: 'A 300 ppp, 1535 × 2126 px. En una copia de mesa, 150 ppp ya se ve blanda.',
      },
    ],
  },
  '15x20': {
    label: '15×20 cm',
    h1: 'Foto 15×20 cm',
    title: `Foto 15×20 cm: 150 × 200 mm, proporción 3:4${BRAND}`,
    description:
      'La foto de 15×20 cm mide 150 × 200 mm, proporción 3:4. No es un A5 (148 × 210 mm): le sobran 2 mm de ancho y le faltan 10 de alto.',
    summary:
      'La foto de 15×20 cm mide 150 × 200 mm, proporción 3:4. Comparte forma con el 18×24 y con el 30×40, y no es un A5.',
    lead: [
      'La foto de 15×20 cm mide 150 × 200 mm (5,91 × 7,87 pulgadas), proporción 3:4 exacta. Es la ampliación de pared pequeña, la que ya pide marco y no solo un álbum.',
      'Comparte la proporción con el 18×24 y con el póster de 30×40: misma forma, otro tamaño. El salto de 15×20 a 18×24 es un 20 % lineal (180/150 = 1,2), no el doble. El A5, 148 × 210 mm, es 2 mm más estrecho y 10 mm más alto, y su proporción es la de la serie A.',
    ],
    uses: [
      'Fotos enmarcadas de mesa o de una galería pequeña',
      'El tamaño de laboratorio entre el 13×18 y el 18×24',
      'Láminas que luego se repiten, más grandes, a 30×40',
      'Portafolios en los que un A5 se queda estrecho de ancho',
    ],
    watchout:
      'Un marco A5 no vale. Tampoco un 5×7 pulgadas, que es el primo del 13×18, no de este. Si la imagen está a 2:3 (la del 10×15), en un 15×20 hay que recortar o dejar banda: 3:4 no es 2:3.',
    faqs: [
      {
        q: '¿Cuánto mide una foto de 15×20?',
        a: '150 × 200 mm. En pulgadas, 5,91 × 7,87. Proporción 3:4.',
      },
      {
        q: '¿Es el doble de un 10×15?',
        a: 'No. El doble lineal de un 10×15 es el 20×30, que sigue siendo 2:3. El 15×20 cambia de proporción.',
      },
      {
        q: '¿Cuántos píxeles a 300 ppp?',
        a: '1.772 × 2.362 px. Misma cuenta que en el resto de fichas: milímetros divididos entre 25,4, por los ppp, y redondeo.',
      },
    ],
  },
  '18x24': {
    label: '18×24 cm',
    h1: 'Foto 18×24 cm',
    title: `Foto 18×24 cm: 180 × 240 mm, también 3:4${BRAND}`,
    description:
      'La foto de 18×24 cm mide 180 × 240 mm, proporción 3:4. Es un 20 % más grande, en cada lado, que un 15×20. No es un B5.',
    summary:
      'La foto de 18×24 cm mide 180 × 240 mm, proporción 3:4. Es la ampliación entre el 15×20 y el 20×30, y no coincide con el B5.',
    lead: [
      'La foto de 18×24 cm mide 180 × 240 mm (7,09 × 9,45 pulgadas), proporción 3:4, la misma que el 15×20 y que el póster de 30×40. De un 15×20 a este hay un factor 1,2 en cada lado (180/150), así que la superficie crece 1,44 veces, no se duplica.',
      'El B5 mide 176 × 250 mm: 4 mm más estrecho y 10 mm más alto. Un libro en B5 y esta ampliación no comparten marco. El 20×30, el siguiente peldaño de laboratorio, ya es 2:3, la forma del 10×15.',
    ],
    uses: [
      'Ampliaciones de pared en casa, por debajo del 20×30',
      'Marcos rotulados 18×24 en laboratorios y tiendas de foto',
      'La misma composición que un 15×20, un poco más grande, sin cambiar el recorte',
      'Portafolios que no quieren dar el salto al A4 ni al 20×30',
    ],
    watchout:
      'Como la proporción coincide con el 15×20 y el 30×40, se puede ampliar sin reencuadrar. No pasa lo mismo hacia el 13×18 ni hacia el 20×30: esos recortan. Y un marco «de libro» en B5 no sirve.',
    faqs: [
      {
        q: '¿Cuánto mide una foto de 18×24?',
        a: '180 × 240 mm. En pulgadas, 7,09 × 9,45. Proporción 3:4.',
      },
      {
        q: '¿Es el doble del 15×20?',
        a: 'No. Es 1,2 veces en cada lado. El doble lineal de 15×20 sería 30×40 cm, que sí existe como póster.',
      },
      {
        q: '¿Qué archivo pido a 300 ppp?',
        a: '2126 × 2835 px. A 150 ppp se nota en una copia de este tamaño, que todavía se mira de cerca.',
      },
    ],
  },
  '20x30': {
    label: '20×30 cm',
    h1: 'Foto 20×30 cm',
    title: `Foto 20×30 cm: 200 × 300 mm, el doble del 10×15${BRAND}`,
    description:
      'La foto de 20×30 cm mide 200 × 300 mm, el doble lineal de un 10×15 y la misma proporción 2:3. No es un A4: le faltan 10 mm de ancho y le sobran 3 de alto.',
    summary:
      'La foto de 20×30 cm mide 200 × 300 mm. Es el doble exacto de un 10×15 y no entra en un marco A4 sin holgura rara.',
    lead: [
      'La foto de 20×30 cm mide 200 × 300 mm (7,87 × 11,81 pulgadas), proporción 2:3. Es, al milímetro, el doble de una foto de 10×15 en cada lado, y por tanto cuatro veces su superficie. La misma imagen, el mismo recorte, el cuádruple de papel.',
      'El A4 mide 210 × 297 mm. La foto es 10 mm más estrecha y 3 mm más alta. No «es prácticamente un A4»: en un marco A4 a sangre, esos 3 mm de alto no entran, y sobra una rendija de ancho. El póster de 30×40 cambia además la proporción a 3:4.',
    ],
    uses: [
      'La ampliación clásica de una copia de 10×15',
      'Marcos de 20×30 en laboratorios',
      'Láminas que quieren la proporción de la foto original, no la del A4',
      'El paso anterior a un póster de 30×40, aceptando que habrá que reencuadrar',
    ],
    watchout:
      'No lo imprimas en A4 «porque cabe» sin mirar el alto. Y no lo confundas con un 8×12 pulgadas (203,2 × 304,8 mm), que es 3,2 mm más ancho y 4,8 mm más alto. El nombre en centímetros es 200 × 300 mm exactos.',
    faqs: [
      {
        q: '¿Cuánto mide una foto de 20×30?',
        a: '200 × 300 mm. En pulgadas, 7,87 × 11,81. Proporción 2:3.',
      },
      {
        q: '¿Es el doble de un 10×15?',
        a: 'Sí, en cada lado. 100 × 2 = 200 y 150 × 2 = 300. La superficie se multiplica por cuatro.',
      },
      {
        q: '¿Cabe en un marco de A4?',
        a: 'No a sangre. El A4 mide 210 × 297 mm: la foto le gana 3 mm de alto y se queda 10 mm corta de ancho.',
      },
    ],
  },
  folio: {
    label: 'Folio',
    h1: 'Tamaño folio',
    title: `Folio: ¡no es solo el A4! Cuatro medidas${BRAND}`,
    description:
      'En España, un folio de papelería es un A4 (210 × 297 mm). El tradicional mide 215 × 315 mm, algunas imprentas dicen 22 × 32 cm y el controlador, 8,5 × 13 pulgadas.',
    summary:
      'Folio no es una sola hoja. En la papelería es un A4; el tradicional mide 215 × 315 mm; el del controlador, 215,9 × 330,2 mm.',
    lead: [
      'Si en España pides un paquete de folios, te dan A4: 210 × 297 mm. Esa es la respuesta del día a día, y es la que vale para la impresora de casa. La palabra, aun así, arrastra otras tres hojas que no coinciden entre sí.',
      'El folio tradicional, el anterior a la norma DIN, mide 215 × 315 mm. Su mitad, la cuartilla de aquel sistema, mide 157,5 × 215 mm. Algunas imprentas siguen anunciando «folio» como 22 × 32 cm, o sea 220 × 320 mm. Y en Windows y en muchos controladores, el papel llamado Folio mide 8,5 × 13 pulgadas: 215,9 × 330,2 mm. Cuatro cortes. Ninguno es ISO salvo el A4 de la papelería.',
    ],
    uses: [
      'Saber qué marcar en el controlador cuando el menú dice Folio',
      'Leer un encargo antiguo que dice folio y no A4',
      'No comprar un marco «folio» sin preguntar los milímetros',
      'Volver al A4, que es lo que MeasureOver y la impresora usan cuando se habla en serio',
    ],
    watchout:
      '¡No des por bueno un solo número! La carta (215,9 × 279,4 mm) tiene casi el ancho del folio tradicional y es 35,6 mm más baja. El Legal (215,9 × 355,6 mm) tiene el ancho del Folio de controlador y es exactamente 25,4 mm — una pulgada — más alto. Quien mezcla los nombres recorta el pie de página o se queda corto de papel.',
    faqs: [
      {
        q: '¿Cuánto mide un folio?',
        a: 'Depende de quién lo diga. En la papelería, 210 × 297 mm (A4). El tradicional, 215 × 315 mm. En algunas imprentas, 220 × 320 mm. En muchos controladores, 215,9 × 330,2 mm.',
      },
      {
        q: '¿Y la cuartilla?',
        a: 'Hoy, un A5 de 148 × 210 mm. La cuartilla del folio tradicional era la mitad de 215 × 315 mm, es decir 157,5 × 215 mm.',
      },
      {
        q: '¿Cuál uso para imprimir?',
        a: '¡A4, 210 × 297 mm, salvo que el PDF ya esté maquetado a otra de estas cifras! MeasureOver no tiene un tamaño llamado folio: si la hoja es la de la papelería, elige esa.',
      },
    ],
  },
};
