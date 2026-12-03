/* ===== CLUB «VANILLA WOLF» de WolfStreet97 (25-11-2026) =====
   5 bailarinas y (3-12) 3 bailarines, todos inventados y adultos, con 4 conjuntos cada uno. Estilo «captura de GTA VI».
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
  // (3-12, Wolf) 3 bailarines, con lo mismo que ellas: 4 conjuntos y un baile de 20 s por conjunto
  bailarines: [
    {id: "dante", n: "Dante", d: "Italiano, moreno de barba cuidada y mirada de galán. El caballero más peligroso de Ocean Drive.",
     conjuntos: ["Esmoquin con pajarita y camisa abierta", "Bombero de fantasía con tirantes", "Pantalón de cuero negro y chaleco abierto", "Traje blanco de los 80, sin camisa"]},
    {id: "thiago", n: "Thiago", d: "Brasileño de rizos y sonrisa de anuncio. Lleva el ritmo del carnaval en las caderas.",
     conjuntos: ["Lino blanco y camisa de flores abierta", "Policía de fantasía con gafas de aviador", "Socorrista con bañador rojo y silbato", "Pantalón de lentejuelas doradas de carnaval"]},
    {id: "lars", n: "Lars", d: "Sueco, rubio y altísimo, de ojos azules. Un vikingo bajo las luces de neón.",
     conjuntos: ["Marinero de fantasía con gorra blanca", "Vaquero con sombrero y chaparreras", "Pantalón de vinilo negro con tirantes de cuero", "Mono de mecánico abierto hasta la cintura"]}
  ]
};
