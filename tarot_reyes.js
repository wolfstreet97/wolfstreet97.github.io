// Especial Reyes Magos (Sala de la Vidente · 26-12-2026, pedido por Wolf, en la línea de la baraja de Navidad).
// Solo del 26-12-2026 al 8-1-2027, los dos incluidos: el 9 de enero la sala vuelve sola a la normalidad.
// «Noche de Reyes» solo sale los días de su lista (5 y 6 de enero). Para verlo todo antes: ?tarot=reyes
// La fiesta es la ambientación: el significado de cada carta es el clásico. Lectura de entretenimiento, sin promesas.
window.TAROT_REYES = {
  desde: "2026-12-26", hasta: "2027-01-08",
  aviso: {
    es:"<b>Especial Reyes Magos</b> · Tiradas que solo se abren hasta el 8 de enero. Después, los Reyes se las llevan de vuelta a Oriente.",
    en:"<b>Three Kings special</b> · These readings are only open until January 8th. Then the Kings take them back to the East."
  },
  tiradas: {
    noche_reyes: {
      ico:"🌠", dias:["2027-01-05","2027-01-06"],
      titulo:{es:"Noche de Reyes", en:"Three Kings' Night"},
      intro:{
        es:"Esta es la noche en que nadie duerme del todo. Deja tus zapatos junto a la ventana y saca tres cartas: lo que entregas antes de cerrar los ojos, lo que se mueve mientras la ciudad calla y lo que encuentras al despertar.",
        en:"This is the night no one quite sleeps. Leave your shoes by the window and draw three cards: what you hand over before closing your eyes, what moves while the city is silent, and what you find when you wake."
      },
      posiciones:{
        es:["Lo que dejas junto a la ventana","Lo que llega mientras duermes","Lo que encuentras al despertar"],
        en:["What you leave by the window","What arrives while you sleep","What you find when you wake"]
      },
      cierre:{
        es:["Duerme tranquilo: lo que es para ti no necesita que lo vigiles. Las cartas alumbran la ventana; quien la abre eres tú.",
            "Si oyes pasos, no te levantes. Hay regalos que solo entran cuando dejas de buscarlos.",
            "Mañana, antes de mirar lo que hay en los zapatos, mira con quién lo vas a abrir."],
        en:["Sleep easy: what is meant for you does not need watching. The cards light the window; you are the one who opens it.",
            "If you hear footsteps, stay in bed. Some gifts only come in once you stop looking for them.",
            "Tomorrow, before you look inside your shoes, look at who you will be opening them with."]
      }
    },
    tres_reyes: {
      ico:"👑",
      titulo:{es:"Los tres Reyes", en:"The Three Kings"},
      intro:{
        es:"Tres Reyes, tres cofres y una sola estrella. El primero trae oro: lo que vales. El segundo, incienso: lo que tu alma pide en silencio. El tercero, mirra: lo que toca cuidar. Saca una carta por cada cofre.",
        en:"Three Kings, three chests and a single star. The first brings gold: your worth. The second, frankincense: what your soul asks for in silence. The third, myrrh: what needs your care. Draw a card for each chest."
      },
      posiciones:{
        es:["Oro · lo que vales","Incienso · lo que pide tu alma","Mirra · lo que toca cuidar"],
        en:["Gold · your worth","Frankincense · what your soul asks","Myrrh · what needs your care"]
      },
      cierre:{
        es:["El oro ya era tuyo, el incienso ya subía y la mirra solo esperaba tus manos. Los cofres están abiertos; lo que hagas con ellos es cosa tuya.",
            "Los Reyes no traen lo que falta: señalan lo que ya tienes y no estabas mirando.",
            "Guarda los tres regalos juntos. El que hoy te parece más pequeño suele ser el que más compañía hace."],
        en:["The gold was already yours, the incense was already rising, and the myrrh was only waiting for your hands. The chests are open; what you do with them is up to you.",
            "The Kings do not bring what is missing: they point to what you already have and were not looking at.",
            "Keep the three gifts together. The one that seems smallest today is often the one that keeps you company the longest."]
      }
    },
    carta_reyes: {
      ico:"✉️",
      titulo:{es:"Mi carta a los Reyes", en:"My letter to the Kings"},
      intro:{
        es:"Hay una carta que escribes y otra que se escribe sola por debajo. Piensa en lo que has pedido este año y saca tres cartas: lo que pusiste en el papel, lo que no te atreviste a poner y la respuesta que viene en el sobre.",
        en:"There is the letter you write, and another that writes itself underneath. Think of what you have asked for this year and draw three cards: what you put on paper, what you did not dare to write, and the reply inside the envelope."
      },
      posiciones:{
        es:["Lo que has pedido","Lo que no te atreviste a escribir","La respuesta del sobre"],
        en:["What you asked for","What you did not dare to write","The reply in the envelope"]
      },
      cierre:{
        es:["Relee tu carta dentro de un año. Verás que una de las tres frases ya la estabas cumpliendo tú.",
            "Lo que no te atreviste a escribir también ha llegado a su destino. Ahora te toca a ti ponerle nombre.",
            "Un deseo dicho en voz alta deja de ser un secreto y empieza a ser un camino."],
        en:["Read your letter again a year from now. You will see that one of its three lines was already being fulfilled by you.",
            "What you did not dare to write has reached its destination too. Now it is your turn to give it a name.",
            "A wish spoken aloud stops being a secret and starts being a path."]
      }
    },
    roscon: {
      ico:"🍩",
      titulo:{es:"El roscón de la suerte", en:"The lucky Kings' cake"},
      intro:{
        es:"En el roscón hay tres cosas escondidas y nadie sabe en qué trozo están. Corta sin mirar y saca tres cartas: la figurita, que es tu sorpresa; el haba, que es lo que te toca asumir; y la corona, que dice dónde vas a reinar.",
        en:"Three things are hidden in the Kings' cake, and no one knows in which slice. Cut without looking and draw three cards: the figurine, your surprise; the bean, what is yours to own up to; and the crown, which tells where you will reign."
      },
      posiciones:{
        es:["La figurita · tu sorpresa","El haba · lo que te toca asumir","La corona · dónde vas a reinar"],
        en:["The figurine · your surprise","The bean · what is yours to own","The crown · where you will reign"]
      },
      cierre:{
        es:["Quien encuentra el haba también se sienta a la mesa. Ponte la corona aunque sea de cartón: hoy te queda bien.",
            "La suerte no estaba en el trozo, sino en haberte sentado a compartirlo.",
            "Guarda la figurita en un bolsillo. El día que la encuentres por casualidad, acuérdate de esta lectura."],
        en:["Whoever finds the bean still has a seat at the table. Wear the crown even if it is cardboard: it suits you today.",
            "The luck was not in the slice, but in sitting down to share it.",
            "Keep the figurine in a pocket. The day you come across it by chance, remember this reading."]
      }
    }
  },
  cartas: {
    "0": {s:"🎉", t:{es:"El Loco de la Cabalgata", en:"The Fool of the Parade"},
      toque:{es:"Se ha metido en la cabalgata sin preguntar adónde va, solo porque le llamó la música. Hay un comienzo así de limpio esperándote: da el primer paso antes de que el miedo te pida el mapa.", en:"He slipped into the parade without asking where it was going, simply because the music called him. A beginning that clean is waiting for you: take the first step before fear asks for the map."},
      toqueR:{es:"Corres detrás de cada caramelo que cae y te estás perdiendo el desfile. Antes de lanzarte a lo siguiente, mira qué estás dejando atrás.", en:"You chase every sweet that falls and you are missing the parade. Before leaping at the next thing, look at what you are leaving behind."}},
    "1": {s:"🪄", t:{es:"El Mago de Oriente", en:"The Magician from the East"},
      toque:{es:"Los magos no esperaron a que la estrella bajara: prepararon el viaje y salieron. Ya tienes lo necesario para empezar; falta que lo digas en voz alta y te pongas en camino.", en:"The magi did not wait for the star to come down: they packed and set out. You already have what you need to begin; now say it aloud and start walking."},
      toqueR:{es:"El envoltorio brilla más que lo que guarda. Mira dos veces esa promesa tan bien presentada, también si eres tú quien la hace.", en:"The wrapping shines brighter than what it holds. Look twice at that beautifully presented promise, even if you are the one making it."}},
    "2": {s:"✉️", t:{es:"La Guardiana de las Cartas", en:"The Keeper of the Letters"},
      toque:{es:"Ella ha leído la carta que no llegaste a enviar. Lo que callas por pudor es justo lo que más deseas: escúchalo en silencio, sin explicárselo a nadie todavía.", en:"She has read the letter you never sent. What you keep quiet out of shyness is exactly what you want most: listen to it in silence, without explaining it to anyone yet."},
      toqueR:{es:"Has pedido opinión a todos menos a ti. La respuesta lleva semanas cerrada en un sobre, y la letra es la tuya.", en:"You have asked everyone's opinion but your own. The answer has been sealed in an envelope for weeks, and the handwriting is yours."}},
    "3": {s:"🍩", t:{es:"La Emperatriz del Roscón", en:"The Empress of the Kings' Cake"},
      toque:{es:"La masa sube despacio, tapada y al calor. Eso que cuidas sin que nadie lo vea está creciendo: no abras el horno antes de tiempo.", en:"The dough rises slowly, covered and kept warm. What you tend without anyone seeing is growing: do not open the oven too soon."},
      toqueR:{es:"Repartes el roscón entero y te quedas con el plato vacío. Guarda tu trozo: quien te quiere también quiere verte disfrutarlo.", en:"You hand out the whole cake and keep an empty plate. Save your slice: those who love you want to see you enjoy it too."}},
    "4": {s:"👑", t:{es:"El Emperador de la Corona de Oro", en:"The Emperor of the Golden Crown"},
      toque:{es:"La corona pesa menos cuando sabes para qué la llevas. Pon una norma clara donde ahora hay ruido y verás cómo todo se coloca alrededor.", en:"A crown weighs less when you know why you wear it. Set one clear rule where there is noise now and watch everything settle around it."},
      toqueR:{es:"Hasta una corona de cartón aprieta si no te la quitas nunca. Ceder en lo pequeño no te quita el trono.", en:"Even a cardboard crown pinches if you never take it off. Yielding on small things will not cost you the throne."}},
    "5": {s:"📜", t:{es:"El Rey más Anciano", en:"The Eldest King"},
      toque:{es:"El rey de la barba blanca ha hecho este camino muchas veces. Alguien con más años que tú, o una costumbre de tu casa, guarda la respuesta que andas buscando fuera.", en:"The white-bearded king has made this journey many times. Someone older than you, or a custom from your own home, holds the answer you keep seeking elsewhere."},
      toqueR:{es:"No todo lo que se ha hecho siempre tiene que seguir haciéndose. Quédate con el cariño de la tradición y suelta la obligación.", en:"Not everything that has always been done must go on being done. Keep the warmth of the tradition and let go of the duty."}},
    "6": {s:"👞", t:{es:"Los Enamorados de la Ventana", en:"The Lovers at the Window"},
      toque:{es:"Dos pares de zapatos junto a la misma ventana. Hay una elección que no se hace con la cabeza: déjalos donde de verdad quieras despertar.", en:"Two pairs of shoes by the same window. Some choices are not made with the head: leave them where you truly want to wake up."},
      toqueR:{es:"Dices que te da igual, y no es verdad. Lo que callas por no molestar también se nota: di lo que prefieres.", en:"You say you do not mind, and it is not true. What you hold back so as not to bother anyone still shows: say what you would rather have."}},
    "7": {s:"🎊", t:{es:"El Carro de la Cabalgata", en:"The Chariot of the Parade"},
      toque:{es:"La carroza avanza aunque la calle esté llena. Tienes rumbo y empuje: sujeta tus dos fuerzas, la que corre y la que duda, y cruza la ciudad.", en:"The float moves on even when the street is packed. You have direction and drive: hold your two forces, the one that runs and the one that doubts, and cross the city."},
      toqueR:{es:"De tanto saludar a los lados, la carroza se ha salido del recorrido. Frena, recuerda adónde ibas y vuelve a arrancar.", en:"With so much waving to both sides, the float has left its route. Stop, remember where you were headed and set off again."}},
    "8": {s:"🐪", t:{es:"La Fuerza del Camello", en:"Strength of the Camel"},
      toque:{es:"Ha cruzado el desierto sin levantar la voz. Tu paciencia ha llevado más peso del que los demás imaginan, y es ella, no el grito, la que te hace llegar.", en:"It crossed the desert without raising its voice. Your patience has carried more weight than others imagine, and it is patience, not shouting, that gets you there."},
      toqueR:{es:"Hasta el camello se arrodilla para que le quiten la carga. Pedir ayuda no es rendirse: es poder seguir mañana.", en:"Even the camel kneels to have its load removed. Asking for help is not giving up: it is being able to go on tomorrow."}},
    "9": {s:"🔭", t:{es:"El Vigía de la Estrella", en:"The Watcher of the Star"},
      toque:{es:"Alguien tuvo que mirar el cielo a solas para ver la estrella antes que nadie. Ese rato de silencio que te guardas es justo donde aparece tu señal.", en:"Someone had to watch the sky alone to see the star before anyone else. That quiet time you keep for yourself is exactly where your sign appears."},
      toqueR:{es:"Llevas demasiadas noches mirando desde lejos la fiesta de los demás. Baja del tejado: hay una silla guardada para ti.", en:"You have spent too many nights watching other people's party from afar. Come down from the roof: a chair is being kept for you."}},
    "10": {s:"🎡", t:{es:"El Roscón de la Fortuna", en:"The Cake of Fortune"},
      toque:{es:"El roscón da la vuelta a la mesa y nadie sabe en qué trozo está la sorpresa. Se mueve algo que parecía quieto: quédate cerca cuando ocurra.", en:"The cake goes round the table and no one knows which slice holds the surprise. Something that seemed still is moving: stay close when it happens."},
      toqueR:{es:"Esta vez te ha tocado el haba. Tómatelo con humor y sigue: la mesa da muchas vueltas y esta no es la última.", en:"This time you got the bean. Take it with good humour and carry on: the table goes round many times and this is not the last."}},
    "11": {s:"⚖️", t:{es:"La Justicia del Carbón", en:"The Justice of the Coal"},
      toque:{es:"Ni todo fue carbón ni todo fueron regalos. Pon en la balanza lo que hiciste de verdad este año y saldrá una cuenta más amable contigo de lo que temías.", en:"It was not all coal, nor all gifts. Weigh what you truly did this year and the balance will be kinder to you than you feared."},
      toqueR:{es:"Unos se llevaron los caramelos y otros, la bronca. Si te callaste algo entonces, aún lo puedes arreglar con una frase honesta.", en:"Some got the sweets and others got the scolding. If you kept something quiet back then, one honest sentence can still put it right."}},
    "12": {s:"🪜", t:{es:"El Paje del Balcón", en:"The Page on the Balcony"},
      toque:{es:"Cuelga de la escala, a medio camino, y desde ahí ve lo que nadie ve desde la calle. Esta espera no está vacía: te enseña a mirarlo todo del revés.", en:"He hangs from the ladder, halfway up, and from there sees what no one sees from the street. This wait is not empty: it is teaching you to look at everything upside down."},
      toqueR:{es:"La escala sigue puesta y tú, sin subir ni bajar. Ya has esperado bastante: elige un lado del balcón.", en:"The ladder is still up, and you neither climb nor come down. You have waited long enough: choose a side of the balcony."}},
    "13": {s:"🕯️", t:{es:"La Última Noche de las Luces", en:"The Last Night of the Lights"},
      toque:{es:"Se apagan las luces de la calle y la ciudad vuelve a verse tal como es. Algo termina sin hacer ruido, y en el hueco que deja cabe por fin lo siguiente.", en:"The street lights go out and the city is seen as it is again. Something ends without a sound, and in the space it leaves, what comes next finally fits."},
      toqueR:{es:"Sigues con el árbol puesto en algo que acabó hace tiempo. Guarda los adornos con cariño: dejarlo ir no borra lo que quisiste.", en:"You still keep the tree up for something that ended long ago. Put the ornaments away with love: letting go does not erase what you cared for."}},
    "14": {s:"☕", t:{es:"La Templanza del Chocolate", en:"Temperance of the Hot Chocolate"},
      toque:{es:"Ni hirviendo ni frío: el punto se encuentra removiendo despacio. Estás cerca de la medida justa entre lo que das y lo que necesitas.", en:"Neither boiling nor cold: you find the right point by stirring slowly. You are close to the true measure between what you give and what you need."},
      toqueR:{es:"Visitas, planes, promesas: demasiado, y todo a la vez. Aparta la taza un momento, que lo que hoy sobra es la prisa.", en:"Visits, plans, promises: too much, and all at once. Set the cup aside for a moment; what there is too much of today is hurry."}},
    "15": {s:"🍬", t:{es:"El Diablo del Carbón Dulce", en:"The Devil of the Sugar Coal"},
      toque:{es:"Parece un castigo y sabe a azúcar: por eso cuesta tanto soltarlo. Mira de frente eso que repites sabiendo cómo acaba; la cadena está más floja de lo que crees.", en:"It looks like a punishment and tastes of sugar: that is why it is so hard to let go. Face the thing you repeat knowing how it ends; the chain is looser than you think."},
      toqueR:{es:"Has dejado el último trozo en el plato, y no te ha costado tanto. Cada vez que eliges tú, la cadena cae un poco más.", en:"You left the last piece on the plate, and it was not so hard. Each time you do the choosing, the chain drops a little further."}},
    "16": {s:"🎁", t:{es:"La Torre de Regalos", en:"The Tower of Gifts"},
      toque:{es:"La pila más alta se viene abajo y, entre las cajas vacías, aparece lo único que pesaba de verdad. Deja caer el envoltorio: la verdad no se rompe.", en:"The tallest pile comes down and, among the empty boxes, the only thing with real weight appears. Let the wrapping fall: the truth does not break."},
      toqueR:{es:"Llevas días sujetando con la mano una torre que se inclina. Quita tú la primera caja y no tendrás que recogerlas todas.", en:"For days you have been propping up a leaning tower with your hand. Remove the first box yourself and you will not have to pick them all up."}},
    "17": {s:"🌟", t:{es:"La Estrella de Oriente", en:"The Star of the East"},
      toque:{es:"No acorta el camino, pero te dice hacia dónde andar. Vuelve la esperanza después de una mala racha: levanta la vista, que sigue encendida.", en:"It does not shorten the road, but it tells you which way to walk. Hope returns after a rough patch: look up, it is still lit."},
      toqueR:{es:"La estrella no se ha apagado: la tapan las luces de la ciudad. Aléjate un poco del ruido y volverás a verla.", en:"The star has not gone out: the city lights are hiding it. Step away from the noise and you will see it again."}},
    "18": {s:"🌙", t:{es:"La Luna de la Noche en Vela", en:"The Moon of the Sleepless Night"},
      toque:{es:"A esta hora cada crujido parece una pisada. No todo lo que imaginas es cierto, pero ese sueño que se repite quiere contarte algo: escúchalo antes de que amanezca.", en:"At this hour every creak sounds like a footstep. Not everything you imagine is true, but that recurring dream wants to tell you something: listen before dawn."},
      toqueR:{es:"Era un abrigo en el perchero, no un fantasma. Se va la niebla y el miedo se queda en su tamaño real.", en:"It was a coat on the rack, not a ghost. The fog lifts and the fear shrinks to its real size."}},
    "19": {s:"☀️", t:{es:"El Sol del Seis de Enero", en:"The Sun of January Sixth"},
      toque:{es:"Esa mañana se corre descalzo por el pasillo. Vuelve una alegría sencilla, de las que no se fingen: deja que te pillen en pijama y feliz.", en:"That morning you run barefoot down the hall. A simple joy returns, the kind that cannot be faked: let them catch you happy and in pyjamas."},
      toqueR:{es:"El regalo está abierto y tú sigues pensando en el que falta. Quédate un minuto más con lo que sí ha llegado.", en:"The gift is open and you are still thinking about the missing one. Stay one more minute with what did arrive."}},
    "20": {s:"📯", t:{es:"El Juicio del Heraldo", en:"The Herald's Judgement"},
      toque:{es:"El heraldo pronuncia un nombre en mitad de la plaza, y es el tuyo. Aquello que dejaste a medias te llama otra vez, y ahora sí sabes qué responder.", en:"The herald calls out a name in the middle of the square, and it is yours. What you left half done is calling again, and now you know how to answer."},
      toqueR:{es:"Oyes la trompeta y haces como que no va contigo. Perdónate por haber tardado: la plaza sigue abierta.", en:"You hear the trumpet and pretend it is not for you. Forgive yourself for taking so long: the square is still open."}},
    "21": {s:"🌍", t:{es:"El Mundo de los Tres Caminos", en:"The World of the Three Roads"},
      toque:{es:"Salieron de tres lugares distintos y llegaron al mismo sitio. Una etapa se completa y cada rodeo que diste tenía su sentido: celébralo antes de volver a partir.", en:"They set out from three different places and arrived at the same one. A stage is complete and every detour made sense: celebrate it before you leave again."},
      toqueR:{es:"Estás a una calle de la meta y te has sentado a descansar. Termina el último tramo: el regalo es cerrar el viaje.", en:"You are one street from the finish and have sat down to rest. Walk the last stretch: the gift is completing the journey."}}
  }
};
