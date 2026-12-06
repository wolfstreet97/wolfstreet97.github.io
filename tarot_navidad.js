// Baraja especial de Navidad de Vice City (Sala de la Vidente · Selene, Aurora y Orión, 5-12-2026).
// Solo se usa del 1 de diciembre al 7 de enero (Reyes incluidos). Claves "0"…"21" = número del arcano en ARCANOS.
// La Navidad y la ciudad de neón son la ambientación: el significado de cada carta es el clásico.
window.TAROT_NAVIDAD = {
  desde: "12-01", hasta: "01-07",
  nombre: {es:"Baraja de Navidad de Vice City", en:"Vice City Christmas Deck"},
  aviso: {
    es:"Esta baraja solo sale en estas fiestas, del 1 de diciembre al 7 de enero (Reyes incluidos). Después vuelve a dormir hasta la próxima Navidad.",
    en:"This deck only comes out for the holidays, from December 1st to January 7th. Then it goes back to sleep until next Christmas."
  },
  cartas: {
    "0": {
      t:{es:"El Loco de Nochebuena", en:"The Christmas Eve Fool"},
      escena:{es:"Un turista en chanclas y gorro de Papá Noel cruza el paseo marítimo de neón con un regalo bajo el brazo, mientras un perrito le ladra para avisarle.", en:"A tourist in flip-flops and a Santa hat crosses the neon seafront with a gift under his arm, while a little dog barks to warn him."},
      toque:{es:"Llega con el corazón ligero algo que aún no tiene nombre. Este año, atrévete a estrenar sin tenerlo todo pensado: el primer paso ya es un regalo.", en:"Something without a name yet arrives with a light heart. This year, dare to begin without having it all figured out: the first step is already a gift."},
      toqueR:{es:"Ojo con lanzarte a ciegas solo por la euforia de las fiestas. Escucha a ese perrito que te avisa: la aventura puede esperar a que mires dónde pisas.", en:"Careful not to leap blindly just because of the holiday rush. Listen to the little dog warning you: the adventure can wait until you see where you step."}
    },
    "1": {
      t:{es:"El Mago de las Luces", en:"The Magician of Lights"},
      escena:{es:"Un mago callejero bajo los neones con los cuatro elementos convertidos en adornos: un bastón de caramelo, una copa de ponche, una espada de luz y una estrella dorada.", en:"A street magician under the neon lights with the four elements turned into ornaments: a candy-cane wand, a cup of punch, a sword of light and a golden star."},
      toque:{es:"Tienes sobre la mesa todo lo que necesitas para que estas fiestas sean como tú quieres. Lo que digas con intención en estos días tiene fuerza: úsala.", en:"Everything you need to make these holidays your own is already on the table. What you say with intention these days carries power: use it."},
      toqueR:{es:"Tienes el talento, pero se está quedando en el truco. No prometas lo que no vas a envolver de verdad, ni te dejes deslumbrar por quien solo hace brillar las luces.", en:"You have the talent, but it is staying a trick. Don't promise what you won't truly wrap, and don't be dazzled by someone who only makes the lights sparkle."}
    },
    "2": {
      t:{es:"La Sacerdotisa de la Noche Buena", en:"The High Priestess of the Holy Night"},
      escena:{es:"Una mujer serena entre dos palmeras con luces, una blanca y otra negra, con la luna a sus pies y un velo de flores de Pascua detrás.", en:"A serene woman between two palm trees wrapped in lights, one white and one black, with the moon at her feet and a veil of poinsettias behind her."},
      toque:{es:"Entre tanto ruido de fiesta, la respuesta te llega en silencio. Ese presentimiento que no le has contado a nadie sabe más de lo que crees.", en:"Amid all the party noise, the answer comes to you in silence. That hunch you haven't told anyone knows more than you think."},
      toqueR:{es:"Estás tapando tu intuición con tanto plan y tanta prisa. Regálate un rato a solas esta semana: lo que callas pide que lo escuches.", en:"You are drowning out your intuition with so many plans and so much rush. Give yourself some time alone this week: what you keep quiet is asking to be heard."}
    },
    "3": {
      t:{es:"La Emperatriz del Banquete", en:"The Empress of the Feast"},
      escena:{es:"Una mujer radiante preside un banquete navideño en un jardín tropical, con frutas, flores y una corona de doce estrellas.", en:"A radiant woman presides over a Christmas feast in a tropical garden, with fruit, flowers and a crown of twelve stars."},
      toque:{es:"Es tiempo de abundancia, de mesa llena y de cuidar a los tuyos. Lo que siembras con cariño crece: una idea, un hogar, un proyecto con tu firma.", en:"It is a time of abundance, a full table and caring for your people. What you plant with love grows: an idea, a home, a project with your name on it."},
      toqueR:{es:"Das tanto a todos que te has dejado sin plato en tu propia mesa. Esta Navidad, cuídate también a ti: no hace falta agotarte para dar amor.", en:"You give so much to everyone that you've left yourself without a plate at your own table. This Christmas, care for yourself too: you don't need to exhaust yourself to give love."}
    },
    "4": {
      t:{es:"El Emperador del Ático", en:"The Emperor of the Penthouse"},
      escena:{es:"Un hombre firme en su trono de un ático art déco, con el cetro en la mano y toda la ciudad iluminada a sus pies.", en:"A steady man on his throne in an art deco penthouse, scepter in hand, with the whole lit-up city at his feet."},
      toque:{es:"Pon orden y estructura en lo que quieres para el año nuevo. Tu palabra y tu constancia son la base sobre la que se levanta todo lo demás.", en:"Bring order and structure to what you want for the new year. Your word and your steadiness are the foundation everything else stands on."},
      toqueR:{es:"Querer controlarlo todo, hasta la cena, te está quitando la alegría. Suelta un poco las riendas: mandar no es lo mismo que sostener.", en:"Wanting to control everything, even dinner, is stealing your joy. Loosen the reins a little: ruling is not the same as holding together."}
    },
    "5": {
      t:{es:"El Maestro del Coro", en:"The Choir Master"},
      escena:{es:"Un maestro dirige un coro de villancicos en una capilla blanca junto al mar, con dos llaves cruzadas en la mano.", en:"A master leads a carol choir in a white chapel by the sea, holding two crossed keys."},
      toque:{es:"Las tradiciones de tu familia guardan una sabiduría que ahora te sirve. Escucha el consejo de alguien con experiencia: te abre una puerta.", en:"Your family's traditions hold a wisdom that serves you now. Listen to the advice of someone experienced: it opens a door for you."},
      toqueR:{es:"No tienes por qué celebrar como dicen los demás. Si una costumbre ya no va contigo, puedes cantar tu propia canción con respeto.", en:"You don't have to celebrate the way others say. If a custom no longer fits you, you can sing your own song with respect."}
    },
    "6": {
      t:{es:"Los Enamorados del Muérdago", en:"The Mistletoe Lovers"},
      escena:{es:"Una pareja bajo una rama de muérdago en la playa de noche, con un ángel de neón que extiende sus alas sobre ellos.", en:"A couple under a sprig of mistletoe on the beach at night, with a neon angel spreading its wings above them."},
      toque:{es:"Una elección del corazón te está esperando bajo el muérdago. Elige lo que de verdad va con tus valores: cuando eres fiel a ti, el amor encaja solo.", en:"A choice of the heart is waiting for you under the mistletoe. Choose what truly matches your values: when you are true to yourself, love falls into place."},
      toqueR:{es:"Hay una duda que estás aplazando para después de las fiestas. Elegir a medias no te deja disfrutar de ninguna de las dos opciones.", en:"There's a doubt you keep putting off until after the holidays. Choosing halfway doesn't let you enjoy either option."}
    },
    "7": {
      t:{es:"El Carro de los Renos de Luz", en:"The Chariot of the Light Reindeer"},
      escena:{es:"Un descapotable sin marca avanza por la avenida de neón tirado por dos renos de luz, uno blanco y otro negro, sin riendas.", en:"An unbranded convertible drives down the neon avenue, pulled by two reindeer of light, one white and one black, with no reins."},
      toque:{es:"Entras en el año nuevo con fuerza y con rumbo. Tu voluntad lleva a la vez lo que sientes y lo que piensas: no necesitas riendas para avanzar.", en:"You enter the new year with strength and direction. Your will steers both what you feel and what you think: you need no reins to move forward."},
      toqueR:{es:"Cada reno tira hacia un lado y te estás dispersando entre mil planes. Elige un rumbo antes de pisar el acelerador.", en:"Each reindeer is pulling a different way and you are scattering yourself across a thousand plans. Choose a direction before you hit the gas."}
    },
    "8": {
      t:{es:"La Fuerza de la Pantera", en:"Strength of the Panther"},
      escena:{es:"Una mujer tranquila acaricia a una pantera de Florida que lleva un lazo rojo al cuello, junto a las palmeras iluminadas.", en:"A calm woman strokes a Florida panther wearing a red bow around its neck, beside the lit-up palm trees."},
      toque:{es:"Tu mayor fuerza estas fiestas es la paciencia. Ante esa mesa tensa o esa conversación difícil, la dulzura calma más que cualquier grito.", en:"Your greatest strength this season is patience. Facing that tense table or difficult conversation, gentleness calms more than any shout."},
      toqueR:{es:"Estás dudando de tu propia fuerza. No te hace falta rugir: recuerda todo lo que ya has domado este año y respira.", en:"You are doubting your own strength. You don't need to roar: remember everything you've already tamed this year, and breathe."}
    },
    "9": {
      t:{es:"El Farero de los Keys", en:"The Lighthouse Keeper of the Keys"},
      escena:{es:"Un viejo farero sube la escalera de un faro en los cayos con un farol en el que brilla la estrella de Navidad.", en:"An old lighthouse keeper climbs the stairs of a lighthouse on the keys, holding a lantern where the Christmas star shines."},
      toque:{es:"Entre tanto bullicio, un rato de silencio te va a dar la respuesta que buscas. Tu luz interior alumbra el camino de otros sin que lo sepas.", en:"Amid all the bustle, a moment of silence will give you the answer you seek. Your inner light guides others without you even knowing it."},
      toqueR:{es:"Una cosa es buscar calma y otra encerrarte en tu faro. Si te sientes solo estas fiestas, abre la puerta: alguien quiere subir a verte.", en:"Seeking calm is one thing; locking yourself in your lighthouse is another. If you feel alone this season, open the door: someone wants to come up and see you."}
    },
    "10": {
      t:{es:"La Noria del Muelle", en:"The Pier Ferris Wheel"},
      escena:{es:"La gran noria del muelle gira encendida con luces de Navidad sobre el mar de noche.", en:"The great pier Ferris wheel turns, lit with Christmas lights over the night sea."},
      toque:{es:"La rueda gira y el cambio de año trae un giro a tu favor. Súbete con alegría: lo que estaba abajo empieza a subir.", en:"The wheel turns and the turn of the year brings a twist in your favor. Get on with joy: what was down begins to rise."},
      toqueR:{es:"Si sientes que la noria se ha parado, es solo una pausa en lo alto. Lo que no depende de ti, suéltalo: la rueda volverá a girar.", en:"If the wheel feels stuck, it's only a pause at the top. Let go of what doesn't depend on you: the wheel will turn again."}
    },
    "11": {
      t:{es:"La Justicia de las Guirnaldas", en:"Justice of the Garlands"},
      escena:{es:"Una jueza serena en un juzgado art déco adornado con guirnaldas, con la balanza en una mano y la espada en la otra.", en:"A serene judge in an art deco courthouse decked with garlands, holding the scales in one hand and the sword in the other."},
      toque:{es:"Es el momento de hacer balance con honestidad: lo que diste, lo que recibiste. Una decisión justa y clara te deja empezar el año en paz.", en:"It's time for an honest balance: what you gave, what you received. A fair, clear decision lets you start the year in peace."},
      toqueR:{es:"Algo no está equilibrado y lo sabes. No lo dejes para enero: una conversación sincera ahora pone cada cosa en su sitio.", en:"Something is out of balance and you know it. Don't leave it for January: an honest conversation now puts everything in its place."}
    },
    "12": {
      t:{es:"El Colgado de las Luces", en:"The Hanged Man of the Lights"},
      escena:{es:"Un hombre sereno cuelga boca abajo del tejado mientras pone las luces de Navidad, con la cabeza rodeada de un brillo dorado.", en:"A serene man hangs upside down from the roof while putting up Christmas lights, his head surrounded by a golden glow."},
      toque:{es:"Mira lo mismo desde otro ángulo y verás lo que antes no veías. Esta pausa de fin de año no te frena: te prepara.", en:"Look at the same thing from another angle and you'll see what you couldn't before. This year-end pause doesn't hold you back: it prepares you."},
      toqueR:{es:"Llevas demasiado tiempo esperando a que cambie algo sin moverte. Baja del tejado: el sacrificio que nadie te pide no hace falta.", en:"You've been waiting too long for something to change without moving. Come down from the roof: a sacrifice no one asks of you isn't needed."}
    },
    "13": {
      t:{es:"El Jinete del Último Amanecer", en:"The Rider of the Last Dawn"},
      escena:{es:"Un jinete esqueleto con armadura avanza al amanecer del último día del año entre flores de Pascua; al fondo, el sol sale entre dos torres.", en:"An armored skeleton rider advances at dawn on the last day of the year among poinsettias; in the distance, the sun rises between two towers."},
      toque:{es:"Un ciclo se cierra con el año, y está bien que así sea. Deja atrás lo que ya cumplió su función: detrás de esas torres ya está saliendo el sol.", en:"A cycle closes with the year, and that's as it should be. Leave behind what has served its purpose: behind those towers the sun is already rising."},
      toqueR:{es:"Te aferras a algo que ya terminó por miedo a lo nuevo. Soltarlo no es perderlo: es dejar sitio para lo que viene.", en:"You cling to something that has already ended for fear of the new. Letting go isn't losing it: it's making room for what's coming."}
    },
    "14": {
      t:{es:"La Templanza del Ponche", en:"Temperance of the Punch"},
      escena:{es:"Un ángel trasvasa ponche de una copa a otra con un pie en la arena y otro en el mar, bajo una luz suave de atardecer.", en:"An angel pours punch from one cup to another with one foot on the sand and the other in the sea, under soft sunset light."},
      toque:{es:"La medida justa es tu mejor regalo estas fiestas: ni de más ni de menos. Mezclar con calma lo viejo y lo nuevo te da armonía.", en:"The right measure is your best gift this season: neither too much nor too little. Calmly blending old and new brings you harmony."},
      toqueR:{es:"Entre cenas, prisas y compromisos, has perdido el equilibrio. Recupera tu ritmo: descanso, agua y un poco de calma.", en:"Between dinners, rushing and commitments, you've lost your balance. Find your rhythm again: rest, water and a bit of calm."}
    },
    "15": {
      t:{es:"El Krampus de Neón", en:"The Neon Krampus"},
      escena:{es:"Un Krampus de neón preside un club nocturno; ante él, dos figuras llevan cadenas tan flojas que podrían quitárselas solas.", en:"A neon Krampus presides over a nightclub; before him, two figures wear chains so loose they could remove them on their own."},
      toque:{es:"Mira con cariño qué te tiene atado: un exceso, un hábito, una persona. Las cadenas están flojas: reconocerlas es el primer paso para soltarlas.", en:"Look kindly at what has you tied down: an excess, a habit, a person. The chains are loose: recognizing them is the first step to slipping free."},
      toqueR:{es:"Ya te estás soltando de algo que te pesaba. Sigue así: el año nuevo te recibe más libre.", en:"You're already breaking free from something that weighed on you. Keep going: the new year welcomes you freer."}
    },
    "16": {
      t:{es:"La Torre de Nochevieja", en:"The New Year's Eve Tower"},
      escena:{es:"Un rascacielos recibe un rayo en Nochevieja entre fuegos artificiales, y su corona sale volando sobre la ciudad.", en:"A skyscraper is struck by lightning on New Year's Eve amid fireworks, and its crown flies off over the city."},
      toque:{es:"Algo que parecía firme se sacude, y deja entrar la verdad. Lo que cae ahora te libera de algo que ya no te sostenía.", en:"Something that seemed solid shakes, letting the truth in. What falls now frees you from something that no longer held you up."},
      toqueR:{es:"Sientes que algo tiene que cambiar y lo vas frenando. Mejor un cambio tranquilo y elegido ahora que uno brusco más adelante.", en:"You feel something has to change and you keep holding it back. Better a calm, chosen change now than a sudden one later."}
    },
    "17": {
      t:{es:"La Estrella de Navidad", en:"The Christmas Star"},
      escena:{es:"Una mujer en la orilla vierte agua en el mar y en la arena bajo una gran estrella de Navidad y otras siete estrellas.", en:"A woman on the shore pours water into the sea and onto the sand beneath a great Christmas star and seven other stars."},
      toque:{es:"Después de un año intenso, vuelve la esperanza. Pide tu deseo con calma: esta estrella te recuerda que mereces lo bueno que viene.", en:"After an intense year, hope returns. Make your wish calmly: this star reminds you that you deserve the good that's coming."},
      toqueR:{es:"Has dejado de creer un poco en ti. No apagues tu estrella: basta una pequeña chispa de fe para volver a encenderla.", en:"You've stopped believing in yourself a little. Don't put out your star: one small spark of faith is enough to light it again."}
    },
    "18": {
      t:{es:"La Luna del Pantano", en:"The Swamp Moon"},
      escena:{es:"Un perro y un lobo aúllan a la luna sobre el pantano, un cangrejo sale del agua y dos torres de socorrista con luces marcan el camino.", en:"A dog and a wolf howl at the moon over the swamp, a crab crawls out of the water and two lit lifeguard towers mark the path."},
      toque:{es:"No todo es lo que parece en estas noches largas. Fíate de tu intuición y de tus sueños: entre las dos torres hay un camino.", en:"Not everything is what it seems on these long nights. Trust your intuition and your dreams: between the two towers there is a path."},
      toqueR:{es:"La niebla empieza a levantarse y lo que te confundía se aclara. Ese miedo era más grande en tu cabeza que en la realidad.", en:"The fog is starting to lift and what confused you becomes clear. That fear was bigger in your head than in reality."}
    },
    "19": {
      t:{es:"El Sol de la Mañana de Navidad", en:"The Christmas Morning Sun"},
      escena:{es:"Un niño feliz cabalga un caballo blanco por la playa la mañana de Navidad, entre girasoles y bajo un sol radiante.", en:"A happy child rides a white horse along the beach on Christmas morning, among sunflowers and under a radiant sun."},
      toque:{es:"Alegría pura, de la de abrir regalos. Lo que haces con el corazón brilla y se ve: disfruta y deja que te vean feliz.", en:"Pure joy, the gift-opening kind. What you do with your heart shines and shows: enjoy it and let them see you happy."},
      toqueR:{es:"El sol está ahí, aunque hoy una nube te lo tape. Busca a tu niño interior: un pequeño placer te devuelve la alegría.", en:"The sun is there, even if a cloud hides it today. Look for your inner child: a small pleasure brings your joy back."}
    },
    "20": {
      t:{es:"El Juicio de Año Nuevo", en:"New Year's Judgement"},
      escena:{es:"Un ángel toca la trompeta sobre la ciudad en Año Nuevo y la gente sale a recibirlo con los brazos abiertos.", en:"An angel sounds a trumpet over the city on New Year's Day, and people come out to greet it with open arms."},
      toque:{es:"El año nuevo te llama a renacer. Haz balance, perdónate y despierta a la versión de ti que llevas tiempo sabiendo que eres.", en:"The new year calls you to be reborn. Take stock, forgive yourself and wake up to the version of you you've long known you are."},
      toqueR:{es:"Te estás juzgando con demasiada dureza por lo que no salió. Escucha la llamada con cariño: aún estás a tiempo de empezar de nuevo.", en:"You are judging yourself too harshly for what didn't work out. Hear the call kindly: you still have time to begin again."}
    },
    "21": {
      t:{es:"El Mundo de la Corona de Adviento", en:"The World of the Advent Wreath"},
      escena:{es:"Una bailarina danza dentro de una gran corona de Adviento con sus velas encendidas, y en las cuatro esquinas la miran un ángel, un águila, un toro y un león.", en:"A dancer moves inside a great Advent wreath with its candles lit, watched from the four corners by an angel, an eagle, a bull and a lion."},
      toque:{es:"Cierras el año con un ciclo completo. Celebra lo que has logrado: has llegado, y el mundo se abre para tu siguiente baile.", en:"You close the year with a full cycle. Celebrate what you've achieved: you've arrived, and the world opens up for your next dance."},
      toqueR:{es:"Te falta un último paso para cerrar algo que empezaste. No lo dejes a medias: termínalo y podrás bailar tranquilo.", en:"You're one last step away from closing something you started. Don't leave it halfway: finish it and you'll dance at ease."}
    }
  },
  tirada: {
    titulo: {es:"Tirada de Navidad", en:"Christmas Reading"},
    intro: {
      es:"Bajo las luces de Vice City, la Vidente baraja su mazo de fiesta. Saca tres cartas: una para lo que el año se lleva, otra para el regalo que te espera bajo el árbol y la última para la estrella que te guía hacia el año nuevo.",
      en:"Under the lights of Vice City, the Seer shuffles her holiday deck. Draw three cards: one for what the year takes away, one for the gift waiting under the tree and the last for the star that guides you into the new year."
    },
    posiciones: {
      es:["Lo que el año se lleva","El regalo bajo el árbol","La estrella que te guía"],
      en:["What the year takes away","The gift under the tree","The star that guides you"]
    },
    cierre: {
      es:[
        "Las cartas encienden luces en el camino; quien lo recorre eres tú. Felices fiestas, y que el año nuevo te encuentre con ganas.",
        "Lo que se va deja sitio a lo que llega. Abre tu regalo sin prisa y sigue a tu estrella con el corazón tranquilo.",
        "Que la magia de estas noches te acompañe más allá de las fiestas. Lo mejor del año nuevo empieza por cómo lo recibes.",
        "Brinda por lo vivido y por todo lo que aún te queda por estrenar. Feliz Navidad desde la cabina de la Vidente."
      ],
      en:[
        "The cards light up the path; you are the one who walks it. Happy holidays, and may the new year find you eager.",
        "What leaves makes room for what arrives. Open your gift slowly and follow your star with a peaceful heart.",
        "May the magic of these nights stay with you beyond the holidays. The best of the new year begins with how you welcome it.",
        "Raise a glass to all you have lived and all you have yet to begin. Merry Christmas from the Seer's booth."
      ]
    }
  }
};
