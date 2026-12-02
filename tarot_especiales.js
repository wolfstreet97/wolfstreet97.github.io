// Sala de la Vidente · Tiradas especiales (Selene, 2-12-2026, aprobado por Wolf en la reunión del 2-12).
// cartaDia: la misma carta para todos durante el día (desde el 5-12-2026). Claves "0"…"21" = número del arcano en ARCANOS.
// nochebuena: tirada de 3 cartas del 24-12-2026, noche de luna llena (la Luna en Cáncer, su casa).
// Lectura de entretenimiento: nada de diagnósticos, consejos de inversión ni promesas.
window.TAROT_ESPECIALES = {
  cartaDia: {
    desde: "2026-12-05",
    titulo: {es:"La carta del día", en:"Card of the day"},
    intro: {
      es:"He barajado para toda la ciudad a la vez: esta es la carta que hoy sostiene el cielo sobre ti.",
      en:"I have shuffled for the whole city at once: this is the card the sky is holding over you today."
    },
    mensajes: {
      "0": {
        es:{m:"Hoy el abismo no es un peligro, es una puerta. El Loco camina con el sol de cara y un perro a sus pies que le avisa sin frenarle: confía en tu instinto, pero escúchalo. Lo que empieces hoy con el corazón ligero llevará tu sello desde el primer paso.",
            c:"Di que sí a una invitación o a una idea que te haga sonreír, sin pedirle garantías."},
        en:{m:"Today the edge of the cliff is not a danger, it is a doorway. The Fool walks facing the sun with a small dog at his heels that warns him without holding him back: trust your instinct, but listen to it. Whatever you begin today with a light heart will carry your mark from the very first step.",
            c:"Say yes to an invitation or an idea that makes you smile, without asking it for guarantees."}
      },
      "1": {
        es:{m:"Sobre la mesa del Mago están los cuatro elementos, y hoy están también sobre la tuya: tienes todo lo que necesitas, aunque aún no lo hayas ordenado. Una mano apunta al cielo y la otra a la tierra; la idea ya está, ahora toca bajarla.",
            c:"Elige una sola cosa que llevas tiempo pensando y dale hoy su primer paso real."},
        en:{m:"On the Magician's table lie the four elements, and today they lie on yours too: you have everything you need, even if you have not put it in order yet. One hand points to the sky, the other to the earth; the idea is already there, now it must come down.",
            c:"Pick one thing you have been thinking about for a while and give it its first real step today."}
      },
      "2": {
        es:{m:"La Sacerdotisa guarda un velo de granadas a su espalda: hoy no todo se dice, y no todo hace falta saberlo ya. La respuesta que buscas fuera está madurando dentro de ti, en ese silencio que solemos llenar con ruido. Un sueño, una intuición o una frase suelta pueden traerte la pista.",
            c:"Regálate diez minutos de silencio sin pantallas y apunta lo primero que te venga."},
        en:{m:"The High Priestess keeps a veil of pomegranates behind her: today not everything is spoken, and not everything needs to be known yet. The answer you are looking for out there is ripening inside you, in that silence we usually fill with noise. A dream, a hunch or a stray sentence may bring you the clue.",
            c:"Give yourself ten screen-free minutes of silence and write down the first thing that comes."}
      },
      "3": {
        es:{m:"La Emperatriz se sienta entre trigo maduro: hoy la abundancia empieza por cómo te tratas a ti. Lo que cuidas, crece; lo que riegas con prisa, se seca. Es un día fértil para crear algo bello, para el cariño y para disfrutar de los sentidos sin culpa.",
            c:"Haz hoy algo solo por placer: una comida rica, un paseo con luz o un detalle para alguien que quieres."},
        en:{m:"The Empress sits among ripe wheat: today abundance begins with how you treat yourself. What you nurture grows; what you water in a hurry dries up. It is a fertile day to create something beautiful, for tenderness, and to enjoy your senses without guilt.",
            c:"Do one thing purely for pleasure today: a good meal, a walk in the light or a small gift for someone you love."}
      },
      "4": {
        es:{m:"El Emperador se sienta en piedra, con montañas detrás: hoy tu fuerza está en el orden. Pon límites claros, cumple lo que prometes y verás cómo el caos de alrededor se calma solo. La autoridad que buscas no se pide, se construye.",
            c:"Escribe tres prioridades para hoy y protege la primera de cualquier interrupción."},
        en:{m:"The Emperor sits on stone with mountains behind him: today your strength lies in order. Set clear boundaries, keep what you promise, and watch the chaos around you settle on its own. The authority you seek is not asked for; it is built.",
            c:"Write down three priorities for today and guard the first one from any interruption."}
      },
      "5": {
        es:{m:"El Sumo Sacerdote sostiene dos llaves cruzadas: hoy la respuesta está en lo que ya se sabe, en la experiencia de quien recorrió antes ese camino. No tienes que inventarlo todo tú. Un consejo, un maestro o una tradición de tu familia guardan la llave que buscas.",
            c:"Pregunta hoy a alguien con más experiencia lo que llevas días dándole vueltas."},
        en:{m:"The Hierophant holds two crossed keys: today the answer lies in what is already known, in the experience of those who walked this path before you. You do not have to invent everything yourself. A piece of advice, a mentor or a family tradition holds the key you are looking for.",
            c:"Ask someone more experienced today about the thing you have been turning over for days."}
      },
      "6": {
        es:{m:"Sobre Los Enamorados vuela un ángel que no decide por ellos: hoy la elección es tuya, y es del corazón. No se trata solo de amor; se trata de elegir lo que de verdad va contigo, aunque lo otro sea más cómodo. Cuando eliges desde tus valores, nada se rompe por dentro.",
            c:"Ante la duda de hoy, pregúntate qué opción podrías explicar con orgullo dentro de un año."},
        en:{m:"An angel flies above The Lovers but does not choose for them: today the choice is yours, and it belongs to the heart. It is not only about love; it is about choosing what truly fits you, even if the other option is more comfortable. When you choose from your values, nothing breaks inside.",
            c:"When in doubt today, ask yourself which option you could explain with pride a year from now."}
      },
      "7": {
        es:{m:"El Carro avanza tirado por dos esfinges, una blanca y una negra, que no llevan riendas: las guía la voluntad. Hoy tus fuerzas opuestas, razón y deseo, pueden ir en la misma dirección si tú marcas el rumbo. Es día de avanzar, no de esperar permiso.",
            c:"Termina hoy esa tarea que llevas arrastrando; la sensación de victoria te empujará el resto de la semana."},
        en:{m:"The Chariot moves forward drawn by two sphinxes, one white and one black, with no reins at all: willpower guides them. Today your opposing forces, reason and desire, can pull in the same direction if you set the course. It is a day to move forward, not to wait for permission.",
            c:"Finish today that task you have been dragging along; the taste of victory will carry you through the week."}
      },
      "8": {
        es:{m:"En La Fuerza, una mujer cierra la boca de un león con las manos desnudas y una sonrisa. Hoy no ganas a gritos: ganas con calma, con paciencia y con ternura hacia tu propio carácter. Lo que domas con cariño ya no vuelve a morderte.",
            c:"Si algo te enciende hoy, respira tres veces antes de responder."},
        en:{m:"In Strength, a woman closes a lion's jaws with her bare hands and a smile. Today you do not win by shouting: you win with calm, patience and tenderness towards your own temper. What you tame with kindness never bites you again.",
            c:"If something sets you off today, take three breaths before you answer."}
      },
      "9": {
        es:{m:"El Ermitaño sube a la montaña con un farol donde brilla una estrella: no huye del mundo, va a buscar su propia luz. Hoy la claridad llega en soledad, lejos de las opiniones ajenas. Lo que descubras a solas iluminará luego el camino de otros.",
            c:"Date hoy un rato a solas, sin ruido ni pantallas, para escuchar lo que de verdad piensas."},
        en:{m:"The Hermit climbs the mountain with a lantern holding a star: he is not fleeing the world, he is seeking his own light. Today clarity comes in solitude, far from other people's opinions. What you discover alone will later light the way for others.",
            c:"Take some time alone today, with no noise or screens, to hear what you really think."}
      },
      "10": {
        es:{m:"La Rueda de la Fortuna gira y nadie se queda arriba ni abajo para siempre. Hoy algo se mueve a tu favor: una casualidad, un nombre que reaparece, una puerta que se abre sin empujar. No intentes sujetar la rueda; súbete a ella con los ojos abiertos.",
            c:"Fíjate hoy en las coincidencias y responde a la que te haga sentir un pequeño escalofrío."},
        en:{m:"The Wheel of Fortune turns, and no one stays at the top or the bottom forever. Today something shifts in your favour: a coincidence, a name that reappears, a door that opens without being pushed. Do not try to hold the wheel still; climb aboard with your eyes open.",
            c:"Notice the coincidences today and answer the one that gives you a small shiver."}
      },
      "11": {
        es:{m:"La Justicia sostiene la balanza en una mano y la espada en la otra: hoy cada cosa vuelve a su sitio. Lo que sembraste con honestidad empieza a dar su fruto, y lo que quedó pendiente pide ser resuelto con claridad. Haz justicia también contigo: ni más culpa ni menos mérito del que te toca.",
            c:"Cierra hoy un asunto pendiente con una conversación clara o un papel en orden."},
        en:{m:"Justice holds the scales in one hand and the sword in the other: today everything returns to its place. What you sowed honestly begins to bear fruit, and what was left hanging asks to be settled clearly. Be fair to yourself as well: no more guilt and no less credit than you deserve.",
            c:"Close one open matter today with a clear conversation or a document put in order."}
      },
      "12": {
        es:{m:"El Colgado pende boca abajo y, sin embargo, su rostro está sereno y su cabeza brilla. Hoy no es día de forzar: es día de mirar lo mismo desde otro ángulo. Esa espera que te impacienta está preparando una comprensión que no habrías tenido con prisa.",
            c:"Antes de decidir hoy, pregúntate cómo lo vería alguien que te quiere y no está metido en el problema."},
        en:{m:"The Hanged Man hangs upside down, yet his face is serene and his head glows. Today is not a day for forcing things: it is a day to look at the same thing from another angle. The wait that makes you restless is preparing an understanding you would never have reached in a hurry.",
            c:"Before deciding anything today, ask yourself how someone who loves you, and is not caught up in it, would see it."}
      },
      "13": {
        es:{m:"La Muerte del tarot no habla de finales tristes, sino de estaciones: detrás de su caballo, un sol nace entre dos torres. Hoy algo pide terminar para que lo nuevo tenga sitio. Soltar no es perder; es abrir la mano para poder recibir.",
            c:"Despréndete hoy de una cosa, un hábito o una conversación que ya no te representa."},
        en:{m:"Death in the tarot does not speak of sad endings but of seasons: behind its horse, a sun rises between two towers. Today something asks to end so that the new can find room. Letting go is not losing; it is opening your hand so you can receive.",
            c:"Release one object, habit or conversation today that no longer represents who you are."}
      },
      "14": {
        es:{m:"La Templanza vierte agua de una copa a otra sin derramar una gota, con un pie en la tierra y otro en el río. Hoy tu magia es la medida justa: ni todo ni nada. Mezcla con paciencia lo que parecía incompatible y verás que sale algo nuevo y sereno.",
            c:"Baja hoy un punto el ritmo, bebe agua y no tomes decisiones con el ánimo en los extremos."},
        en:{m:"Temperance pours water from one cup to another without spilling a drop, one foot on land and one in the river. Today your magic is the right measure: neither all nor nothing. Patiently blend what seemed incompatible and you will see something new and calm emerge.",
            c:"Slow your pace a notch today, drink water, and make no decisions while your mood is at an extreme."}
      },
      "15": {
        es:{m:"En El Diablo, las cadenas cuelgan tan flojas del cuello de los amantes que podrían quitárselas solos. Hoy mira con honestidad qué te ata: un hábito, un deseo, una dependencia o el miedo a perder algo. Reconocerlo ya es empezar a soltarlo.",
            c:"Identifica hoy una cosa que haces por inercia y no por gusto, y sáltatela una vez."},
        en:{m:"In The Devil, the chains hang so loosely around the lovers' necks that they could lift them off themselves. Today look honestly at what binds you: a habit, a craving, a dependency or the fear of losing something. Naming it is already the start of letting it go.",
            c:"Spot one thing you do out of habit rather than desire today, and skip it once."}
      },
      "16": {
        es:{m:"Un rayo cae sobre La Torre y la corona sale volando: lo que estaba mal construido no aguanta más. Hoy una verdad puede sacudirte, pero no viene a destruirte sino a liberarte de una estructura que te quedaba pequeña. Después del relámpago, el aire siempre está más limpio.",
            c:"Si algo se tambalea hoy, no lo apuntales a la fuerza: pregúntate qué querías cambiar desde hace tiempo."},
        en:{m:"Lightning strikes The Tower and the crown goes flying: what was badly built cannot hold any longer. Today a truth may shake you, but it does not come to destroy you; it comes to free you from a structure you had outgrown. After the lightning, the air is always cleaner.",
            c:"If something wobbles today, do not prop it up by force: ask yourself what you have long wanted to change."}
      },
      "17": {
        es:{m:"Tras la tormenta, La Estrella se arrodilla junto al agua bajo ocho estrellas y lo devuelve todo a la tierra y al río. Hoy es un día de esperanza tranquila, de sanar sin prisa y de volver a creer en ti. Lo que pidas desde la calma tiene una luz especial.",
            c:"Escribe hoy un deseo en una frase y guárdalo donde lo veas cada mañana."},
        en:{m:"After the storm, The Star kneels by the water beneath eight stars and gives everything back to the earth and the river. Today is a day of quiet hope, of healing without rush and of believing in yourself again. What you ask for from a calm place carries a special light.",
            c:"Write a wish in a single sentence today and keep it where you will see it every morning."}
      },
      "18": {
        es:{m:"Bajo La Luna, un perro y un lobo aúllan y un cangrejo sale del agua: hoy lo que sientes es más profundo de lo que parece. No todo es lo que aparenta, y tu intuición lo sabe. No decidas desde el miedo; deja que la marea baje y verás el camino entre las dos torres.",
            c:"Hoy no tomes por cierto ningún rumor ni ninguna suposición: pregunta antes de imaginar."},
        en:{m:"Beneath The Moon, a dog and a wolf howl and a crayfish crawls out of the water: today what you feel runs deeper than it seems. Not everything is as it appears, and your intuition knows it. Do not decide from fear; let the tide go out and you will see the path between the two towers.",
            c:"Today, take no rumour or assumption as fact: ask before you imagine."}
      },
      "19": {
        es:{m:"El Sol ilumina a un niño que cabalga sin silla y con los brazos abiertos: hoy no hay nada que esconder. Es un día de claridad, alegría sencilla y éxito que se comparte. Lo que muestres tal como eres caerá bien, porque hoy la luz está de tu parte.",
            c:"Comparte hoy una buena noticia o un logro tuyo sin quitarle importancia."},
        en:{m:"The Sun shines on a child riding bareback with open arms: today there is nothing to hide. It is a day of clarity, simple joy and success that is shared. Whatever you show just as you are will be well received, because today the light is on your side.",
            c:"Share some good news or one of your achievements today without playing it down."}
      },
      "20": {
        es:{m:"En El Juicio suena la trompeta y quienes dormían se levantan con los brazos abiertos. Hoy algo de tu pasado vuelve, no para atarte, sino para que lo mires con ojos nuevos y lo cierres en paz. Es una llamada a ser quien ya sabes que puedes ser.",
            c:"Responde hoy a esa llamada que llevas tiempo oyendo: un mensaje, un proyecto o un perdón pendiente."},
        en:{m:"In Judgement the trumpet sounds and those who slept rise with open arms. Today something from your past returns, not to bind you, but so you can see it with new eyes and close it in peace. It is a call to become who you already know you can be.",
            c:"Answer today the call you have been hearing for a while: a message, a project or a pending forgiveness."}
      },
      "21": {
        es:{m:"El Mundo cierra el viaje de los Arcanos: una figura danza dentro de una corona de laurel, rodeada por los cuatro elementos. Hoy algo se completa, y mereces sentirlo. Celebra el círculo que cierras, porque en cuanto lo hagas empezará el siguiente.",
            c:"Date hoy un pequeño homenaje por algo que has terminado, por pequeño que parezca."},
        en:{m:"The World closes the journey of the Arcana: a figure dances inside a laurel wreath, surrounded by the four elements. Today something comes full circle, and you deserve to feel it. Celebrate the circle you are closing, because the moment you do, the next one begins.",
            c:"Treat yourself today for something you have finished, however small it may seem."}
      }
    }
  },

  nochebuena: {
    dia: "2026-12-24",
    titulo: {es:"Tirada de Nochebuena", en:"Christmas Eve reading"},
    intro: {
      es:"Esta Nochebuena la luna sale llena, en Cáncer, su propia casa: la luna del hogar, de la familia y de la memoria. Bajo su luz plateada, saca tres cartas: una para despedir el año, otra para recibir su regalo y la última para sembrar tu deseo.",
      en:"This Christmas Eve the moon rises full in Cancer, its own home: the moon of hearth, family and memory. Beneath its silver light, draw three cards: one to bid the year farewell, one to receive its gift, and the last to plant your wish."
    },
    posiciones: {
      es:["Lo que despides de 2026","El regalo de esta luna llena","La semilla de tu deseo para 2027"],
      en:["What you release from 2026","The gift of this full moon","The seed of your wish for 2027"]
    },
    cierre: {
      es:[
        "Que la luna llena de esta noche ilumine lo que ya está en tu mano. Las cartas señalan caminos; quien los anda eres tú.",
        "Guarda tu deseo en silencio hasta que empiece a florecer. Feliz Nochebuena, y que 2027 te encuentre con el corazón abierto.",
        "Lo que sueltas esta noche deja sitio a lo que viene. Brinda por lo vivido y por todo lo que aún te queda por estrenar.",
        "Esta luna vuelve a casa, y tú también. Que la luz de esta noche te acompañe en cada paso del año nuevo."
      ],
      en:[
        "May tonight's full moon light up what is already in your hands. The cards point to paths; you are the one who walks them.",
        "Keep your wish quiet until it begins to bloom. Merry Christmas Eve, and may 2027 find you with an open heart.",
        "What you release tonight makes room for what is coming. Raise a glass to all you have lived and all you have yet to begin.",
        "This moon returns home, and so do you. May the light of this night walk beside you through every step of the new year."
      ]
    }
  }
};
