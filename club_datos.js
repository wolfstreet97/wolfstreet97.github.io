/* ===== CLUB «VANILLA WOLF» de WolfStreet97 (25-11-2026) =====
   5 bailarinas (4 conjuntos) y 3 chicos (3 modelitos), todos inventados y adultos. Estilo «captura de GTA VI».
   Fotos: img/club/<id>_<n>.jpg (n = 1..4).
   (3-12, Wolf) Cada conjunto tiene SU baile, con esa misma ropa, de 20 s o más y sin bucle: img/club/<id>_<n>_baile.mp4
   (3 clips de Flow encadenados con guiones/baile_club_largo.py). Si aún no está, se dice que lo está ensayando.
   Sin desnudos. La sección pide +18 al entrar. */
window.CLUB = {
  nombre: "Vanilla Wolf",
  bailarinas: [
    {id: "candy", n: "Candy", d: "Colombiana de melena negra rizada. Reina de la barra y de las noches de Vice City.",
     conjuntos: ["Lencería de encaje rojo con liguero", "Body de vinilo negro con tirantes cruzados", "Conjunto de lentejuelas doradas", "Bikini de pedrería con flecos de cristal"]},
    {id: "roxy", n: "Roxy", d: "Rusa, rubia platino de ojos azules. Elegancia de neón y mirada que hipnotiza.",
     conjuntos: ["Lencería blanca de encaje con medias", "Corsé de satén rosa y tanga a juego", "Body de vinilo negro con guantes y medias", "Conjunto de cuero con tachuelas"]},
    {id: "jade", n: "Jade", d: "Japonesa de melena lisa con flequillo. Baila como si la ciudad fuera suya.",
     conjuntos: ["Kimono de seda rojo sobre lencería negra", "Conjunto de vinilo rojo brillante", "Lencería de encaje morado", "Bikini de lentejuelas plateadas"]},
    {id: "nala", n: "Nala", d: "Nigeriana de melena afro. Su baile llena el escenario de energía.",
     conjuntos: ["Conjunto de estampado de leopardo", "Lencería dorada con cadenas", "Body verde neón de pierna alta", "Bikini de plumas y lentejuelas tipo carnaval"]},
    {id: "scarlett", n: "Scarlett", d: "Irlandesa, pelirroja de rizos largos. La estrella del escenario principal.",
     conjuntos: ["Lencería negra de encaje con liguero y medias", "Body rojo de terciopelo", "Disfraz de policía de fantasía", "Bikini de cristales tornasolados"]}
  ],
  // (26-12, Wolf) Los chicos del club: personajes con historia, 3 modelitos cada uno y un capítulo (h) por modelito. Sin bailes.
  bailarines: [
    {id: "leo", n: "Leo", d: "Rubio, tatuado y con gasolina en las venas. El piloto más rápido de Vice City.",
     conjuntos: ["Piloto bajo la lluvia", "Camiseta blanca en el taller", "Camisa azul en el yate"],
     h: ["De noche no tiene apellido, solo faros rojos. Corre en las carreras prohibidas de Vice City y todavía nadie lo ha visto por delante… porque siempre lo ven por detrás.",
         "De día se mancha las manos. Cada motor que suena fuerte en la ciudad ha pasado por su taller, y él jura que sabe si alguien miente por cómo suena su coche.",
         "El yate lo ganó en una apuesta: una carrera, doce curvas y un rival demasiado confiado. No sabe navegar, pero eso todavía no se lo ha dicho a nadie."]},
    {id: "enzo", n: "Enzo", d: "Italiano, elegante y con una sonrisa que abre todas las puertas. El dueño del Vanilla Wolf.",
     conjuntos: ["Traje negro en la escalera", "Atardecer en la azotea", "Motero en la gasolinera"],
     h: ["Llegó a Vice City con una maleta y una camisa limpia. Diez años después, la escalera de mármol es suya. Si te sonríe desde arriba, esta noche invita la casa.",
         "Cierra los tratos en la azotea, justo cuando se pone el sol. Dice que con esa luz nadie se atreve a mentir. Él, el que menos.",
         "Una vez al mes desaparece sin avisar. Solo se lleva la moto y el depósito cargado. ¿Adónde va? Ni Thiago lo sabe, y Thiago lo sabe todo."]},
    {id: "thiago", n: "Thiago", d: "Brasileño de ojos verdes y rizos imposibles. Exboxeador y jefe de seguridad del club.",
     conjuntos: ["Exboxeador en el ring", "Jefe de seguridad", "Camisa de flores en el paseo"],
     h: ["Veintitrés combates y ninguna derrota. Colgó los guantes la noche en que le ofrecieron dinero por caer. No cayó. Y se fue por la puerta grande.",
         "Ahora la puerta es suya. No necesita levantar la voz: levanta una ceja y se acaban los problemas. Se sabe el nombre de todos los que entran.",
         "Su día libre es sagrado: camisa de flores, mar y esa risa que se oye desde la otra acera. Medio paseo marítimo lo saluda. El otro medio, también."]}
  ]
};
