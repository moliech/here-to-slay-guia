// Reglas oficiales en español basadas en el manual físico de Here to Slay (Juego Base)
window.HTS_RULES = {
  meta: {
    players: '2 a 6 jugadores',
    duration: '30 a 60 minutos',
    age: '10+ años'
  },

  classes: [
    {
      id: 'Fighter',
      nameEs: 'Guerrero',
      nameEn: 'Fighter',
      animalEs: 'Osos',
      color: '#B8332A',
      softBg: '#FBEAE8',
      specialty: 'Destruir héroes rivales y forzar descartes.'
    },
    {
      id: 'Guardian',
      nameEs: 'Guardián',
      nameEn: 'Guardian',
      animalEs: 'Unicornios',
      color: '#D99B26',
      softBg: '#FEF6E4',
      specialty: 'Proteger tu Grupo, sumar bonos y limpiar maldiciones.'
    },
    {
      id: 'Ranger',
      nameEs: 'Cazador',
      nameEn: 'Ranger',
      animalEs: 'Zorros',
      color: '#2E7D4F',
      softBg: '#E9F6EE',
      specialty: 'Controlar el mazo, mirar cartas y usar Objetos.'
    },
    {
      id: 'Thief',
      nameEs: 'Ladrón',
      nameEn: 'Thief',
      animalEs: 'Gatos',
      color: '#2B629B',
      softBg: '#EBF2FA',
      specialty: 'Quitar cartas de la mano rival y robar Héroes.'
    },
    {
      id: 'Wizard',
      nameEs: 'Mago',
      nameEn: 'Wizard',
      animalEs: 'Conejos',
      color: '#6E3FA3',
      softBg: '#F3ECF9',
      specialty: 'Lanzar Magias, reciclar hechizos y forzar sacrificios.'
    },
    {
      id: 'Bard',
      nameEs: 'Bardo',
      nameEn: 'Bard',
      animalEs: 'Ardillas',
      color: '#D26728',
      softBg: '#FCF0E8',
      specialty: 'Robar muchas cartas, bajar Héroes rápido e intercambiar manos.'
    }
  ],

  keywords: [
    {
      en: 'DRAW',
      es: 'ROBAR (del mazo)',
      detail: 'Toma la carta superior del mazo principal y añádela a tu mano.'
    },
    {
      en: 'DISCARD',
      es: 'DESCARTAR',
      detail: 'Envía una carta de tu mano boca arriba a la pila de descarte.'
    },
    {
      en: 'DESTROY',
      es: 'DESTRUIR',
      detail: 'Envía una carta del Grupo de OTRO jugador a la pila de descarte.'
    },
    {
      en: 'SACRIFICE',
      es: 'SACRIFICAR',
      detail: 'Envía una carta de TU PROPIO Grupo a la pila de descarte.'
    },
    {
      en: 'STEAL',
      es: 'ROBAR (de otro Grupo)',
      detail: 'Mueve un Héroe del Grupo de otro jugador directamente a tu propio Grupo.'
    },
    {
      en: 'CHALLENGE',
      es: 'DESAFIAR',
      detail: 'Intenta frenar un Héroe, Objeto o Magia que alguien intenta jugar. Ambos tiran 2 dados; empate o mayor gana quien desafía.'
    },
    {
      en: 'ATTACK',
      es: 'ATACAR',
      detail: 'Gasta 2 Puntos de Acción y tira 2 dados para intentar cazar un Monstruo del centro.'
    },
    {
      en: 'SLAY',
      es: 'CAZAR',
      detail: 'Si tu tirada de ataque alcanza la meta verde, añades el Monstruo a tu Grupo para siempre.'
    }
  ],

  slides: [
    {
      id: 'goal',
      kicker: 'INTRODUCCIÓN',
      title: 'Objetivo del Juego',
      subtitle: 'Arma tu Grupo de Héroes, sabotea a tus amigos y vence de una de estas dos formas:',
      theme: 'light',
      type: 'goal',
      winOptions: [
        {
          badge: 'OPCIÓN 1',
          title: 'Cazar 3 Monstruos',
          desc: 'Sé el primer jugador en derrotar (SLAY) tres cartas de Monstruo del centro de la mesa.'
        },
        {
          badge: 'OPCIÓN 2',
          title: 'Reunir 6 Clases Distintas',
          desc: 'Termina tu turno con un Grupo completo que tenga representadas las 6 clases diferentes (¡tu Líder de Grupo también cuenta!).'
        }
      ],
      tip: 'Si completas las 6 clases durante tu turno, recuerda que debes mantenerlas hasta terminar tu turno para ganar.'
    },
    {
      id: 'setup',
      kicker: 'PREPARACIÓN',
      title: '¿Cómo Empezar?',
      subtitle: 'Prepara la mesa en menos de 2 minutos siguiendo estos pasos:',
      theme: 'light',
      type: 'setup',
      steps: [
        'Cada jugador elige 1 carta grande de Líder de Grupo (Party Leader) y la pone frente a sí. Las sobrantes vuelven a la caja.',
        'Baraja el mazo principal (cartas claras) y reparte 5 cartas a cada jugador. Deja el mazo al centro con espacio al lado para el descarte.',
        'Baraja los 15 Monstruos (dorso azul oscuro), deja 3 boca arriba en el centro y el resto en un mazo aparte.',
        '¡Empieza quien haya elegido su Líder de Grupo de último! Luego se juega en sentido horario.'
      ],
      note: 'En partidas de 2 jugadores, retira al Líder "The Shadow Claw" (no se usa de a 2).'
    },
    {
      id: 'turn',
      kicker: 'CÓMO JUGAR',
      title: 'Tu Turno: 3 Puntos de Acción',
      subtitle: 'En tu turno recibes 3 Puntos de Acción (PA). Puedes repetir acciones y hacerlas en cualquier orden.',
      theme: 'light',
      type: 'actions',
      actions: [
        {
          cost: '1 PA',
          tone: 'teal',
          items: [
            'ROBAR 1 carta del mazo principal.',
            'JUGAR 1 carta de Héroe, Objeto o Magia de tu mano. (Si bajas un Héroe, puedes tirar enseguida para activar su habilidad).',
            'ACTIVAR la habilidad de 1 Héroe que ya esté en tu Grupo tirando 2 dados (máximo 1 vez por turno por cada Héroe).'
          ]
        },
        {
          cost: '2 PA',
          tone: 'navy',
          items: [
            'ATACAR a uno de los 3 Monstruos boca arriba del centro (debes cumplir primero los requisitos de Grupo que pide).'
          ]
        },
        {
          cost: '3 PA',
          tone: 'amber',
          items: [
            'DESCARTAR toda tu mano (si tienes cartas) y ROBAR 5 cartas nuevas del mazo.'
          ]
        }
      ],
      tip: 'Los PA que no uses se pierden al terminar tu turno. Si una carta dice hacer algo "inmediatamente" (immediately), no gasta PA extra.'
    },
    {
      id: 'classes',
      kicker: 'SÍMBOLOS DE CLASE',
      title: 'Las 6 Clases de Héroes',
      subtitle: 'Cada Héroe y Líder pertenece a una clase. En los Monstruos verás estos colores o el símbolo gris "H".',
      theme: 'light',
      type: 'classes'
    },
    {
      id: 'cards-turn',
      kicker: 'TIPOS DE CARTAS',
      title: 'Héroes, Objetos y Magia',
      subtitle: 'Estas son las cartas que juegas en tu turno gastando 1 Punto de Acción:',
      theme: 'light',
      type: 'cards-turn',
      cards: [
        {
          badge: 'HÉROES',
          badgeColor: '#2E7D4F',
          title: 'Hero Cards',
          points: [
            'No hay límite de cuántos Héroes puedes tener en tu Grupo.',
            'Al jugarlo puedes tirar 2 dados de inmediato para su efecto. Si fallas, el Héroe igual se queda en tu Grupo (no recuperas el PA).'
          ]
        },
        {
          badge: 'OBJETOS',
          badgeColor: '#2B629B',
          title: 'Item Cards (y Malditos)',
          points: [
            'Se deslizan bajo un Héroe (nunca al Líder). Máximo 1 Objeto por Héroe y no se puede reemplazar.',
            'Los Objetos Malditos (Cursed Item, franja morada) se equipan a Héroes RIVALES para perjudicarlos.'
          ]
        },
        {
          badge: 'MAGIA',
          badgeColor: '#6E3FA3',
          title: 'Magic Cards',
          points: [
            'Hechizos de un solo uso con efecto inmediato.',
            'Tras resolver su efecto, van directo a la pila de descarte.'
          ]
        }
      ]
    },
    {
      id: 'instant-cards',
      kicker: 'INTERACCIÓN SIN TURNO',
      title: 'Modificadores y Desafíos (0 PA)',
      subtitle: 'Estas cartas NO gastan Puntos de Acción y se juegan incluso en el turno de los demás:',
      theme: 'light',
      type: 'instant',
      cards: [
        {
          badge: 'MODIFICADORES',
          badgeColor: '#D26728',
          title: 'Modifier Cards (0 PA)',
          points: [
            'Juégalos justo después de que CUALQUIER jugador tire los dados para sumar o restar al resultado.',
            'Varios jugadores pueden acumular múltiples Modificadores sobre la misma tirada. Si trae dos opciones (ej. +2/-2), anuncia cuál usas.',
            'No pueden ser desafiados y van al descarte tras usarse.'
          ]
        },
        {
          badge: 'DESAFÍOS',
          badgeColor: '#B8332A',
          title: 'Challenge Cards (0 PA)',
          points: [
            'Cuando un rival intente jugar un Héroe, Objeto o Magia, di "¡Desafío!" y baja esta carta.',
            'Ambos tiran 2 dados. Si sacas IGUAL O MAYOR que tu rival, cancelas su carta (va al descarte y pierde su PA).',
            'Solo se puede lanzar 1 Desafío por cada carta jugada.'
          ]
        }
      ]
    },
    {
      id: 'party-leaders',
      kicker: 'CARTA GRANDE · TU ZONA',
      title: 'Líderes de Grupo (Party Leaders)',
      subtitle: 'Te representa toda la partida. Aunque parece un Héroe, funciona diferente:',
      theme: 'light',
      type: 'party-leaders',
      points: [
        'Habilidad pasiva permanente: se activa cada vez que se cumpla su condición (incluso varias veces en un mismo turno). Si la olvidas, no puedes volver atrás.',
        'Intocable: nunca puede ser destruido, sacrificado, robado ni devuelto a tu mano, y tampoco equipa Objetos.',
        '¿Cómo cuenta? SÍ cuenta como su clase de color (para ganar con 6 clases y requisitos de color en Monstruos), pero NO cuenta como símbolo gris "H".'
      ],
      compare: [
        { aspect: 'Habilidad', leader: 'Pasiva (sin dados)', hero: '1 PA + tirar 2 dados (1/turno)' },
        { aspect: '¿Se elimina?', leader: 'Nunca (intocable)', hero: 'Puede destruirse o robarse' },
        { aspect: 'Requisito "H"', leader: 'NO cuenta como Héroe', hero: 'SÍ cuenta como "H"' },
        { aspect: 'Objetos', leader: 'No puede equipar', hero: 'Máximo 1 Objeto' }
      ],
      note: 'En partidas de 2 jugadores no se usa a The Shadow Claw.'
    },
    {
      id: 'monsters',
      kicker: 'CARTAS GRANDES · CENTRO DE MESA',
      title: 'Cómo Matar un Monstruo',
      subtitle: 'Sigue estos 3 pasos en tu turno para cazar (SLAY) uno de los 3 Monstruos del centro:',
      theme: 'dark',
      type: 'monsters',
      steps: [
        'Cumple los requisitos (REQUIREMENT): debes tener esas cartas ya en tu Grupo. El círculo de color acepta Líder o Héroe; el gris "H" solo Héroes. 1 carta solo cubre 1 círculo.',
        'Gasta 2 PA y tira 2 dados: los 2 PA se gastan sí o sí. Tras tirar, cualquiera puede jugar Modificadores (no se puede usar Challenge contra un ataque).',
        'Compara tu total final: Verde = lo cazas, ganas su habilidad permanente y volteas otro Monstruo. Rojo = castigo. En el medio = no pasa nada.'
      ],
      monsterExample: {
        name: 'Orthus (Ejemplo del Manual)',
        requires: ['Wizard', 'Any'],
        slay: '8+',
        slayText: '¡LO CAZAS! Pasa a tu mesa y ganas su habilidad permanente.',
        midRange: '5 – 7',
        midText: 'No pasa nada. Pierdes los 2 PA y Orthus sigue vivo.',
        fail: '4-',
        failText: 'CASTIGO: Descartas 2 cartas (otros Monstruos piden sacrificar 1 Héroe).'
      },
      note: 'Dato curioso: Dracos es el único Monstruo al revés (lo cazas con 5- y te castiga con 8+). Si cazas tu 3er Monstruo, ganas la partida.'
    },
    {
      id: 'keywords',
      kicker: 'DICCIONARIO RÁPIDO',
      title: '8 Palabras Clave de las Cartas',
      subtitle: 'En las cartas físicas verás estas palabras en MAYÚSCULAS. Tenlas a mano en tu primera partida:',
      theme: 'light',
      type: 'keywords'
    }
  ],

  quickRef: {
    costs: [
      { cost: '1 PA', label: 'Robar 1 carta del mazo' },
      { cost: '1 PA', label: 'Jugar Héroe, Objeto o Magia' },
      { cost: '1 PA', label: 'Activar efecto de un Héroe en mesa (1 vez/turno)' },
      { cost: '2 PA', label: 'Atacar un Monstruo del centro' },
      { cost: '3 PA', label: 'Descartar toda tu mano y robar 5' },
      { cost: '0 PA', label: 'Jugar Modificador o Desafío (en cualquier turno)' }
    ],
    gotchas: [
      {
        title: 'DESTROY vs. SACRIFICE',
        text: 'DESTROY elimina un Héroe RIVAL. SACRIFICE te obliga a eliminar un Héroe PROPIO. Los escudos contra destrucción (como Terratuga o Mighty Blade) NO protegen contra SACRIFICE.'
      },
      {
        title: '¿Cuenta mi Líder para los Monstruos?',
        text: 'Si un Monstruo pide una clase de color (ej. Mago morado), tu Líder Mago SÍ cumple ese requisito. Si pide el símbolo gris "H", solo cuentan cartas de Héroe (tu Líder no es Héroe).'
      },
      {
        title: 'Empates en un Desafío (Challenge)',
        text: 'Si ambos sacan el mismo número al desafiar, GANA QUIEN DESAFIÓ. La carta rival va al descarte y no recupera su Punto de Acción.'
      },
      {
        title: 'Un mismo símbolo no cumple dos requisitos',
        text: 'Si un Monstruo pide "Mago + H", necesitas 2 cartas distintas (1 Mago y otro Héroe cualquiera). Un solo Héroe Mago no cubre ambos íconos.'
      },
      {
        title: 'Límite de 1 Objeto por Héroe',
        text: 'No puedes reemplazar un Objeto equipado por otro. Si el Héroe muere, es robado o vuelve a tu mano, su Objeto equipado va con él.'
      }
    ]
  }
};
