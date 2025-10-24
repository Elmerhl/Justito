import { Dish } from '../types';

export const dishes: Dish[] = [
  {
    id: 'sopa de arroz',
    name: {
      es: 'Sopa de Arroz',
      en: 'Rice Soup',
      pt: 'Sopa de Arroz',
      qu: 'Arroz Sopa'
    },
    description: {
      es: 'Caldo casero con arroz suave, verduras y especias. Una preparación sencilla y reconfortante, perfecta para abrir el apetito.',
      en: 'Homemade broth with soft rice, vegetables and spices. A simple and comforting preparation, perfect to whet your appetite.',
      pt: 'Caldo caseiro com arroz macio, legumes e especiarias. Uma preparação simples e reconfortante, perfeita para abrir o apetite.',
      qu: 'Mikuy wasi arroz, verduras, especias. Sumaq mikuy, llapa runapaq.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/Sopa-de-Arroz.jpg',
    ingredients: [
      { name: {es: 'Gallina', en: 'Hen', pt: 'Galinha', qu: 'Wallpa'}, amount: 1.5 , unit: 'kg' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 10, unit: 'unidades' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 150, unit: 'g' },
      { name: {es: 'Zanahoria', en: 'Carrot', pt: 'Cenoura', qu: 'Aqha'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'unidades' },
      { name: {es: 'Arveja', en: 'Pea', pt: 'Ervilha', qu: 'Arwija'}, amount: 150, unit: 'g' },
      { name: {es: 'Orégano', en: 'Oregano', pt: 'Orégano', qu: 'Ulluku'}, amount: 10, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 20, unit: 'g' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 1, unit: 'diente' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 4, unit: 'lt' },
    ],
    steps: [
      {es:'Llena la olla con agua y ponla a calentar hasta que hierva.', en:'Fill the pot with water and heat it until it boils.', pt:'Encha a panela com água e aqueça até ferver.', qu:'Yakuwan mikhuna qiru fillayku, qhichuykuy hichaykama.'},
      {es:'Mientras tanto, corta la gallina en presas y lávalas bien.', en:'Meanwhile, cut the hen into pieces and wash them well.', pt:'Enquanto isso, corte a galinha em pedaços e lave bem.', qu:'Wallpata rakiykuy, sumaq llump\'aykuy.'},
      {es:'Pela y corta la zanahoria, la cebolla y el ajo en trozos medianos.', en:'Peel and cut the carrot, onion and garlic into medium pieces.', pt:'Descasque e corte a cenoura, a cebola e o alho em pedaços médios.', qu:'Aqha, sankalla, ayuqta rakiykuy.'},
      {es:'Cuando el agua esté hirviendo, agrega las presas de gallina y las verduras (zanahoria, cebolla y ajo) a la olla.', en:'When the water is boiling, add the hen pieces and the vegetables (carrot, onion, garlic) to the pot.', pt:'Quando a água estiver fervendo, adicione os pedaços de galinha e os legumes (cenoura, cebola, alho) à panela.', qu:'Yaku hichaykama, wallpa, aqha, sankalla, ayuqta churay.'},
      {es:'Cocina a fuego medio-bajo durante aproximadamente 3 horas para que la gallina quede bien tierna.', en:'Cook over medium-low heat for about 3 hours so the hen becomes very tender.', pt:'Cozinhe em fogo médio-baixo por cerca de 3 horas até que a galinha fique bem macia.', qu:'Kimsa urasqa qhichuykuy, wallpa sumaq llump\'aykama.'},
      {es:'Pela las papas y lava las arvejas.', en:'Peel the potatoes and wash the peas.', pt:'Descasque as batatas e lave as ervilhas.', qu:'Papata rakiykuy, arwijata llump\'aykuy.'},
      {es:'Pasadas las 3 horas, agrega las papas y las arvejas a la olla. Añade también el orégano y la sal.', en:'After 3 hours, add the potatoes and peas to the pot. Also add oregano and salt.', pt:'Após 3 horas, adicione as batatas e as ervilhas à panela. Acrescente também o orégano e o sal.', qu:'Kimsa urasqa, papata, arwijata, ulluku, kachita churay.'},
      {es:'Cuando las papas estén casi cocidas (aproximadamente 20 minutos después), agrega el arroz bien lavado. Esto permite que el arroz se cocine junto con las papas sin desbaratarse demasiado.', en:'When the potatoes are almost cooked (about 20 minutes later), add the well-washed rice. This allows the rice to cook together with the potatoes without falling apart too much.', pt:'Quando as batatas estiverem quase cozidas (cerca de 20 minutos depois), adicione o arroz bem lavado. Isso permite que o arroz cozinhe junto com as batatas sem desmanchar muito.', qu:'Papa sumaq wayk\'usqa kama (20 minutos qhipa), arroz sumaq llump\'asqa churaykuy. Arroz papawan wayk\'ukunampaq mana llumphullampaq.'},
      {es:'Cocina todo junto hasta que el arroz, las papas y las arvejas estén bien cocidos (aproximadamente 10 minutos más).', en:'Cook everything together until the rice, potatoes and peas are well cooked (about 10 minutes more).', pt:'Cozinhe tudo junto até que o arroz, as batatas e as ervilhas estejam bem cozidos (cerca de 10 minutos a mais).', qu:'Arroz, papa, arwijawan sumaq qhichuykama (10 minutos más o menos).'},
      {es:'¡Listo! Tenemos una rica sopa de arroz con gallina criolla.', en:'Ready! We have a delicious rice soup with country hen.', pt:'Pronto! Temos uma deliciosa sopa de arroz com galinha caipira.', qu:'Hampuy! Sumaq arroz sopa wallpawan.'}
    ],
    videoUrl: 'https://youtu.be/ANTnfzT97Js?si=GDl_wR0veOZ5TkE2',
    department: 'tarija'
  },
  {
    id: 'sopa de mani',
    name: {
      es: 'Sopa de Mani',
      en: 'Peanut Soup',
      pt: 'Sopa de Amendoim',
      qu: 'Mani Sopa'
    },
    description: {
      es: 'Suave, cremosa y llena de sabor tarijeño. Una caricia al paladar.',
      en: 'Smooth, creamy and full of Tarija flavor. A caress to the palate.',
      pt: 'Suave, cremosa e cheia de sabor de Tarija. Um carinho ao paladar.',
      qu: "Sumaq, llamp'u, Tarijamanta mikuy. Llapan runapaq."
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/Sopa-de-Mani.jpg',
    ingredients: [
      { name: {es: 'Carne', en: 'Meat', pt: 'Carne', qu: 'Aycha'}, amount: 5, unit: 'pedazos' },
      { name: {es: 'Orégano', en: 'Oregano', pt: 'Orégano', qu: 'Ulluku'}, amount: 0.2, unit: 'g' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Maní pelado', en: 'Peeled peanut', pt: 'Amendoim sem casca', qu: 'Mani'}, amount: 0.33, unit: 'kg' },
      { name: {es: 'Zanahoria', en: 'Carrot', pt: 'Cenoura', qu: 'Aqha'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 1, unit: 'diente' },
      { name: {es: 'Palillo', en: 'Turmeric', pt: 'Açafrão', qu: 'Palillu'}, amount: 0.25, unit: 'g' },
      { name: {es: 'Fideo', en: 'Noodle', pt: 'Macarrão', qu: 'Fideu'}, amount: 250, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 2.5, unit: 'lt' }
    ],
    steps: [
      {es:'Llena una olla pequeña con agua.', en:'Fill a small pot with water.', pt:'Encha uma panela pequena com água.', qu:"Huchuy mikhuna qiruman yakuta fillay."},
      {es:'Encendemos la cocina y ponemos a hervir el agua durante 8-10 minutos.', en:'Turn on the stove and boil the water for 8-10 minutes.', pt:'Ligue o fogão e ferva a água por 8-10 minutos.', qu:"Qhichuykuy yakuta 8-10 minutos."},
      {es:'Llena otra olla con agua y el maní.', en:'Fill another pot with water and the peanut.', pt:'Encha outra panela com água e o amendoim.', qu:"Huk mikhuna qiruman yakuta, manita fillay."},
      {es:'Encendemos la cocina y ponemos a hervir por 30 minutos.', en:'Turn on the stove and boil for 30 minutes.', pt:'Ligue o fogão e ferva por 30 minutos.', qu:"Qhichuykuy 30 minutos."},
      {es:'Corta la cebolla y el ajo en cuadros.', en:'Cut the onion and garlic into cubes.', pt:'Corte a cebola e o alho em cubos.', qu:"Sankalla, ayuqta rakiykuy."},
      {es:'Lava la carne y la ponemos en la olla que estaba hirviendo y dejamos que hierva por 30 minutos más.', en:'Wash the meat and put it in the boiling pot, let it boil for 30 more minutes.', pt:'Lave a carne e coloque na panela fervendo, deixe ferver por mais 30 minutos.', qu:"Aychat llump'aykuy, qhichuykuy 30 minutos."},
      {es:'Corta la zanahoria en cuadros.', en:'Cut the carrot into cubes.', pt:'Corte a cenoura em cubos.', qu:"Aqha rakiykuy."},
      {es:'Echa las verduras cortadas en la licuadora y las licuamos.', en:'Put the chopped vegetables in the blender and blend them.', pt:'Coloque os legumes picados no liquidificador e bata.', qu:"Verdurakuna licuadoraman churayku, licuayku."},
      {es:'Granulamos los fideos.', en:'Break the noodles into small pieces.', pt:'Quebre o macarrão em pedaços pequenos.', qu:"Fideuta t'aqayku."},
      {es:'Una vez que la carne hierva los 30 minutos, echamos las verduras licuadas.', en:'Once the meat boils for 30 minutes, add the blended vegetables.', pt:'Depois que a carne ferver por 30 minutos, adicione os legumes batidos.', qu:"Aycha qhichuykuy 30 minutos, verdures licuadas churayku."},
      {es:'Agarramos la olla en la que estaba hirviendo el maní y botamos el exceso de agua.', en:'Take the pot where the peanut was boiling and discard the excess water.', pt:'Pegue a panela onde o amendoim estava fervendo e descarte o excesso de água.', qu:"Mani qhiru, yaku qhipata qichuy."},
      {es:'Echamos el maní a una licuadora con un poco de agua para que no se haga tan espeso, luego lo licuamos.', en:'Put the peanut in a blender with a little water so it is not too thick, then blend.', pt:'Coloque o amendoim no liquidificador com um pouco de água para não ficar muito grosso, depois bata.', qu:"Manita licuadoraman churayku, yakuta chaskiyku, licuayku."},
      {es:'Procedemos a echar el maní licuado a la olla en la que está hirviendo la carne con las verduras.', en:'Add the blended peanut to the pot where the meat and vegetables are boiling.', pt:'Adicione o amendoim batido à panela onde a carne e os legumes estão fervendo.', qu:"Mani licuado qhiruman churayku, aycha, verdurawan qhichuykuy."},
      {es:'Luego echamos una cucharada de sal.', en:'Then add a tablespoon of salt.', pt:'Depois adicione uma colher de sopa de sal.', qu:"Chaymanta kachita churayku."},
      {es:'Echamos una cucharada y un cuarto de palillo.', en:'Add a tablespoon and a quarter of turmeric.', pt:'Adicione uma colher de sopa e um quarto de açafrão.', qu:"Palilluta chaykuy."},
      {es:'Movemos constantemente la sopa para que no rebalse.', en:'Stir the soup constantly so it does not overflow.', pt:'Mexa a sopa constantemente para não transbordar.', qu:"Sopata tinkuy tinkuy."},
      {es:'Echamos las papas cortadas y también el fideo.', en:'Add the chopped potatoes and also the noodles.', pt:'Adicione as batatas picadas e também o macarrão.', qu:"Papata rakiykuy, fideuta churayku."},
      {es:'Esperamos media hora a que se cocine.', en:'Wait half an hour for it to cook.', pt:'Espere meia hora para cozinhar.', qu:"Chaymanta 30 minutos suyayku."},
      {es:'Luego procedemos a echar el orégano y también el caldo concentrado.', en:'Then add the oregano and also the broth.', pt:'Depois adicione o orégano e também o caldo.', qu:"Ulluku, caldo concentrado churayku."},
      {es:'Esperamos dos minutos y ya está nuestra sopa.', en:'Wait two minutes and our soup is ready.', pt:'Espere dois minutos e nossa sopa está pronta.', qu:"Iskay minutos suyayku, sopañaña."}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=KYwjkZ0OIak',
    department: 'tarija'
  },
  {
    id: 'ranga',
    name: {
      es: 'Ranga Ranga',
      en: 'Ranga Ranga',
      pt: 'Ranga Ranga',
      qu: 'Ranga Ranga'
    },
    description: {
      es: 'Para los amantes del picante: sabor intenso y tradición en cada bocado.',
      en: 'For spicy lovers: intense flavor and tradition in every bite.',
      pt: 'Para os amantes de picante: sabor intenso e tradição em cada mordida.',
      qu: 'Picante munaykunapaq: sumaq mikuy, tradición sapa mikhuykuna.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/Ranga-Ranga.jpg',
    ingredients: [
      { name: {es: 'Libro de res', en: 'Beef tripe', pt: 'Bucho de boi', qu: 'Waka libro'}, amount: 500, unit: 'g' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 10, unit: 'unidades' },
      { name: {es: 'Ají amarillo molido', en: 'Ground yellow chili', pt: 'Pimenta amarela moída', qu: 'Ají q\'illu muru'}, amount: 120, unit: 'g' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Comino molido', en: 'Ground cumin', pt: 'Cominho moído', qu: 'Comino muru'}, amount: 50, unit: 'g' },
      { name: {es: 'Caldo concentrado', en: 'Concentrated broth', pt: 'Caldo concentrado', qu: 'Caldo concentrado'}, amount: 50, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 65, unit: 'g' },
      { name: {es: 'Palillo molido', en: 'Ground turmeric', pt: 'Açafrão moído', qu: 'Palillu muru'}, amount: 5, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'lt' }
    ],
    steps: [
      {es:'Primero lavamos el libro, luego lo cortamos en pequeños pedacitos a tu gusto.', en:'First, we wash the tripe, then cut it into small pieces as you like.', pt:'Primeiro lavamos o livro, depois cortamos em pequenos pedaços a gosto.', qu:"Qallariyku librota llump'ayku, chaymanta t'aqayku, munasqaykita."},
      {es:'Comenzamos a pelar la cebolla, luego en un recipiente la cortamos en cuadritos.', en:'We start peeling the onion, then cut it into small cubes in a bowl.', pt:'Começamos a descascar a cebola, depois cortamos em cubos pequenos em uma tigela.', qu:"Sankallata rakiykuy, chaymanta qiru ukupi t'aqayku."},
      {es:'Las papas, una vez que las tengamos peladas, las cortamos en cuadros no muy grandes.', en:'Once the potatoes are peeled, cut them into not very large cubes.', pt:'Depois de descascar as batatas, corte-as em cubos não muito grandes.', qu:"Papata rakiykuy, chaymanta t'aqayku, mana jatun t'aqakuna."},
      {es:'En una olla con aceite, ya que esté caliente, incorporamos las cebollas hasta que estén doradas y cocidas, echamos la sal.', en:'In a pot with hot oil, add the onions until golden and cooked, add salt.', pt:'Em uma panela com óleo quente, adicione as cebolas até dourar e cozinhar, adicione sal.', qu:"Mikhuna qiruta ninaman churayku, sankallata doradokama wayk'uyku, kachita churayku."},
      {es:'Agrega el ají y mézclalo bien, agrega el agua.', en:'Add the chili and mix well, add water.', pt:'Adicione o ají e misture bem, adicione água.', qu:'Ajita churayku, sumaq tinkuy, yakuta churayku.'},
      {es:'Comenzamos a añadir los condimentos y dejamos que se cocinen por unos 20 minutos.', en:'Start adding the seasonings and let them cook for about 20 minutes.', pt:'Comece a adicionar os temperos e deixe cozinhar por cerca de 20 minutos.', qu:"Condimentokuna churayku, iskay chunka minutos wayk'uyku."},
      {es:'Luego incorporamos las papas y el libro y dejamos por un rato que se cocinen.', en:'Then add the potatoes and tripe and let them cook for a while.', pt:'Depois adicione as batatas e o livro e deixe cozinhar por um tempo.', qu:"Papata, librota churayku, ratukama wayk'uyku."},
      {es:'Servimos acompañado de arroz y ensalada de tomate con cebolla.', en:'Serve accompanied by rice and tomato-onion salad.', pt:'Sirva acompanhado de arroz e salada de tomate com cebola.', qu:'Arrozwan, tomate sankalla ensaladawan apayku.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=2AihG60t3Vg',
    department: 'tarija'
  },
  {
    id: 'saice',
    name: {
      es: 'Saice',
      en: 'Saice',
      pt: 'Saice',
      qu: 'Saice'
    },
    description: {
      es: 'El alma de Tarija en un solo plato: carne guisada con ají y papitas, ¡simplemente irresistible!',
      en: 'The soul of Tarija in a single dish: stewed meat with chili and potatoes, simply irresistible!',
      pt: 'A alma de Tarija em um único prato: carne guisada com pimenta e batatas, simplesmente irresistível!',
      qu: 'Tarijamanta sunqu: aycha, ají, papa, sumaq mikuy.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/Saice.jpg',
    ingredients: [
      { name: {es: 'Arveja', en: 'Pea', pt: 'Ervilha', qu: 'Arwija'}, amount: 500, unit: 'g' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 10, unit: 'unidades' },
      { name: {es: 'Zanahoria', en: 'Carrot', pt: 'Cenoura', qu: 'Aqha'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Tomate', en: 'Tomato', pt: 'Tomate', qu: 'Tomate'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Caldo concentrado', en: 'Concentrated broth', pt: 'Caldo concentrado', qu: 'Caldo concentrado'}, amount: 60, unit: 'g' },
      { name: {es: 'Carne molida', en: 'Ground meat', pt: 'Carne moída', qu: 'Aycha molido'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 1, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 7, unit: 'g' }
    ],
    steps: [
      {es:'Pela la arveja en un plato.', en:'Peel the pea on a plate.', pt:'Descasque a ervilha em um prato.', qu:"Arwijata platupi rakiykuy."},
      {es:'Terminado de pelar la arveja, comenzamos a pelar la papa.', en:'After peeling the pea, start peeling the potato.', pt:'Depois de descascar a ervilha, comece a descascar a batata.', qu:"Arwijata rakisqaykuchu, papata rakiykuy."},
      {es:'Terminando de pelar las 10 papas, las cortamos en cuadritos del mismo tamaño.', en:'After peeling the 10 potatoes, cut them into cubes of the same size.', pt:'Depois de descascar as 10 batatas, corte-as em cubos do mesmo tamanho.', qu:"Chunka papata rakisqaykuchu, t'aqayku, kikillan t'aqakuna."},
      {es:'Pelamos la zanahoria, luego la cortamos en cuadritos pequeños.', en:'Peel the carrot, then cut it into small cubes.', pt:'Descasque a cenoura, depois corte em cubos pequenos.', qu:"Aqha rakiykuy, chaymanta t'aqayku, huchuy t'aqakuna."},
      {es:'Agarramos las 2 cebollas y comenzamos a pelarlas para luego ir cortando en cuadros pequeños.', en:'Take the 2 onions and start peeling them, then cut into small cubes.', pt:'Pegue as 2 cebolas e comece a descascar, depois corte em cubos pequenos.', qu:"Iskay sankallata rakiykuy, chaymanta huchuy t'aqakuna."},
      {es:'Luego pelamos el tomate para licuarlo.', en:'Then peel the tomato to blend it.', pt:'Depois descasque o tomate para bater.', qu:"Tomateta rakiykuy, licuaykuypaq."},
      {es:'Ponemos una olla al fuego y le vertimos 2 cucharadas de aceite.', en:'Put a pot on the fire and pour in 2 tablespoons of oil.', pt:'Coloque uma panela no fogo e despeje 2 colheres de óleo.', qu:"Mikhuna qiruta ninaman churayku, iskay cuchara acieteta churayku."},
      {es:'Echamos la cebolla cortada, la zanahoria cortada y la arveja pelada.', en:'Add the chopped onion, chopped carrot and peeled pea.', pt:'Adicione a cebola picada, a cenoura picada e a ervilha descascada.', qu:"Sankalla t'aqakuna, aqha t'aqakuna, arwija rakisqaykuna churayku."},
      {es:'Comenzamos a freírlo por unos 6 minutos.', en:'Start frying for about 6 minutes.', pt:'Comece a fritar por cerca de 6 minutos.', qu:"Suyayku suqta minutos wayk'uyku."},
      {es:'Le echamos el medio kilo de carne molida y seguimos friendo hasta que la carne molida cambie de color.', en:'Add the half kilo of ground meat and continue frying until the meat changes color.', pt:'Adicione meio quilo de carne moída e continue fritando até que a carne mude de cor.', qu:"Chawpi kilo aycha molidota churayku, wayk'uyku, aycha colorniykuchu."},
      {es:'Luego le echamos los 2 caldos concentrados, el comino a gusto y 1 cucharada de sal.', en:'Then add the 2 broths, cumin to taste and 1 tablespoon of salt.', pt:'Depois adicione os 2 caldos, cominho a gosto e 1 colher de sal.', qu:"Iskay caldo concentradota, comino munasqaykita, huk cuchara kachita churayku."},
      {es:'Lo mezclamos.', en:'Mix it.', pt:'Misture.', qu:"Tinkuy tinkuy."},
      {es:'Luego le echamos la papa.', en:'Then add the potato.', pt:'Depois adicione a batata.', qu:"Papata churayku."},
      {es:'Posteriormente le vertimos un litro de agua.', en:'Then pour in a liter of water.', pt:'Depois despeje um litro de água.', qu:"Huk litro yakuta churayku."},
      {es:'Echamos más sal hasta que esté a gusto.', en:'Add more salt to taste.', pt:'Adicione mais sal a gosto.', qu:"Kachita munasqaykama churayku."},
      {es:'Dejamos hervir unos 25 minutos o hasta que todo esté cocido.', en:'Let it boil for about 25 minutes or until everything is cooked.', pt:'Deixe ferver por cerca de 25 minutos ou até que tudo esteja cozido.', qu:"Iskay chunka phisqa minutos qhichuykuy, llapan wayk'uykama."}
    ],
    videoUrl: 'https://youtu.be/Jlti6G4X040?si=JnHi2DWqskrxW4S5',
    department: 'tarija'
  },
  {
    id: 'picante-de-gallina-criolla',
    name: {
      es: 'Picante de Gallina Criolla',
      en: 'Picante de Gallina Criolla',
      pt: 'Picante de Gallina Criolla',
      qu: 'Picante de Gallina Criolla'
    },
    description: {
      es: 'Gallina tierna y ají rojo se combinan para encender tus sentidos.',
      en: 'Tender chicken and red chili come together to awaken your senses.',
      pt: 'Galinha macia e pimenta vermelha se unem para despertar seus sentidos.',
      qu: 'Gallina sumaq, ají puka, kawsayta qhichariy.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/Picante-de-Gallina-Criolla.jpg',
    ingredients: [
      { name: {es: 'Gallina', en: 'Hen', pt: 'Galinha', qu: 'Wallpa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Ají rojo', en: 'Red chili', pt: 'Pimenta vermelha', qu: 'Ají puka'}, amount: 100, unit: 'g' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Arveja', en: 'Pea', pt: 'Ervilha', qu: 'Arwija'}, amount: 150, unit: 'g' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 200, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 10, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 2, unit: 'lt' }
    ],
    steps: [
      {es:'Lava y corta la gallina en presas.', en:'Wash and cut the hen into pieces.', pt:'Lave e corte a galinha em pedaços.', qu:"Wallpata llump'aykuy, rakiykuy."},
      {es:'En una olla con agua y sal, hierve la gallina a fuego medio-bajo durante aproximadamente 2 horas hasta que esté bien tierna.', en:'In a pot with water and salt, boil the hen over medium-low heat for about 2 hours until very tender.', pt:'Em uma panela com água e sal, ferva a galinha em fogo médio-baixo por cerca de 2 horas até ficar bem macia.', qu:"Yakuwan, kachiwan, wallpata qhichuykuy iskay urasqa, sumaq llamp'aykama."},
      {es:'Pela las papas, córtalas en trozos y cocínalas en agua con sal hasta que estén suaves. Reserva.', en:'Peel the potatoes, cut them into pieces and cook in salted water until soft. Set aside.', pt:'Descasque as batatas, corte em pedaços e cozinhe em água com sal até ficarem macias. Reserve.', qu:"Papata rakiykuy, yakuwan kachiwan wayk'uykuy llamp'u kama. Waqaychaykuy."},
      {es:'En otra olla, cocina el arroz blanco en agua con sal hasta que esté bien cocido. Reserva.', en:'In another pot, cook the white rice in salted water until well cooked. Set aside.', pt:'Em outra panela, cozinhe o arroz branco em água com sal até ficar bem cozido. Reserve.', qu:"Huk qiru ukupi, arroz yakuwan kachiwan wayk'uykuy sumaq wayk'usqa kama. Waqaychaykuy."},
      {es:'Prepara el ahogado: En una sartén grande, sofríe la cebolla picada y el ají rojo molido hasta que la cebolla esté transparente y el ají haya soltado su color y sabor.', en:'Prepare the sauce: In a large pan, sauté the chopped onion and ground red chili until the onion is translucent and the chili has released its color and flavor.', pt:'Prepare o molho: Em uma frigideira grande, refogue a cebola picada e a pimenta vermelha moída até que a cebola fique translúcida e a pimenta libere sua cor e sabor.', qu:"Ahogado ruway: Sartén ukupi sankalla, ají puka murusqa wayk'uykuy, sankalla transparente kama, ají colorninta, saborninta soltakama."},
      {es:'Agrega las presas de gallina cocida al ahogado junto con las arvejas lavadas. Cocina todo junto por unos 15 minutos hasta que las arvejas estén tiernas y la gallina se haya impregnado del sabor del ají.', en:'Add the cooked hen pieces to the sauce along with the washed peas. Cook everything together for about 15 minutes until the peas are tender and the hen has absorbed the chili flavor.', pt:'Adicione os pedaços de galinha cozida ao molho junto com as ervilhas lavadas. Cozinhe tudo junto por cerca de 15 minutos até que as ervilhas estejam macias e a galinha tenha absorvido o sabor da pimenta.', qu:"Wallpa wayk'usqata ahogadoman churaykuy, arwija llump'asqawan. Tukuy 15 minutos wayk'uykuy, arwija llamp'u kama, wallpa ají saborninta hapikama."},
      {es:'Sirve el picante de gallina bien caliente acompañado de las papas cocidas y arroz blanco. Opcionalmente puedes agregar llajwa al gusto.', en:'Serve the picante de gallina hot accompanied by the cooked potatoes and white rice. Optionally you can add llajwa to taste.', pt:'Sirva o picante de gallina bem quente acompanhado das batatas cozidas e arroz branco. Opcionalmente você pode adicionar llajwa a gosto.', qu:"Picante de wallpata q'uñi apayku, papawan arroz yurajwan. Llajwata churayku munasqankimanhina."}
    ],
    videoUrl: 'https://youtu.be/a6vUWGoZet8?si=l8XpVspnDwOlfwzo',
    department: 'tarija'
  },
  {
    id: 'humintas',
    name: {
      es: 'Humintas',
      en: 'Humintas',
      pt: 'Humintas',
      qu: 'Humintas'
    },
    description: {
      es: 'Humitas tarijeñas tradicionales, dulces y suaves, rellenas de queso y cocidas al vapor en hojas de choclo.',
      en: 'Traditional Tarijeno humitas, sweet and soft, filled with cheese and cooked in corn husks.',
      pt: 'Humitas tarijeñas tradicionais, doces e suaves, recheadas de queijo e cozidas ao vapor em folhas de choclo.',
      qu: 'Sumaq mikuy Tarijamanta, misk\'i, llamp\'u, queso wan, choclo rapinpi wayk\'usqa.'
    },
    categoryId: 'Reposteria',
    defaultPortions: 5,
    image: '/images/Humintas.png',
    ingredients: [
      { name: {es: 'Choclos', en: 'Corn cobs', pt: 'Espigas de milho', qu: 'Choclo'}, amount: 500, unit: 'g' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 40, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 2, unit: 'g' },
      { name: {es: 'Canela', en: 'Cinnamon', pt: 'Canela', qu: 'Canela'}, amount: 1, unit: 'g' },
      { name: {es: 'Anís', en: 'Anise', pt: 'Anis', qu: 'Anís'}, amount: 2, unit: 'g' },
      { name: {es: 'Queso', en: 'Cheese', pt: 'Queijo', qu: 'Queso'}, amount: 150, unit: 'g' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 20, unit: 'ml' }
    ],
    steps: [
      {es:'Desgranar el maíz: Quita los granos de las mazorcas con un cuchillo. Reserva las hojas más grandes para envolver las humitas.', en:'Shell the corn: Remove the kernels from the cobs with a knife. Reserve the largest leaves to wrap the humitas.', pt:'Descasque o milho: Remova os grãos das espigas com uma faca. Reserve as folhas maiores para envolver as humitas.', qu:"Sara muruta qichuykuy: Kuchillowan sara muruta qichuykuy. Hatun rapiykuna reservaykuy, humitas envolverpaq."},
      {es:'Moler el maíz: Muele los granos hasta obtener una pasta espesa. Puedes usar un molino, procesador o licuadora (agregando un poco de agua si es necesario).', en:'Grind the corn: Grind the kernels until you get a thick paste. You can use a mill, processor or blender (adding a little water if necessary).', pt:'Moa o milho: Moa os grãos até obter uma pasta grossa. Você pode usar um moinho, processador ou liquidificador (adicionando um pouco de água se necessário).', qu:"Sara muruta muruykuy: Sara muruta muruykuy, llamp'u masa hina. Molino, procesador utaq licuadora usaykuy (yakuta chaskiykuy si necesitakun."},
      {es:'Preparar la mezcla: En un bol grande, mezcla la masa de maíz con el azúcar, sal, canela y aceite. Revuelve hasta que la mezcla esté homogénea.', en:'Prepare the mixture: In a large bowl, mix the corn dough with sugar, salt, cinnamon and oil. Stir until the mixture is homogeneous.', pt:'Prepare a mistura: Em uma tigela grande, misture a massa de milho com açúcar, sal, canela e óleo. Mexa até que a mistura esteja homogênea.', qu:"Mezcla preparaykuy: Hatun qiru ukupi sara masa, asukar, kachi, canela, aciete tinkuykuy. Tinkuykuy, mezcla homogénea kama."},
      {es:'Añadir el queso: Incorpora el queso desmenuzado. Si deseas que se derrita dentro de la humita, mézclalo bien; si quieres encontrar trocitos, agrégalo al momento de armar.', en:'Add the cheese: Incorporate the crumbled cheese. If you want it to melt inside the humita, mix it well; if you want to find pieces, add it when assembling.', pt:'Adicione o queijo: Incorpore o queijo despedaçado. Se quiser que derreta dentro da humita, misture bem; se quiser encontrar pedaços, adicione na hora de montar.', qu:"Quesota churaykuy: Queso desmenuzado churaykuy. Si quieres que se derrita, sumaq tinkuykuy; si quieres trocitos, armar hora churaykuy."},
      {es:'Armar las humintas: Toma dos hojas de maíz, pon en el centro 2 o 3 cucharadas de la mezcla y dobla formando un paquetito. Puedes usar tiras de hoja para atarlas.', en:'Assemble the humintas: Take two corn leaves, put 2 or 3 tablespoons of the mixture in the center and fold forming a small package. You can use leaf strips to tie them.', pt:'Monte as humintas: Pegue duas folhas de milho, coloque no centro 2 ou 3 colheres da mistura e dobre formando um pacotinho. Você pode usar tiras de folha para amarrar.', qu:"Humintas armar: Iskay sara rapiykuna, centro ukupi iskay utaq kimsa cuchara mezcla churaykuy, doblaykuy paquetito hina. Rapi tiras usaykuy atarpaq."},
      {es:'Cocinar al vapor: Coloca las humintas en una vaporera u olla con rejilla. Cocina durante 45 minutos a 1 hora, hasta que estén firmes.', en:'Steam cook: Place the humintas in a steamer or pot with rack. Cook for 45 minutes to 1 hour, until firm.', pt:'Cozinhe no vapor: Coloque as humintas em uma vaporera ou panela com grade. Cozinhe por 45 minutos a 1 hora, até ficarem firmes.', qu:"Vaporpi wayk'uykuy: Humintas vaporera utaq rejilla qiru ukupi churaykuy. Wayk'uykuy 45 minutos 1 hora, firmes kama."}
    ],
    videoUrl: 'https://youtu.be/EBjWaP4rIiQ?si=JBOrRjLqfdJQ2CQY',
    department: 'tarija'
  },
  {
    id: 'pan criollo',
    name: {
      es: 'Pan Criollo',
      en: 'Criollo Bread',
      pt: 'Pão Criollo',
      qu: 'Pan Criollo'
    },
    description: {
      es: 'Hecho con amor y horno de barro. ¡El sabor auténtico de la tierra chapaca!',
      en: 'Made with love and clay oven. ¡The authentic taste of the chapaca earth!',
      pt: 'Feito com amor e forno de barro. ¡O sabor autêntico da terra chapaca!',
      qu: 'Munaywan ruwasqa, allpa horno. Kay llaqtamanta sumaq t\'antata mikuy.'
    },
    categoryId: 'Reposteria',
    defaultPortions: 5,
    image: '/images/Pan-Criollo.jpg',
    ingredients: [
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigu harina'}, amount: 500, unit: 'g' },
      { name: {es: 'Agua tibia', en: 'Warm water', pt: 'Água morna', qu: 'Yaku kallpa'}, amount: 300, unit: 'ml' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 10, unit: 'g' },
      { name: {es: 'Levadura seca', en: 'Dry yeast', pt: 'Fermento seco', qu: 'Levadura seca'}, amount: 7, unit: 'g' },
      { name: {es: 'Manteca', en: 'Lard', pt: 'Banha', qu: 'Manteca'}, amount: 15, unit: 'g' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 1, unit: 'unidad' }
    ],
    steps: [
      {es:'En un recipiente grande, mezcla la harina con la sal, el azúcar, huevo, levadura y coloca el agua tibia, integra la manteca, mezcla hasta integrar.', en:'In a large bowl, mix the flour with salt, sugar, egg, yeast and add the warm water, integrate the lard, mix until combined.', pt:'Em uma tigela grande, misture a farinha com o sal, açúcar, ovo, fermento e coloque a água morna, integre a banha, misture até incorporar.', qu:"Hatun qiru ukupi trigu harina, kachi, asukar, runtu, levadura tinkuykuy, yaku kallpa churaykuy, manteca integraykuy, tinkuykuy."},
      {es:'Amasa durante 10 a 15 minutos hasta obtener una masa suave y elástica.', en:'Knead for 10 to 15 minutes until you get a soft and elastic dough.', pt:'Sove por 10 a 15 minutos até obter uma massa macia e elástica.', qu:"Chunka utaq quinsayuq minutos mast'aykuy, llamp'u, elasticu masa kama."},
      {es:'Deja reposar la masa por 10 minutos.', en:'Let the dough rest for 10 minutes.', pt:'Deixe a massa descansar por 10 minutos.', qu:"Masata 10 minutos suyaykuy."},
      {es:'Forma la masa en pelotitas y deja reposar hasta que esté blandita.', en:'Shape the dough into balls and let rest until soft.', pt:'Modele a massa em bolinhas e deixe descansar até ficar macia.', qu:"Masata phukuykuy, llamp'u kaptin suyaykuy."},
      {es:'Forma las pelotitas de la masa en redondo y deja reposar.', en:'Shape the dough balls into rounds and let rest.', pt:'Modele as bolinhas de massa em círculos e deixe descansar.', qu:"Masata phukuykuna redondo hina ruwaykuy, suyaykuy."},
      {es:'Coloca en una lata.', en:'Place on a baking tray.', pt:'Coloque em uma assadeira.', qu:"Lata ukupi churaykuy."},
      {es:'Mete al horno, deja cocer por 10 minutos.', en:'Put in the oven, bake for 10 minutes.', pt:'Leve ao forno, asse por 10 minutos.', qu:"Hornoman churaykuy, 10 minutos wayk'uykuy."},
      {es:'Saca del horno y deja enfriar.', en:'Remove from the oven and let cool.', pt:'Retire do forno e deixe esfriar.', qu:"Hornomanta apaykuy, chiriypaq suyaykuy."}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=lbzGUxYaeY4',
    department: 'tarija'
  },
  {
    id: 'chirriadas',
    name: {
      es: 'Chirriadas',
      en: 'Chirriadas',
      pt: 'Chirriadas',
      qu: 'Chirriadas'
    },
    description: {
      es: 'Tortillas delgadas hechas con maíz molido y cocidas al fuego, suaves por dentro. Un sabor simple, pero lleno de tradición chapaca.',
      en: 'Thin tortillas made with ground corn and cooked over a fire, soft on the inside. A simple taste, but full of chapaca tradition.',
      pt: 'Tortilhas finas feitas com milho moído e cozidas ao fogo, macias por dentro. Um sabor simples, mas cheio de tradição chapaca.',
      qu: 'Q\'illu t\'antakuna sara muruwan ruwasqa, ninawan wayk\'usqa, llamp\'u ukupi. Sumaq mikuy, llaqtamanta tradiciòn.'
    },
    categoryId: 'Reposteria',
    defaultPortions: 6,
    image: '/images/Chirriadas.png',
    ingredients: [
      { name: {es: 'Manteca', en: 'Lard', pt: 'Banha', qu: 'Manteca'}, amount: 270, unit: 'g' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 250, unit: 'g' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Leche'}, amount: 1, unit: 'litro' },
      { name: {es: 'Harina de maíz', en: 'Corn flour', pt: 'Farinha de milho', qu: 'Sara harina'}, amount: 250, unit: 'g' },
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigu harina'}, amount: 250, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 0.5, unit: 'cucharada' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 4, unit: 'unidades' }
    ],
    steps: [
      {es:'Verter la leche en un recipiente grande.', en:'Pour the milk into a large container.', pt:'Despeje o leite em um recipiente grande.', qu:"Lecheta hatun qiru ukupi churaykuy."},
      {es:'Agregar el azúcar.', en:'Add the sugar.', pt:'Adicione o açúcar.', qu:"Asukarta churaykuy."},
      {es:'Romper el huevo e incorporarlo a la mezcla.', en:'Break the egg and incorporate it into the mixture.', pt:'Quebre o ovo e incorpore à mistura.', qu:"Runtuta t'aqaykuy, mezcla ukupi churaykuy."},
      {es:'Agregar la sal.', en:'Add the salt.', pt:'Adicione o sal.', qu:"Kachita churaykuy."},
      {es:'Batir bien hasta que todos los ingredientes se mezclen por completo.', en:'Beat well until all ingredients are completely mixed.', pt:'Bata bem até que todos os ingredientes se misturem completamente.', qu:"Sumaq tinkuykuy, llapan ingredientes tinkuykama."},
      {es:'Una vez lista la mezcla, incorporar poco a poco la harina de trigo y la harina de maíz.', en:'Once the mixture is ready, gradually incorporate the wheat flour and corn flour.', pt:'Uma vez pronta a mistura, incorpore pouco a pouco a farinha de trigo e a farinha de milho.', qu:"Mezcla listaykuchu, trigu harina, sara harina churaykuy."},
      {es:'Añadir la manteca previamente derretida.', en:'Add the previously melted lard.', pt:'Adicione a banha previamente derretida.', qu:"Manteca derretida churaykuy."},
      {es:'Batir nuevamente hasta obtener una mezcla homogénea y sin grumos.', en:'Beat again until you get a homogeneous mixture without lumps.', pt:'Bata novamente até obter uma mistura homogênea e sem grumos.', qu:"Yapay tinkuykuy, homogénea mezcla, mana grumos."},
      {es:'Preparar el fuego y calentar la plancha.', en:'Prepare the fire and heat the griddle.', pt:'Prepare o fogo e aqueça a chapa.', qu:"Ninata preparaykuy, plancha qhichuykuy."},
      {es:'Untar ligeramente la superficie de la plancha con un poco de manteca.', en:'Lightly grease the surface of the griddle with a little lard.', pt:'Unte levemente a superfície da chapa com um pouco de banha.', qu:"Plancha superficie mantecawan untaykuy."},
      {es:'Verter un cucharón de la mezcla sobre la plancha caliente, formando un círculo.', en:'Pour a ladle of the mixture onto the hot griddle, forming a circle.', pt:'Despeje uma concha da mistura sobre a chapa quente, formando um círculo.', qu:"Cucharón mezcla plancha qhichu ukupi churaykuy, círculo hina."},
      {es:'Voltear la tortilla hasta obtener la cocción adecuada.', en:'Flip the tortilla until you get the proper cooking.', pt:'Vire a tortilha até obter o cozimento adequado.', qu:"Tortillata voltaykuy, sumaq wayk'uykama."}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=rtO8aw3HJPk',
    department: 'tarija'
  },
  {
    id: 'arroz con leche',
    name: {
      es: 'Arroz con Leche',
      en: 'Rice Pudding',
      pt: 'Arroz com Leite',
      qu: 'Arroz con Leche'
    },
    description: {
      es: 'El final perfecto: cremoso, dulce y lleno de recuerdos del hogar.',
      en: 'The perfect end: creamy, sweet and full of family memories.',
      pt: 'O final perfeito: cremoso, doce e cheio de lembranças da infância.',
      qu: 'Tukuykunapaq sumaq: llamp\'u, misk\'i, wasimanta yuyaykuna.'
    },
    categoryId: 'postres',
    defaultPortions: 6,
    image: '/images/Arroz con Leche.jpg',
    ingredients: [
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'litro' },
      { name: {es: 'Canela', en: 'Cinnamon', pt: 'Canela', qu: 'Canela'}, amount: 2.6, unit: 'g' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 50, unit: 'g' },
      { name: {es: 'Clavo de olor', en: 'Clove', pt: 'Cravo-da-índia', qu: 'Clavo'}, amount: 2.1, unit: 'g' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Leche'}, amount: 1, unit: 'litro' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 0.5, unit: 'taza' }
    ],
    steps: [
      {es:'Ponemos el agua a hervir junto con la canela y el clavo de olor.', en:'We put the water to boil together with the cinnamon and the clove.', pt:'Colocamos a água para ferver junto com a canela e o cravo-da-índia.', qu:"Yakuta qhichuykuy, canela, clavowan."},
      {es:'Una vez que el agua esté hervida, lavamos bien el arroz.', en:'Once the water is boiled, we wash the rice well.', pt:'Depois que a água ferver, lavamos bem o arroz.', qu:"Yaku qhichusqachu, arrozta sumaq llump'aykuy."},
      {es:'Luego agrega el arroz con el azúcar y deja cocinar a fuego medio-bajo durante 20 minutos.', en:'Then add the rice with the sugar and let it cook over medium-low heat for 20 minutes.', pt:'Depois adicione o arroz com o açúcar e deixe cozinhar em fogo médio-baixo por 20 minutos.', qu:"Arroz, asukarta churaykuy, 20 minutos wayk'uykuy."},
      {es:'Luego le agregamos la leche y la dejamos cocinar a fuego mínimo.', en:'Then we add the milk and let it cook over low heat.', pt:'Depois adicionamos o leite e deixamos cozinhar em fogo baixo.', qu:"Lecheta churaykuy, nina uchuywan wayk'uykuy."},
      {es:'¡Ya tenemos nuestro arroz con leche!', en:'We already have our rice pudding!', pt:'Já temos nosso arroz doce!', qu:"Arroz lecheqa chaymi."}
    ],
    videoUrl: 'https://youtu.be/LZr205LwWIw?si=zTJI9hNFgYZMI6tG',
    department: 'tarija'
  },
  {
    id: 'rosquete',
    name: {
      es: 'Rosquete',
      en: 'Rosquete',
      pt: 'Rosquete',
      qu: 'Rosquete'
    },
    description: {
      es: 'Tradicional rosquete tarijeño, suave, glaseado y perfecto para acompañar con café o té.',
      en: 'Traditional Tarijeno rosquete, smooth, glazed and perfect to accompany coffee or tea.',
      pt: 'Rosquete tradicional tarijeño, suave, glaseado e perfeito para acompanhar café ou chá.',
      qu: 'Tarijamanta rosquete, llamp\'u, misk\'i, café utaq téwan acompañaypaq.'
    },
    categoryId: 'Reposteria',
    defaultPortions: 40,
    image: '/images/Rosquetes.jpg',
    ingredients: [
      { name: {es: 'Anís', en: 'Anise', pt: 'Anis', qu: 'Anís'}, amount: 25, unit: 'g' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 30, unit: 'unidades' },
      { name: {es: 'Singani', en: 'Singani', pt: 'Singani', qu: 'Singani'}, amount: 500, unit: 'ml' },
      { name: {es: 'Bicarbonato de sodio', en: 'Baking soda', pt: 'Bicarbonato de sódio', qu: 'Bicarbonato de sodio'}, amount: 20, unit: 'g' },
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigu harina'}, amount: 1000, unit: 'g' },
      { name: {es: 'Chalas de choclo', en: 'Corn husks', pt: 'Palha de milho', qu: 'Choclo rapi'}, amount: 20, unit: 'unidades' },
      { name: {es: 'Harina de polvo de yema', en: 'Egg yolk powder', pt: 'Pó de gema de ovo', qu: 'Runtu polvo harina'}, amount: 7, unit: 'g' },
      { name: {es: 'Claras de huevo', en: 'Egg whites', pt: 'Claras de ovo', qu: 'Runtu yuraq'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 500, unit: 'g' },
      { name: {es: 'Jugo de limón', en: 'Lemon juice', pt: 'Suco de limão', qu: 'Limón jugo'}, amount: 0.5, unit: 'unidad' }
    ],
    steps: [
      {es:'En un bol grande, batir la mitad de las yemas, la mitad de huevos enteros y el polvo de yema hasta punto letra.', en:'In a large bowl, beat half of the yolks, half of the whole eggs and the egg yolk powder until stiff peaks.', pt:'Em um recipiente grande, bata metade das gemas, metade dos ovos inteiros e a farinha de gema até a ponto de letra.', qu:"Kunan runtu yuraq, runtu k'uychik, runtu polvo harina qhawaykama, runtu yuraqta runtukuna runtukunata."},
      {es:'Agregar el singani y el anís.', en:'Add the singani and anise.', pt:'Adicione o singani e o anis.', qu:"Singani, anís qhawaykama."},
      {es:'Añadir la harina poco a poco. Amasar hasta que la masa quede suave y firme (no pegajosa).', en:'Add the flour gradually. Knead until the dough is soft and firm (not sticky).', pt:'Adicione a farinha pouco a pouco. Amasse até que a massa fique macia e firme (não grudenta).', qu:"Trigu harina qhawaykama, masa llamp'u, k'uchuq k'uchuykama (k'uchuqman k'uchuqman)."},
      {es:'Formar rosquetes (aros medianos) y colocarlos en una bandeja engrasada.', en:'Form rosquetes (medium-sized rings) and place them on a greased tray.', pt:'Forme rosquetes (anelões médios) e coloque-os em uma forma untada.', qu:"Rosquete (k'uchuq k'uchuq) qhariy, manch'aqta k'uchuy."},
      {es:'En una olla con agua caliente pon hojas del choclo, después pon los rosquetes. Cuando los rosquetes empiecen a flotar espera un minuto y sácalos.', en:'In a pot of hot water, put corn husks, then put the rosquetes. When the rosquetes start to float, wait a minute and take them out.', pt:'Em uma panela com água quente, coloque folhas de milho, depois coloque os rosquetes. Quando os rosquetes começarem a flutuar, espere um minuto e retire-os.', qu:"Choclo rapi qhaway, rosquete qhariy. Rosqueteqa k'uchuykama, minutuqta qhaway."},
      {es:'Llevar al horno precalentado a 180°C por unos 20-25 minutos, o hasta que estén cocidos y apenas dorados.', en:'Bake in a preheated oven at 180°C for about 20-25 minutes, or until cooked and barely golden.', pt:'Leve ao forno pré-aquecido a 180°C por uns 20-25 minutos, ou até que estejam cozidos e apenas dourados.', qu:"180°C qhaway, minutos 20-25 qhichuykuy, wayk'uykama, k'uchuqman k'uchuqman."},
      {es:'Retirar y dejar enfriar completamente.', en:'Remove and let cool completely.', pt:'Retire e deixe esfriar completamente.', qu:"K'uchuy, k'uchuqman k'uchuqman."},
      {es:'Batir las claras a punto de nieve. Agregar el azúcar y el jugo de limón.', en:'Beat the whites until stiff peaks. Add the sugar and lemon juice.', pt:'Bata as claras até a ponto de neve. Adicione o açúcar e o suco de limão.', qu:"Runtu yuraqta runtu yuraqta. Asukar, limón jugo qhawaykama."},
      {es:'Bañar los rosquetes fríos con el glaseado y dejar secar al aire durante varias horas hasta que el glaseado esté firme y seco al tacto.', en:'Dip the cold rosquetes in the glaze and let them dry in the air for several hours until the glaze is firm and dry to the touch.', pt:'Mergulhe os rosquetes frios no glaze e deixe secar ao ar por várias horas até que o glaze esteja firme e seco ao toque.', qu:"Rosqueteqa k'uchuy, glaseado qhariy, aypata horas qhichuykuy, glaseado k'uchuq, k'uchuqman k'uchuqman."}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=OwWz1u0xA2I',
    department: 'tarija'
  },
  {
    id: 'empanadas-blanqueadas',
    name: {
      es: 'Empanadas Blanqueadas',
      en: 'Blanched Empanadas',
      pt: 'Empanadas Blancas',
      qu: 'Empanadas Blanqueadas'
    },
    description: {
      es: 'Empanadas rellenas de lacayote y cubiertas con glaseado blanco, típicas de Tarija.',
      en: 'Empanadas filled with lacayote and covered with white glaze, typical of Tarija.',
      pt: 'Empanadas recheadas com lacayote e cobertas com esmalte branco, típicas de Tarija.',
      qu: 'Empanadas rellenas de lacayote y cubiertas con glaseado blanco, típicas de Tarija.'
    },
    categoryId: 'Reposteria',
    defaultPortions: 40,
    image: '/images/Empanadas.jpg',
    ingredients: [
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigu harina'}, amount: 1000, unit: 'g' },
      { name: {es: 'Manteca derretida', en: 'Lard', pt: 'Banha', qu: 'Manteca'}, amount: 200, unit: 'g' },
      { name: {es: 'Yemas de huevo', en: 'Egg yolks', pt: 'Ovos', qu: 'Runtu'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 25, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 25, unit: 'g' },
      { name: {es: 'Lacayote', en: 'Lacayote', pt: 'Lacayote', qu: 'Lacayote'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Azúcar (relleno)', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 35, unit: 'g' },
      { name: {es: 'Canela en polvo', en: 'Cinnamon', pt: 'Canela', qu: 'Canela'}, amount: 15, unit: 'g' },
      { name: {es: 'Clavos de olor en polvo', en: 'Star anise', pt: 'Canela', qu: 'Canela'}, amount: 15, unit: 'g' },
      { name: {es: 'Claras de huevo', en: 'Egg whites', pt: 'Clarão', qu: 'Runtu'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Azúcar (glaseado)', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 500, unit: 'g' },
      { name: {es: 'Jugo de limón', en: 'Lemon juice', pt: 'Suco de limão', qu: 'Leche'}, amount: 0.5, unit: 'unidad' },
    ],
    steps: [
      {es:'Preparar el lacayote: partir el lacayote y cortarlo en pequeños cuadraditos. Cocinar con azúcar, canela y clavo de olor hasta que espese como mermelada.', en:'Prepare the lacayote: cut the lacayote into small squares. Cook with sugar, cinnamon and star anise until it thickens like jam.', pt:'Prepare o lacayote: corte o lacayote em pequenos quadrados. Cozinhe com açúcar, canela e estrela-da-índia até engrossar como geleia.', qu:"Lacayote: Lacayote qhariy, k'uchuq k'uchuqta qhariy. Asukar, canela, canela qhaway, mermelada qhichuykuy."},
      {es:'Mezclar la harina con el azúcar y la sal. Agregar las yemas y la manteca derretida. Amasar bien y dejar reposar 20 minutos.', en:'Mix the flour with the sugar and salt. Add the yolks and melted lard. Knead well and let rest for 20 minutes.', pt:'Misture a farinha com o açúcar e o sal. Adicione as gemas e a manteiga derretida. Amasse bem e deixe descansar por 20 minutos.', qu:"Trigu harina, asukar, kachi qhawaykama. Runtu yuraq, manteca qhawaykama qhaway. K'uchuq k'uchuy, minutos 20 qhichuy."},
      {es:'Estirar la masa, colocar una cucharada de relleno de lacayote en el centro, cerrar como media luna y sellar los bordes.', en:'Roll out the dough, place a spoonful of lacayote filling in the center, close like a half moon and seal the edges.', pt:'Estenda a massa, coloque uma colher de recheio de lacayote no centro, feche como meia lua e selar as bordas.', qu:"Masa qhariy, lacayote relleno k'uchuqta qhariy, k'uchuq qhariy, k'uchuqta qhariy."},
      {es:'Hacer pequeños pinchazos con un tenedor para evitar que revienten.', en:'Make small holes with a fork to prevent them from bursting.', pt:'Faça pequenos furos com um garfo para evitar que estourem.', qu:"K'uchuq qhariy, k'uchuqta qhariy."},
      {es:'Hornear en horno precalentado a 150°C durante 20-25 minutos. Retirar y dejar enfriar completamente antes de glasear.', en:'Bake in a preheated oven at 150°C for 20-25 minutes. Remove and let cool completely before glazing.', pt:'Asse em um forno pré-aquecido a 150°C por 20-25 minutos. Retire e deixe esfriar completamente antes de esmaltar.', qu:"150°C qhaway, minutos 20-25 qhichuykuy. K'uchuy, k'uchuqman k'uchuqman glaseado qhichuy."},
      {es:'Batir las claras a punto de nieve, agregar el azúcar y el jugo de limón. Cubrir las empanadas con el glaseado y dejar secar.', en:'Beat the whites until stiff peaks. Add the sugar and lemon juice. Cover the empanadas with the glaze and let dry.', pt:'Bata as claras até a ponto de neve. Adicione o açúcar e o suco de limão. Cubra as empanadas com o esmalte e deixe secar.', qu:"Runtu yuraqta runtu yuraqta. Asukar, limón jugo qhawaykama. Empanadas glaseado qhariy, k'uchuqman k'uchuqman."}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=_L9a0ckw7vc',
    department: 'tarija'
  },
  {
    id: 'silpancho',
    name: {
      es: 'Silpancho',
      en: 'Silpancho',
      pt: 'Silpancho',
      qu: 'Silpancho'
    },
    description: {
      es: 'Plato típico de Cochabamba con arroz, carne empanizada, ensalada fresca, huevo frito y llajwa picante. Un festín de sabores y texturas.',
      en: 'Typical dish from Cochabamba with rice, breaded meat, fresh salad, fried egg and spicy llajwa. A feast of flavors and textures.',
      pt: 'Prato típico de Cochabamba com arroz, carne empanada, salada fresca, ovo frito e llajwa picante. Uma festa de sabores e texturas.',
      qu: 'Cochabamba llaqtamanta mikuy: arroz, aycha empanizada, ensalada, runtu frito, llajwa picante. Sumaq mikuy, llapa ima.'
    },
    categoryId: 'Segundos',
    defaultPortions: 4,
    image: '/images/Silpancho.jpg',
    ingredients: [
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 380, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'lt' },
      { name: {es: 'Filetes de res', en: 'Beef fillets', pt: 'Filés de boi', qu: 'Waka filete'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Harina', en: 'Flour', pt: 'Farinha', qu: 'Harina'}, amount: 120, unit: 'g' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 510, unit: 'ml' },
      { name: {es: 'Tomates', en: 'Tomatoes', pt: 'Tomates', qu: 'Tomate'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Locotos', en: 'Chili peppers', pt: 'Pimentas', qu: 'Locoto'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Limón', en: 'Lemon', pt: 'Limão', qu: 'Limón'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 14, unit: 'g' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 2, unit: 'g' }
    ],
    steps: [
      {es:'Enjuaga el arroz con agua fría. En una olla grande, añade el agua, arroz, sal y aceite. Cocina hasta que el arroz esté tierno.', en:'Rinse the rice with cold water. In a large pot, add water, rice, salt and oil. Cook until the rice is tender.', pt:'Enxague o arroz com água fria. Em uma panela grande, adicione água, arroz, sal e óleo. Cozinhe até o arroz ficar macio.', qu:'Arrozta chiri yakwan llump\'aykuy. Hatun ollapi yaku, arroz, kachi, aciete churaykuy. Arroz llamp\'u kaptinchikama wayk\'uykuy.'},
      {es:'Sazona los filetes de res con sal y pimienta. Pasa los filetes por harina, luego por huevos batidos. Calienta aceite en una sartén y fríe los filetes hasta que estén dorados de ambos lados.', en:'Season the beef fillets with salt and pepper. Coat the fillets with flour, then with beaten eggs. Heat oil in a pan and fry the fillets until golden on both sides.', pt:'Tempere os filés de boi com sal e pimenta. Passe os filés pela farinha, depois pelos ovos batidos. Aqueça óleo em uma frigideira e frite os filés até dourarem dos dois lados.', qu:'Waka filetekuna kachiwan, pimientawan sazonaykuy. Harinawan, chaymanta runtu batidowan empanizaykuy. Aciete sarténpi qhichuykuy, filetekuna q\'illu kaptinchikama wayk\'uykuy.'},
      {es:'Mezcla los tomates, cebolla y locoto en un bol. Añade jugo de limón (opcional) y sal. Revuelve bien.', en:'Mix tomatoes, onion and chili in a bowl. Add lemon juice (optional) and salt. Stir well.', pt:'Misture tomates, cebola e pimenta em uma tigela. Adicione suco de limão (opcional) e sal. Mexa bem.', qu:'Tomate, sankalla, locotota tinkuykuy. Limón jugo (munasqachu), kachi churaykuy. Allin tinkuykuy.'},
      {es:'Tritura el tomate y locoto en un mortero hasta obtener una salsa. Añade sal al gusto.', en:'Crush the tomato and chili in a mortar until you get a sauce. Add salt to taste.', pt:'Triture o tomate e a pimenta em um pilão até obter um molho. Adicione sal a gosto.', qu:'Tomate, locotota mortero ukupi t\'aqaykuy, salsa hina. Kachi churaykuy.'},
      {es:'Calienta aceite en una sartén. Fríe los huevos uno por uno, añadiendo sal.', en:'Heat oil in a pan. Fry the eggs one by one, adding salt.', pt:'Aqueça óleo em uma frigideira. Frite os ovos um por um, adicionando sal.', qu:'Aciete sarténpi qhichuykuy. Runtukuna huk huk wayk\'uykuy, kachi churaykuy.'},
      {es:'Coloca una porción de arroz en cada plato. Coloca un filete de carne encima del arroz. Añade una capa de ensalada sobre la carne. Coloca un huevo frito encima de la ensalada. Sirve con llajwa al lado.', en:'Place a portion of rice on each plate. Place a meat fillet on top of the rice. Add a layer of salad on top of the meat. Place a fried egg on top of the salad. Serve with llajwa on the side.', pt:'Coloque uma porção de arroz em cada prato. Coloque um filé de carne sobre o arroz. Adicione uma camada de salada sobre a carne. Coloque um ovo frito sobre a salada. Sirva com llajwa ao lado.', qu:'Arroz porción cada platopi churaykuy. Aycha filete arroz qhichupi churaykuy. Ensalada aycha qhichupi churaykuy. Runtu frito ensalada qhichupi churaykuy. Llajwawan apaykuy.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=RyyWzN1aet8&t=1s',
    videoCredit: 'Julia Kani',
    department: 'cochabamba'
  },
  {
    id: 'trancapecho',
    name: {
      es: 'Trancapecho',
      en: 'Trancapecho',
      pt: 'Trancapecho',
      qu: 'Trancapecho'
    },
    description: {
      es: 'Plato típico de Cochabamba: un sándwich gigante con carne empanizada, huevo frito, arroz, papas fritas, verduras frescas y llajua picante. ¡Un festín de sabores!',
      en: 'Typical dish from Cochabamba: a giant sandwich with breaded meat, fried egg, rice, French fries, fresh vegetables and spicy llajua. A feast of flavors!',
      pt: 'Prato típico de Cochabamba: um sanduíche gigante com carne empanada, ovo frito, arroz, batatas fritas, legumes frescos e llajua picante. Uma festa de sabores!',
      qu: 'Cochabamba llaqtamanta mikuy: hatun sándwich, aycha empanizada, runtu frito, arroz, papa frita, verduras, llajwa picante. Sumaq mikuy!'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Trancapecho.jpg',
    ingredients: [
      { name: {es: 'Carne molida', en: 'Ground meat', pt: 'Carne moída', qu: 'Aycha muru'}, amount: 750, unit: 'g' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Papas medianas', en: 'Medium potatoes', pt: 'Batatas médias', qu: 'Papa chawpi'}, amount: 12, unit: 'unidades' },
      { name: {es: 'Pan molido', en: 'Breadcrumbs', pt: 'Pão ralado', qu: 'T\'anta muru'}, amount: 150, unit: 'g' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 300, unit: 'g' },
      { name: {es: 'Cebollas picadas', en: 'Chopped onions', pt: 'Cebolas picadas', qu: 'Sankalla t\'aqasqa'}, amount: 1.5, unit: 'unidades' },
      { name: {es: 'Tomates', en: 'Tomatoes', pt: 'Tomates', qu: 'Tomate'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Locotos', en: 'Chili peppers', pt: 'Pimentas', qu: 'Locoto'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Panes redondos', en: 'Round breads', pt: 'Pães redondos', qu: 'T\'anta muyu'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'lt' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 11, unit: 'g' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 2, unit: 'g' },
      { name: {es: 'Tomates para llajua', en: 'Tomatoes for llajua', pt: 'Tomates para llajua', qu: 'Tomate llajwa'}, amount: 4.5, unit: 'unidades' },
      { name: {es: 'Locotos sin pepa', en: 'Chili peppers without seeds', pt: 'Pimentas sem sementes', qu: 'Locoto sin pepa'}, amount: 7.5, unit: 'unidades' },
      { name: {es: 'Quirquiña', en: 'Quirquiña', pt: 'Quirquiña', qu: 'Quirquiña'}, amount: 4.5, unit: 'ramitas' },
      { name: {es: 'Agua para llajua', en: 'Water for llajua', pt: 'Água para llajua', qu: 'Yaku llajwa'}, amount: 100, unit: 'ml' }
    ],
    steps: [
      {es:'Condimenta la carne molida con sal y pimienta. Forma bolitas medianas y luego aplánalas ligeramente, empana con pan molido.', en:'Season the ground meat with salt and pepper. Form medium balls and then flatten them slightly, coat with breadcrumbs.', pt:'Tempere a carne moída com sal e pimenta. Forme bolinhas médias e depois achate-as levemente, empanize com pão ralado.', qu:'Aycha muruta kachiwan, pimientawan sazonaykuy. Chawpi t\'aqakuna ruwaykuy, chaymanta llump\'aykuy, t\'anta muruwan empanizaykuy.'},
      {es:'Lava y cuece las papas con cáscara en una olla con agua hasta que estén tiernas. Luego, pélalas y córtalas en rodajas de aproximadamente 1 cm de grosor. Fríe las rodajas en una sartén con aceite caliente y sal hasta que estén doradas.', en:'Wash and cook the potatoes with skin in a pot with water until tender. Then, peel them and cut them into slices about 1 cm thick. Fry the slices in a pan with hot oil and salt until golden.', pt:'Lave e cozinhe as batatas com casca em uma panela com água até ficarem macias. Depois, descasque-as e corte-as em rodelas de cerca de 1 cm de espessura. Frite as rodelas em uma frigideira com óleo quente e sal até dourarem.', qu:'Papakuna llump\'aykuy, yakupi wayk\'uykuy llamp\'u kaptinchikama. Chaymanta llump\'aykuy, 1 cm grosor hina t\'aqaykuy. Sarténpi aciete qhichuwan, kachiwan wayk\'uykuy q\'illu kaptinchikama.'},
      {es:'Lava el arroz y tuéstalo en una sartén sin aceite hasta que esté ligeramente dorado. Traslada el arroz a una olla y añade el agua caliente. Sazona con sal y cocina a fuego medio. A medida que el agua se consuma, si es necesario, añade agua fría poco a poco, hasta que el arroz esté cocido.', en:'Wash the rice and toast it in a pan without oil until slightly golden. Transfer the rice to a pot and add hot water. Season with salt and cook over medium heat. As the water is consumed, if necessary, add cold water little by little, until the rice is cooked.', pt:'Lave o arroz e toste-o em uma frigideira sem óleo até ficar levemente dourado. Transfira o arroz para uma panela e adicione água quente. Tempere com sal e cozinhe em fogo médio. À medida que a água for consumida, se necessário, adicione água fria aos poucos, até o arroz estar cozido.', qu:'Arrozta llump\'aykuy, sarténpi aciete nisqawan q\'illu kaptinchikama tostaykuy. Ollaman churaykuy, yaku qhichu churaykuy. Kachi churaykuy, chawpi ninawan wayk\'uykuy. Yaku chinkaptin, chiri yaku churaykuy, arroz wayk\'u kaptinchikama.'},
      {es:'Fríe las bolitas de carne aplanadas en una sartén con aceite caliente hasta que estén bien doradas y cocidas en el centro. En la misma sartén, fríe los huevos.', en:'Fry the flattened meat balls in a pan with hot oil until well browned and cooked in the center. In the same pan, fry the eggs.', pt:'Frite as bolinhas de carne achatadas em uma frigideira com óleo quente até ficarem bem douradas e cozidas no centro. Na mesma frigideira, frite os ovos.', qu:'Aycha t\'aqakuna aciete qhichuwan wayk\'uykuy q\'illu, chawpi wayk\'u kaptinchikama. Chay sarténpi runtukuna wayk\'uykuy.'},
      {es:'En un batán o licuadora, combina los tomates, locotos, quirquiña y sal. Procesa hasta obtener una salsa de textura deseada.', en:'In a mortar or blender, combine tomatoes, chili peppers, quirquiña and salt. Process until you get a sauce of desired texture.', pt:'Em um pilão ou liquidificador, combine tomates, pimentas, quirquiña e sal. Processe até obter um molho de textura desejada.', qu:'Batán ukupi tomateta, locotota, quirquiñata, kachita tinkuykuy. Salsa hina ruwaykuy.'},
      {es:'Corta cada pan redondo por la mitad. Coloca una porción de carne, un huevo frito, una porción de arroz, cebolla picada, rodajas de tomate, locoto, papas fritas y, finalmente, rocía con un poco de llajua.', en:'Cut each round bread in half. Place a portion of meat, a fried egg, a portion of rice, chopped onion, tomato slices, chili, French fries and finally drizzle with a little llajua.', pt:'Corte cada pão redondo ao meio. Coloque uma porção de carne, um ovo frito, uma porção de arroz, cebola picada, rodelas de tomate, pimenta, batatas fritas e finalmente regue com um pouco de llajua.', qu:'T\'anta muyuta iskay t\'aqaykuy. Aycha porción, runtu frito, arroz porción, sankalla t\'aqasqa, tomate t\'aqa, locoto, papa frita churaykuy, chaymanta llajwa churaykuy.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=eNHkun_dF28',
    videoCredit: 'Julia Kani',
    department: 'cochabamba'
  },
  {
    id: 'chajchu',
    name: {
      es: 'Chajchu',
      en: 'Chajchu',
      pt: 'Chajchu',
      qu: 'Chajchu'
    },
    description: {
      es: 'Plato típico de Cochabamba con carne desmenuzada, chuño, papas, huevos y salsa de ají colorado. Un festín de sabores tradicionales con salsa cruda de cebolla.',
      en: 'Typical dish from Cochabamba with shredded meat, chuño, potatoes, eggs and red chili sauce. A feast of traditional flavors with raw onion sauce.',
      pt: 'Prato típico de Cochabamba com carne desfiada, chuño, batatas, ovos e molho de pimenta vermelha. Uma festa de sabores tradicionais com molho cru de cebola.',
      qu: 'Cochabamba llaqtamanta mikuy: aycha desmenuzada, ch\'uñu, papa, runtu, ají colorado salsa. Sumaq mikuy, sankalla salsa cruda.'
    },
    categoryId: 'Segundos',
    defaultPortions: 8,
    image: '/images/Chajchu.jpg',
    ingredients: [
      { name: {es: 'Pollera de lomo o peceto', en: 'Beef flank or brisket', pt: 'Fraldinha ou peito de boi', qu: 'Waka pollera'}, amount: 2.7, unit: 'kg' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 3, unit: 'lt' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Zanahoria', en: 'Carrot', pt: 'Cenoura', qu: 'Aqha'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Ajos', en: 'Garlic', pt: 'Alhos', qu: 'Ayuq'}, amount: 3, unit: 'dientes' },
      { name: {es: 'Vainas de ají colorado', en: 'Red chili pods', pt: 'Pimentas vermelhas', qu: 'Ají colorado vaina'}, amount: 7, unit: 'unidades' },
      { name: {es: 'Cebollas finamente picadas', en: 'Finely chopped onions', pt: 'Cebolas finamente picadas', qu: 'Sankalla t\'aqasqa'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Ajos machacados', en: 'Crushed garlic', pt: 'Alhos esmagados', qu: 'Ayuq machacado'}, amount: 7, unit: 'dientes' },
      { name: {es: 'Aceite vegetal', en: 'Vegetable oil', pt: 'Óleo vegetal', qu: 'Aciete vegetal'}, amount: 60, unit: 'ml' },
      { name: {es: 'Caldo reservado', en: 'Reserved broth', pt: 'Caldo reservado', qu: 'Caldo reservado'}, amount: 500, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 15, unit: 'g' },
      { name: {es: 'Pimienta molida', en: 'Ground pepper', pt: 'Pimenta moída', qu: 'Pimienta muru'}, amount: 3, unit: 'g' },
      { name: {es: 'Papas o batatas', en: 'Potatoes or sweet potatoes', pt: 'Batatas ou batatas doces', qu: 'Papa'}, amount: 16, unit: 'unidades' },
      { name: {es: 'Chuño remojado y cocido', en: 'Soaked and cooked chuño', pt: 'Chuño demolhado e cozido', qu: 'Ch\'uñu llump\'asqa'}, amount: 0.67, unit: 'kg' },
      { name: {es: 'Huevos cocidos', en: 'Boiled eggs', pt: 'Ovos cozidos', qu: 'Runtu wayk\'usqa'}, amount: 8, unit: 'unidades' },
      { name: {es: 'Queso fresco', en: 'Fresh cheese', pt: 'Queijo fresco', qu: 'Queso fresco'}, amount: 1, unit: 'porción' },
      { name: {es: 'Cebollas para salsa cruda', en: 'Onions for raw sauce', pt: 'Cebolas para molho cru', qu: 'Sankalla salsa cruda'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Tomates para salsa cruda', en: 'Tomatoes for raw sauce', pt: 'Tomates para molho cru', qu: 'Tomate salsa cruda'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Locoto o rocoto', en: 'Chili pepper or rocoto', pt: 'Pimenta ou rocoto', qu: 'Locoto'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Jugo de limón', en: 'Lemon juice', pt: 'Suco de limão', qu: 'Limón jugo'}, amount: 30, unit: 'ml' }
    ],
    steps: [
      {es:'Coloca la carne en una olla grande junto con agua, una cebolla entera, una zanahoria pelada y algunos dientes de ajo. Cocina a fuego medio hasta que la carne esté suave y se pueda desmenuzar con facilidad. Una vez lista, retira la carne y cuela el caldo. Reserva parte del caldo para preparar la salsa de ají.', en:'Place the meat in a large pot with water, a whole onion, a peeled carrot and some garlic cloves. Cook over medium heat until the meat is tender and can be easily shredded. Once ready, remove the meat and strain the broth. Reserve part of the broth to prepare the chili sauce.', pt:'Coloque a carne em uma panela grande com água, uma cebola inteira, uma cenoura descascada e alguns dentes de alho. Cozinhe em fogo médio até a carne ficar macia e poder ser desfiada facilmente. Quando estiver pronta, retire a carne e coe o caldo. Reserve parte do caldo para preparar o molho de pimenta.', qu:'Aychata hatun ollapi yakuman, sankalla hunt\'a, aqha llump\'asqa, ayuq dienteswan churaykuy. Chawpi ninawan wayk\'uykuy aycha llamp\'u kaptinchikama. Lista kaptin, aychata apaykuy, caldo coladoykuy. Caldo porción ají salsa ruwanapaq reservaykuy.'},
      {es:'Mientras la carne se cocina, hierve las papas o batatas enteras, peladas o con cáscara si se desea, hasta que estén tiernas. Cocina también el chuño previamente remojado, siguiendo el procedimiento habitual. Cuece los huevos hasta que estén duros, enfríalos en agua y pélalos. Reserva todo para el momento de servir.', en:'While the meat cooks, boil the whole potatoes or sweet potatoes, peeled or with skin if desired, until tender. Also cook the previously soaked chuño, following the usual procedure. Cook the eggs until hard, cool them in water and peel them. Reserve everything for serving time.', pt:'Enquanto a carne cozinha, ferva as batatas ou batatas doces inteiras, descascadas ou com casca se desejar, até ficarem macias. Cozinhe também o chuño previamente demolhado, seguindo o procedimento habitual. Cozinhe os ovos até ficarem duros, esfrie-os em água e descasque-os. Reserve tudo para o momento de servir.', qu:'Aycha wayk\'u kaptin, papakuna hunt\'a wayk\'uykuy llamp\'u kaptinchikama. Ch\'uñuta llump\'asqa wayk\'uykuy. Runtukuna duro kaptinchikama wayk\'uykuy, yakupi chiriykuy, llump\'aykuy. Llapan apaykuy.'},
      {es:'Quita las semillas de las vainas de ají colorado y remójalas en agua caliente por unos minutos. Luego, licúa el ají con un poco del caldo reservado hasta obtener una mezcla uniforme. En una sartén grande, sofríe cebolla picada y ajo machacado en un poco de aceite hasta que estén bien dorados. Agrega el ají licuado y cocina a fuego medio por unos 30 a 40 minutos, añadiendo caldo de carne poco a poco para mantener una textura cremosa. Condimenta con sal y pimienta al gusto.', en:'Remove the seeds from the red chili pods and soak them in hot water for a few minutes. Then, blend the chili with some of the reserved broth until you get a uniform mixture. In a large pan, sauté chopped onion and crushed garlic in a little oil until well browned. Add the blended chili and cook over medium heat for about 30 to 40 minutes, adding meat broth little by little to maintain a creamy texture. Season with salt and pepper to taste.', pt:'Remova as sementes das pimentas vermelhas e deixe-as de molho em água quente por alguns minutos. Depois, bata a pimenta com um pouco do caldo reservado até obter uma mistura uniforme. Em uma frigideira grande, refogue cebola picada e alho esmagado em um pouco de óleo até ficarem bem dourados. Adicione a pimenta batida e cozinhe em fogo médio por cerca de 30 a 40 minutos, adicionando caldo de carne aos poucos para manter uma textura cremosa. Tempere com sal e pimenta a gosto.', qu:'Ají colorado vaina pepakuna qichuykuy, qhichu yakupi chinkaykuy. Ajíta caldo reservadowan licuaykuy. Sartén hatunpi sankalla t\'aqasqa, ayuq machacado acietewan wayk\'uykuy q\'illu kaptinchikama. Ají licuado churaykuy, 30-40 minutos wayk\'uykuy, caldo churaykuy cremoso hina. Kachi, pimienta churaykuy.'},
      {es:'Pica en cubos pequeños la cebolla, el tomate y el locoto (si deseas un toque picante). Mezcla todo y aliña con jugo de limón y sal al gusto. Deja reposar para que los sabores se integren.', en:'Chop the onion, tomato and chili pepper (if you want a spicy touch) into small cubes. Mix everything and season with lemon juice and salt to taste. Let it rest so the flavors blend.', pt:'Pique a cebola, tomate e pimenta (se quiser um toque picante) em cubos pequenos. Misture tudo e tempere com suco de limão e sal a gosto. Deixe repousar para os sabores se integrarem.', qu:'Sankalla, tomate, locotota huchuy t\'aqakuna. Tinkuykuy, limón jugo, kachi churaykuy. Suyaykuy sabores tinkunanpaq.'},
      {es:'En cada plato, coloca una base de chuño cocido. Sobre esta, pon la carne desmenuzada, baña con la salsa caliente de ají colorado y añade una cucharada de la salsa cruda por encima. Acompaña alrededor con papas cocidas, un huevo duro partido y rodajas de queso fresco o quesillo.', en:'On each plate, place a base of cooked chuño. On top of this, put the shredded meat, drizzle with hot red chili sauce and add a spoonful of raw sauce on top. Serve around with cooked potatoes, a hard-boiled egg cut in half and slices of fresh cheese or quesillo.', pt:'Em cada prato, coloque uma base de chuño cozido. Sobre esta, coloque a carne desfiada, regue com molho quente de pimenta vermelha e adicione uma colher de molho cru por cima. Acompanhe ao redor com batatas cozidas, um ovo duro cortado ao meio e fatias de queijo fresco ou quesillo.', qu:'Cada platopi ch\'uñu wayk\'usqa base churaykuy. Aycha desmenuzada churaykuy, ají colorado salsa qhichu churaykuy, salsa cruda cucharada churaykuy. Papa wayk\'usqa, runtu duro, queso fresco apaykuy.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=TMB7Qzs1Y3k',
    videoCredit: 'Julia Kani',
    department: 'cochabamba'
  },
  {
    id: 'chicharron-chancho',
    name: {
      es: 'Chicharrón de Chancho',
      en: 'Pork Chicharrón',
      pt: 'Chicharrón de Porco',
      qu: 'K\'uchi Chicharrón'
    },
    description: {
      es: 'Plato típico de Cochabamba con costillitas de cerdo cocidas en chicha, hierbas aromáticas y doradas hasta quedar crujientes. Acompañado de papas huayco, mote, choclo y quesillo.',
      en: 'Typical dish from Cochabamba with pork ribs cooked in chicha, aromatic herbs and browned until crispy. Served with huayco potatoes, mote, corn and fresh cheese.',
      pt: 'Prato típico de Cochabamba com costelinhas de porco cozidas em chicha, ervas aromáticas e douradas até ficarem crocantes. Acompanhado de batatas huayco, mote, milho e queijo fresco.',
      qu: 'Cochabamba llaqtamanta mikuy: k\'uchi costilla chichapi wayk\'usqa, yuraq kachikuna, q\'illu kaptinchikama. Papa huayco, mote, choclo, quesillo apaykuy.'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Chicharron.jpg',
    ingredients: [
      { name: {es: 'Costillitas de cerdo', en: 'Pork ribs', pt: 'Costelinhas de porco', qu: 'K\'uchi costilla'}, amount: 3, unit: 'kg' },
      { name: {es: 'Ajos', en: 'Garlic', pt: 'Alhos', qu: 'Ayuq'}, amount: 15, unit: 'dientes' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 4, unit: 'g' },
      { name: {es: 'Hierbabuena', en: 'Mint', pt: 'Hortelã', qu: 'Muña'}, amount: 2, unit: 'ramas' },
      { name: {es: 'Cilantro', en: 'Cilantro', pt: 'Coentro', qu: 'Cilantro'}, amount: 3, unit: 'ramas' },
      { name: {es: 'Chicha', en: 'Chicha', pt: 'Chicha', qu: 'Chicha'}, amount: 180, unit: 'ml' },
      { name: {es: 'Tocino picado', en: 'Chopped bacon', pt: 'Bacon picado', qu: 'Tocino t\'aqasqa'}, amount: 150, unit: 'g' },
      { name: {es: 'Limones', en: 'Lemons', pt: 'Limões', qu: 'Limón'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 15, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 330, unit: 'ml' },
      { name: {es: 'Papas huayco medianas', en: 'Medium huayco potatoes', pt: 'Batatas huayco médias', qu: 'Papa huayco chawpi'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Mote con cáscara', en: 'Mote with shell', pt: 'Mote com casca', qu: 'Mote qara'}, amount: 600, unit: 'g' },
      { name: {es: 'Choclos cocidos', en: 'Cooked corn', pt: 'Milho cozido', qu: 'Choclo wayk\'usqa'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Quesillo fresco', en: 'Fresh quesillo', pt: 'Quesillo fresco', qu: 'Quesillo fresco'}, amount: 300, unit: 'g' }
    ],
    steps: [
      {es:'Machaca los dientes de ajo junto con el comino hasta formar una pasta homogénea. Si es necesario, añade unas gotas de agua o aceite para facilitar la mezcla.', en:'Crush the garlic cloves together with the cumin until you form a homogeneous paste. If necessary, add a few drops of water or oil to facilitate mixing.', pt:'Esmague os dentes de alho junto com o cominho até formar uma pasta homogênea. Se necessário, adicione algumas gotas de água ou óleo para facilitar a mistura.', qu:'Ayuq dienteskuna cominowan martajaykuy pasta hina. Munasqachu yaku gotas churaykuy.'},
      {es:'Coloca las costillas de cerdo en una olla grande. Agrega agua (puedes sustituir una parte con manteca de cerdo para un sabor más profundo).', en:'Place the pork ribs in a large pot. Add water (you can substitute part with pork lard for a deeper flavor).', pt:'Coloque as costelinhas de porco em uma panela grande. Adicione água (você pode substituir parte com banha de porco para um sabor mais profundo).', qu:'K\'uchi costillakuna hatun ollapi churaykuy. Yaku churaykuy (k\'uchi manteca churaykuy sumaq mikuypaq).'},
      {es:'Añade la pasta de ajo y comino, las ramas de hierbabuena y cilantro. Agrega sal y mezcla bien para que las costillas absorban los sabores.', en:'Add the garlic and cumin paste, the mint and cilantro sprigs. Add salt and mix well so the ribs absorb the flavors.', pt:'Adicione a pasta de alho e cominho, os ramos de hortelã e coentro. Adicione sal e misture bem para que as costelinhas absorvam os sabores.', qu:'Ayuq comino pasta, muña ramas, cilantro ramas churaykuy. Kachi churaykuy, allin tinkuykuy costillakuna sabores chasquinkunapaq.'},
      {es:'Cocina a fuego medio-bajo hasta que el líquido se reduzca a la mitad y la carne comience a ablandarse.', en:'Cook over medium-low heat until the liquid is reduced by half and the meat begins to soften.', pt:'Cozinhe em fogo médio-baixo até o líquido reduzir pela metade e a carne começar a amolecer.', qu:'Chawpi ninawan wayk\'uykuy yaku iskay t\'aqa kaptinchikama, aycha llamp\'u qallariykuy.'},
      {es:'Incorpora la chicha y deja cocer hasta que las costillas estén bien tiernas y el líquido se haya reducido nuevamente.', en:'Add the chicha and let it cook until the ribs are very tender and the liquid has reduced again.', pt:'Adicione a chicha e deixe cozinhar até as costelinhas ficarem bem macias e o líquido reduzir novamente.', qu:'Chichata churaykuy, costillakuna llamp\'u kaptinchikama wayk\'uykuy, yaku chinkaykuy.'},
      {es:'Agrega el jugo de limón y continúa la cocción hasta que el líquido casi haya desaparecido.', en:'Add the lemon juice and continue cooking until the liquid has almost disappeared.', pt:'Adicione o suco de limão e continue cozinhando até o líquido quase desaparecer.', qu:'Limón jugo churaykuy, yaku chinkaykuy wayk\'uykuy.'},
      {es:'Cuando las costillas comiencen a soltar su propia grasa, añade el tocino picado y cocina hasta que esté dorado y crujiente.', en:'When the ribs begin to release their own fat, add the chopped bacon and cook until golden and crispy.', pt:'Quando as costelinhas começarem a soltar sua própria gordura, adicione o bacon picado e cozinhe até ficar dourado e crocante.', qu:'Costillakuna grasa qallariykuy, tocino t\'aqasqa churaykuy, q\'illu, crujiente kaptinchikama wayk\'uykuy.'},
      {es:'Si se desea, se pueden freír las costillas en su propia grasa hasta que estén completamente doradas y crocantes.', en:'If desired, the ribs can be fried in their own fat until completely golden and crispy.', pt:'Se desejar, as costelinhas podem ser fritas na própria gordura até ficarem completamente douradas e crocantes.', qu:'Munaspachu, costillakuna grasa ukupi wayk\'uykuy q\'illu, crocante kaptinchikama.'},
      {es:'Acompaña el chicharrón con papas cocidas (huayco), mote con cáscara, choclo hervido y quesillo fresco.', en:'Serve the chicharrón with cooked potatoes (huayco), mote with shell, boiled corn and fresh quesillo.', pt:'Acompanhe o chicharrón com batatas cozidas (huayco), mote com casca, milho cozido e quesillo fresco.', qu:'Chicharrón apaykuy papa wayk\'usqa (huayco), mote qara, choclo wayk\'usqa, quesillo frescowan.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=4A3XW2JYl50',
    videoCredit: 'Julia Kani',
    department: 'cochabamba'
  },
  {
    id: 'escabeche',
    name: {
      es: 'Escabeche',
      en: 'Escabeche',
      pt: 'Escabeche',
      qu: 'Escabeche'
    },
    description: {
      es: 'Plato típico de Cochabamba: patitas y orejas de cerdo cocidas y maceradas en vinagre con verduras. Un aperitivo frío lleno de sabores ácidos y aromáticos.',
      en: 'Typical dish from Cochabamba: cooked pork feet and ears marinated in vinegar with vegetables. A cold appetizer full of acidic and aromatic flavors.',
      pt: 'Prato típico de Cochabamba: pés e orelhas de porco cozidos e marinados em vinagre com legumes. Um aperitivo frio cheio de sabores ácidos e aromáticos.',
      qu: 'Cochabamba llaqtamanta mikuy: k\'uchi chaki, rinri wayk\'usqa, vinagre ukupi macerado, verduras. Chiri aperitivo, sumaq mikuy.'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Escabeche.png',
    ingredients: [
      { name: {es: 'Patitas de cerdo', en: 'Pork feet', pt: 'Pés de porco', qu: 'K\'uchi chaki'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Orejas de cerdo', en: 'Pork ears', pt: 'Orelhas de porco', qu: 'K\'uchi rinri'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Cebollas pequeñas', en: 'Small onions', pt: 'Cebolas pequenas', qu: 'Sankalla huchuy'}, amount: 7, unit: 'unidades' },
      { name: {es: 'Zanahorias grandes', en: 'Large carrots', pt: 'Cenouras grandes', qu: 'Aqha hatun'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Vainitas enteras', en: 'Whole green beans', pt: 'Vagens inteiras', qu: 'Vainita hunt\'a'}, amount: 15, unit: 'unidades' },
      { name: {es: 'Locotos enteros', en: 'Whole chili peppers', pt: 'Pimentas inteiras', qu: 'Locoto hunt\'a'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Hojas de laurel', en: 'Bay leaves', pt: 'Folhas de louro', qu: 'Laurel raphi'}, amount: 6, unit: 'hojas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 2.5, unit: 'cucharadas' },
      { name: {es: 'Granos de pimienta', en: 'Peppercorns', pt: 'Grãos de pimenta', qu: 'Pimienta grano'}, amount: 10, unit: 'granos' },
      { name: {es: 'Vinagre blanco', en: 'White vinegar', pt: 'Vinagre branco', qu: 'Vinagre yuraq'}, amount: 5, unit: 'tazas' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1.5, unit: 'lt' }
    ],
    steps: [
      {es:'Raspa bien las patitas y orejas de cerdo para que no queden rastros de pelo, y luego lávalas varias veces hasta que estén bien limpias y blancas. Luego, corta las patitas de cerdo en dos y las orejas en cuatro partes.', en:'Scrape the pork feet and ears well so there are no traces of hair, then wash them several times until they are clean and white. Then, cut the pork feet in half and the ears into four parts.', pt:'Raspe bem os pés e orelhas de porco para que não fiquem vestígios de pelo, depois lave-os várias vezes até ficarem bem limpos e brancos. Depois, corte os pés de porco ao meio e as orelhas em quatro partes.', qu:'K\'uchi chaki, rinri allin raspaykuy, ch\'aki nisqa mana kananpaq. Llump\'aykuy yuraq kaptinchikama. Chaki iskay t\'aqaykuy, rinri tawa t\'aqaykuy.'},
      {es:'Coloca agua suficiente en un recipiente grande, añade 1 ¼ cucharada de sal y deja hervir. Una vez que el agua esté hirviendo, incorpora las patitas y orejas de cerdo. Cocina por al menos 2 horas o hasta que estén tiernas. Saca las patitas y orejas del agua, escúrrelas bien y déjalas enfriar.', en:'Place enough water in a large container, add 1 ¼ tablespoon of salt and let it boil. Once the water is boiling, add the pork feet and ears. Cook for at least 2 hours or until tender. Remove the feet and ears from the water, drain well and let them cool.', pt:'Coloque água suficiente em um recipiente grande, adicione 1 ¼ colher de sal e deixe ferver. Quando a água estiver fervendo, adicione os pés e orelhas de porco. Cozinhe por pelo menos 2 horas ou até ficarem macios. Retire os pés e orelhas da água, escorra bem e deixe esfriar.', qu:'Hatun recipiente ukupi yaku churaykuy, 1 ¼ cucharada kachi churaykuy, t\'impuykuy. Yaku t\'impu kaptin, k\'uchi chaki, rinri churaykuy. 2 ura wayk\'uykuy llamp\'u kaptinchikama. Yakumanta apaykuy, escúrrelas, chiriykuy.'},
      {es:'Mientras se cocinan las patitas y orejas, pela las cebollitas y mantenlas enteras. Pela también las zanahorias y córtalas en lonjas de unos 7 centímetros. En otro recipiente con agua hirviendo, añade las cebollas, vainitas, locotos y zanahorias. Cocina levemente; recuerda que las verduras deben quedar un poco duras.', en:'While the feet and ears cook, peel the small onions and keep them whole. Also peel the carrots and cut them into slices about 7 centimeters long. In another container with boiling water, add the onions, green beans, chili peppers and carrots. Cook lightly; remember that the vegetables should remain a little hard.', pt:'Enquanto os pés e orelhas cozinham, descasque as cebolas pequenas e mantenha-as inteiras. Também descasque as cenouras e corte-as em fatias de cerca de 7 centímetros. Em outro recipiente com água fervendo, adicione as cebolas, vagens, pimentas e cenouras. Cozinhe levemente; lembre-se que os legumes devem ficar um pouco duros.', qu:'Chaki, rinri wayk\'u kaptin, sankalla huchuy llump\'aykuy hunt\'a hina. Aqha llump\'aykuy, 7 cm hina t\'aqaykuy. Chay recipiente ukupi t\'impu yaku, sankalla, vainita, locoto, aqha churaykuy. Huchuy wayk\'uykuy, verduras sinchi kananpaq.'},
      {es:'En un frasco grande y bien limpio, coloca las patitas y orejas. Añade 1 ¼ cucharada de sal, los granos de pimienta, las cebollitas, vainitas, locotos, zanahorias y las hojas de laurel. Ahora, vierte el vinagre blanco, asegurándote de que todos los ingredientes estén bien cubiertos. Deja macerar por 2 o 3 días para que todos los sabores se mezclen y se impregnen bien del vinagre.', en:'In a large, clean jar, place the feet and ears. Add 1 ¼ tablespoon of salt, peppercorns, small onions, green beans, chili peppers, carrots and bay leaves. Now, pour the white vinegar, making sure all ingredients are well covered. Let it marinate for 2 or 3 days so all flavors mix and soak well in the vinegar.', pt:'Em um frasco grande e bem limpo, coloque os pés e orelhas. Adicione 1 ¼ colher de sal, grãos de pimenta, cebolas pequenas, vagens, pimentas, cenouras e folhas de louro. Agora, despeje o vinagre branco, certificando-se de que todos os ingredientes estejam bem cobertos. Deixe marinar por 2 ou 3 dias para que todos os sabores se misturem e se impregnem bem do vinagre.', qu:'Hatun frasco ukupi chaki, rinri churaykuy. 1 ¼ cucharada kachi, pimienta grano, sankalla huchuy, vainita, locoto, aqha, laurel raphi churaykuy. Vinagre yuraq churaykuy, llapan ingredientes cubierto kananpaq. 2-3 punchaw maceraykuy, sabores tinkunanpaq.'},
      {es:'Una vez macerado, sirve tu escabeche de patitas frío como entrada o aperitivo.', en:'Once marinated, serve your pork feet escabeche cold as an appetizer.', pt:'Uma vez marinado, sirva seu escabeche de pés de porco frio como entrada ou aperitivo.', qu:'Macerado kaptin, escabeche chiri hina apaykuy entrada aperitivo hina.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=VogRTkWPrFA',
    videoCredit: 'Cocina Fácil con Ruth',
    department: 'cochabamba'
  },
  {
    id: 'helado-manzana',
    name: {
      es: 'Helado de Manzana',
      en: 'Apple Ice Cream',
      pt: 'Sorvete de Maçã',
      qu: 'Manzana Helado'
    },
    description: {
      es: 'Helado artesanal de Cochabamba con compota de manzana casera, canela y crema. Un postre refrescante y aromático perfecto para cualquier ocasión.',
      en: 'Artisanal ice cream from Cochabamba with homemade apple compote, cinnamon and cream. A refreshing and aromatic dessert perfect for any occasion.',
      pt: 'Sorvete artesanal de Cochabamba com compota de maçã caseira, canela e creme. Uma sobremesa refrescante e aromática perfeita para qualquer ocasião.',
      qu: 'Cochabamba llaqtamanta helado: manzana compota, canela, crema. Chiri postre, sumaq mikuy.'
    },
    categoryId: 'postres',
    defaultPortions: 9,
    image: '/images/Helado de Manzana.png',
    ingredients: [
      { name: {es: 'Manzanas ácidas', en: 'Sour apples', pt: 'Maçãs ácidas', qu: 'Manzana k\'achi'}, amount: 4.5, unit: 'unidades' },
      { name: {es: 'Zumo de limón', en: 'Lemon juice', pt: 'Suco de limão', qu: 'Limón jugo'}, amount: 30, unit: 'ml' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 170, unit: 'g' },
      { name: {es: 'Canela molida', en: 'Ground cinnamon', pt: 'Canela moída', qu: 'Canela muru'}, amount: 3, unit: 'g' },
      { name: {es: 'Leche entera', en: 'Whole milk', pt: 'Leite integral', qu: 'Leche hunt\'a'}, amount: 350, unit: 'g' },
      { name: {es: 'Maizena', en: 'Cornstarch', pt: 'Amido de milho', qu: 'Maizena'}, amount: 1, unit: 'cdta' },
      { name: {es: 'Rama de canela', en: 'Cinnamon stick', pt: 'Pau de canela', qu: 'Canela rama'}, amount: 1, unit: 'rama' },
      { name: {es: 'Yemas medianas', en: 'Medium egg yolks', pt: 'Gemas médias', qu: 'Runtu yema chawpi'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Nata', en: 'Cream', pt: 'Creme', qu: 'Nata'}, amount: 320, unit: 'g' }
    ],
    steps: [
      {es:'Lava, pela y retira el corazón de las manzanas. Córtalas por la mitad o en cuartos y colócalas en una bandeja para horno. Rocíalas con zumo de limón, luego espolvorea azúcar y canela por encima. Hornea a temperatura media-alta hasta que estén blandas y ligeramente doradas. Tritura las manzanas cocidas hasta obtener un puré suave. Deja enfriar.', en:'Wash, peel and remove the core from the apples. Cut them in half or quarters and place them on a baking tray. Drizzle with lemon juice, then sprinkle sugar and cinnamon on top. Bake at medium-high temperature until soft and lightly golden. Crush the cooked apples until you get a smooth puree. Let cool.', pt:'Lave, descasque e remova o miolo das maçãs. Corte-as ao meio ou em quartos e coloque-as em uma assadeira. Regue com suco de limão, depois polvilhe açúcar e canela por cima. Asse em temperatura média-alta até ficarem macias e levemente douradas. Esmague as maçãs cozidas até obter um purê suave. Deixe esfriar.', qu:'Manzanakuna llump\'aykuy, llump\'aykuy, corazón qichuykuy. Iskay t\'aqa tawa t\'aqa hina t\'aqaykuy, horno bandeja ukupi churaykuy. Limón jugo churaykuy, asukar, canela churaykuy. Chawpi temperatura ukupi wayk\'uykuy llamp\'u, q\'illu kaptinchikama. Manzana wayk\'usqa t\'aqaykuy puré hina. Chiriykuy.'},
      {es:'En un recipiente, bate las yemas con el azúcar hasta que la mezcla esté espumosa. Disuelve la Maizena en un poco de leche fría. Calienta el resto de la leche con una rama de canela. Cuando hierva, retira del fuego y deja reposar unos minutos para que se infusione. Retira la canela e incorpora poco a poco la leche templada a la mezcla de yemas, removiendo constantemente.', en:'In a container, beat the yolks with the sugar until the mixture is foamy. Dissolve the cornstarch in a little cold milk. Heat the rest of the milk with a cinnamon stick. When it boils, remove from heat and let it rest for a few minutes to infuse. Remove the cinnamon and gradually incorporate the warm milk into the yolk mixture, stirring constantly.', pt:'Em um recipiente, bata as gemas com o açúcar até a mistura ficar espumosa. Dissolva o amido de milho em um pouco de leite frio. Aqueça o resto do leite com um pau de canela. Quando ferver, retire do fogo e deixe repousar alguns minutos para infundir. Retire a canela e incorpore gradualmente o leite morno à mistura de gemas, mexendo constantemente.', qu:'Recipiente ukupi yemakuna asukarwan maqllaykuy espumoso kaptinchikama. Maizena chiri leche ukupi disolvaykuy. Chay leche canela ramawan qhichuykuy. T\'impu kaptin, ninamanta apaykuy, suyaykuy infusión kananpaq. Canela qichuykuy, leche templada yema mezclaman churaykuy, maqllaykuy.'},
      {es:'Añade la Maizena disuelta y cocina a fuego bajo, sin dejar de mover, hasta que espese ligeramente. Retira del fuego y deja enfriar completamente. Agrega la compota de manzana y la nata. Mezcla hasta integrar todo perfectamente.', en:'Add the dissolved cornstarch and cook over low heat, stirring constantly, until it thickens slightly. Remove from heat and let cool completely. Add the apple compote and cream. Mix until everything is perfectly integrated.', pt:'Adicione o amido de milho dissolvido e cozinhe em fogo baixo, mexendo constantemente, até engrossar levemente. Retire do fogo e deixe esfriar completamente. Adicione a compota de maçã e o creme. Misture até tudo ficar perfeitamente integrado.', qu:'Maizena disuelta churaykuy, huchuy ninawan wayk\'uykuy, maqllaykuy, espeso kaptinchikama. Ninamanta apaykuy, chiriykuy. Manzana compota, nata churaykuy. Tinkuykuy llapan integrado kananpaq.'},
      {es:'Si usas máquina de helado, vierte la mezcla y sigue las instrucciones del fabricante hasta obtener una textura cremosa. Si no tienes máquina, coloca la mezcla en un recipiente y congélala, batiendo cada 30 a 45 minutos durante las primeras horas para evitar la formación de cristales de hielo.', en:'If you use an ice cream machine, pour the mixture and follow the manufacturer\'s instructions until you get a creamy texture. If you don\'t have a machine, place the mixture in a container and freeze it, beating every 30 to 45 minutes during the first hours to avoid the formation of ice crystals.', pt:'Se usar máquina de sorvete, despeje a mistura e siga as instruções do fabricante até obter uma textura cremosa. Se não tiver máquina, coloque a mistura em um recipiente e congele, batendo a cada 30 a 45 minutos durante as primeiras horas para evitar a formação de cristais de gelo.', qu:'Helado máquina kaptiyki, mezcla churaykuy, fabricante instrucciones qatiykuy cremoso kaptinchikama. Máquina mana kaptiyki, recipiente ukupi churaykuy, congelaykuy, 30-45 minutos maqllaykuy cristales mana kananpaq.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=X2gVfRWU2Ow',
    videoCredit: 'Cook with Bene',
    department: 'cochabamba'
  },
  {
    id: 'manjar-blanco-cochabambino',
    name: {
      es: 'Manjar Blanco Cochabambino',
      en: 'Cochabamba White Manjar',
      pt: 'Manjar Branco Cochabambino',
      qu: 'Cochabamba Yuraq Manjar'
    },
    description: {
      es: 'Postre tradicional de Cochabamba: manjar blanco cremoso hecho con arroz molido, leche, azúcar y canela. Un dulce suave y aromático perfecto para acompañar pan o galletas.',
      en: 'Traditional dessert from Cochabamba: creamy white manjar made with ground rice, milk, sugar and cinnamon. A soft and aromatic sweet perfect to accompany bread or cookies.',
      pt: 'Sobremesa tradicional de Cochabamba: manjar branco cremoso feito com arroz moído, leite, açúcar e canela. Um doce suave e aromático perfeito para acompanhar pão ou biscoitos.',
      qu: 'Cochabamba llaqtamanta misk\'i: yuraq manjar arroz muru, leche, asukar, canelawan. Llamp\'u, sumaq misk\'i, t\'anta, galletas apaykuy.'
    },
    categoryId: 'postres',
    defaultPortions: 6,
    image: '/images/Manjar.jpg',
    ingredients: [
      { name: {es: 'Arroz lavado y molido', en: 'Washed and ground rice', pt: 'Arroz lavado e moído', qu: 'Arroz llump\'asqa muru'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Leche'}, amount: 9, unit: 'tazas' },
      { name: {es: 'Azúcar granulada', en: 'Granulated sugar', pt: 'Açúcar granulado', qu: 'Asukar granulado'}, amount: 2, unit: 'tazas' },
      { name: {es: 'Palito de canela', en: 'Cinnamon stick', pt: 'Pau de canela', qu: 'Canela palito'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Bicarbonato de sodio', en: 'Baking soda', pt: 'Bicarbonato de sódio', qu: 'Bicarbonato'}, amount: 0.5, unit: 'cucharadita' }
    ],
    steps: [
      {es:'Lava y seca bien el arroz; muélelo en licuadora hasta obtener una harina fina y tamízala.', en:'Wash and dry the rice well; grind it in a blender until you get a fine flour and sift it.', pt:'Lave e seque bem o arroz; moa-o no liquidificador até obter uma farinha fina e peneire.', qu:'Arrozta allin llump\'aykuy, chiriykuy; licuadora ukupi muruykuy harina fina hina, tamízaykuy.'},
      {es:'Pon en una olla grande la leche, la harina de arroz, la canela, el azúcar y el bicarbonato.', en:'Put in a large pot the milk, rice flour, cinnamon, sugar and baking soda.', pt:'Coloque em uma panela grande o leite, farinha de arroz, canela, açúcar e bicarbonato.', qu:'Hatun ollapi leche, arroz harina, canela, asukar, bicarbonato churaykuy.'},
      {es:'Mezcla todo bien hasta disolver el azúcar.', en:'Mix everything well until the sugar dissolves.', pt:'Misture tudo bem até o açúcar dissolver.', qu:'Llapan allin tinkuykuy asukar disuelto kaptinchikama.'},
      {es:'Cocina a fuego medio, removiendo constantemente con cuchara de madera para evitar que se pegue.', en:'Cook over medium heat, stirring constantly with a wooden spoon to prevent sticking.', pt:'Cozinhe em fogo médio, mexendo constantemente com colher de madeira para evitar que grude.', qu:'Chawpi ninawan wayk\'uykuy, k\'ullu cucharawan maqllaykuy pegado mana kananpaq.'},
      {es:'Continúa hasta que la mezcla espese y puedas ver el fondo de la olla al moverla (~1 hora).', en:'Continue until the mixture thickens and you can see the bottom of the pot when stirring (~1 hour).', pt:'Continue até a mistura engrossar e você conseguir ver o fundo da panela ao mexer (~1 hora).', qu:'Mezcla espeso kaptinchikama wayk\'uykuy, ollapa fondo rik\'uykuy (~1 ura).'},
      {es:'Retira la canela, coloca el manjar aún caliente en frascos o recipientes de vidrio, y deja enfriar.', en:'Remove the cinnamon, place the still hot manjar in jars or glass containers, and let cool.', pt:'Retire a canela, coloque o manjar ainda quente em potes ou recipientes de vidro, e deixe esfriar.', qu:'Canela qichuykuy, manjar qhichu kaptin frasco ukupi churaykuy, chiriykuy.'},
      {es:'Sirve frío o a temperatura ambiente, acompañado de pan, galletas o queso.', en:'Serve cold or at room temperature, accompanied by bread, cookies or cheese.', pt:'Sirva frio ou à temperatura ambiente, acompanhado de pão, biscoitos ou queijo.', qu:'Chiri hina apaykuy temperatura ambiente hina, t\'anta, galletas, quesowan.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=gjaQEE8z1kA&t=462s',
    videoCredit: 'Maria Vilela',
    department: 'cochabamba'
  },
  {
    id: 'cocadas',
    name: {
      es: 'Cocadas',
      en: 'Cocadas',
      pt: 'Cocadas',
      qu: 'Cocadas'
    },
    description: {
      es: 'Postre tradicional de Cochabamba: galletas de coco rallado con leche condensada y huevo. Dulces, suaves y doradas, perfectas para acompañar el café o té.',
      en: 'Traditional dessert from Cochabamba: cookies made with grated coconut, condensed milk and egg. Sweet, soft and golden, perfect to accompany coffee or tea.',
      pt: 'Sobremesa tradicional de Cochabamba: biscoitos feitos com coco ralado, leite condensado e ovo. Doces, macios e dourados, perfeitos para acompanhar café ou chá.',
      qu: 'Cochabamba llaqtamanta misk\'i: coco rallado galletas, leche condensada, runtuwan. Misk\'i, llamp\'u, q\'illu, café, té apaykuy.'
    },
    categoryId: 'postres',
    defaultPortions: 18,
    image: '/images/Cocadas.jpg',
    ingredients: [
      { name: {es: 'Huevo entero', en: 'Whole egg', pt: 'Ovo inteiro', qu: 'Runtu hunt\'a'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Leche condensada', en: 'Condensed milk', pt: 'Leite condensado', qu: 'Leche condensada'}, amount: 0.5, unit: 'lata' },
      { name: {es: 'Coco rallado', en: 'Grated coconut', pt: 'Coco ralado', qu: 'Coco rallado'}, amount: 200, unit: 'g' },
      { name: {es: 'Bandeja con papel manteca', en: 'Tray with parchment paper', pt: 'Assadeira com papel manteiga', qu: 'Bandeja papel manteca'}, amount: 1, unit: 'unidad' }
    ],
    steps: [
      {es:'Mezclamos el coco con la leche condensada.', en:'Mix the coconut with the condensed milk.', pt:'Misture o coco com o leite condensado.', qu:'Coco leche condensadawan tinkuykuy.'},
      {es:'Mezclar muy bien para que el coco se una con la leche condensada.', en:'Mix very well so the coconut combines with the condensed milk.', pt:'Misture muito bem para que o coco se una com o leite condensado.', qu:'Allin tinkuykuy coco leche condensadawan tinkunanpaq.'},
      {es:'Luego agregamos el huevo.', en:'Then we add the egg.', pt:'Depois adicionamos o ovo.', qu:'Chaymanta runtu churaykuy.'},
      {es:'Mezclamos nuevamente para unir todo.', en:'We mix again to combine everything.', pt:'Misturamos novamente para unir tudo.', qu:'Yapay tinkuykuy llapan tinkunanpaq.'},
      {es:'Dejar reposar por unos minutos.', en:'Let it rest for a few minutes.', pt:'Deixar repousar por alguns minutos.', qu:'Minutos suyaykuy.'},
      {es:'Ponemos a calentar el horno a 180 grados.', en:'We preheat the oven to 180 degrees.', pt:'Pré-aquecemos o forno a 180 graus.', qu:'Horno 180 grados qhichuykuy.'},
      {es:'Con una cuchara nos ayudamos para formar las cocadas o también lo podemos hacer con las manos limpias, mojando los dedos con agua.', en:'With a spoon we help to form the cocadas or we can also do it with clean hands, wetting our fingers with water.', pt:'Com uma colher ajudamos a formar as cocadas ou também podemos fazer com as mãos limpas, molhando os dedos com água.', qu:'Cucharawan cocadas ruwaykuy, chaymanta maqikuna llump\'asqa yakuwan churaykuy.'},
      {es:'Hornear por 15 a 20 minutos, hasta que se doren.', en:'Bake for 15 to 20 minutes, until golden.', pt:'Asse por 15 a 20 minutos, até dourarem.', qu:'15-20 minutos hornopi wayk\'uykuy q\'illu kaptinchikama.'},
      {es:'Una vez listas las dejamos enfriar para servir.', en:'Once ready, let them cool to serve.', pt:'Uma vez prontas, deixamos esfriar para servir.', qu:'Lista kaptin, chiriykuy apaykuy.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=CZEcH4_6Oyo',
    videoCredit: 'Bolivianita.de',
    department: 'cochabamba'
  },
  {
    id: 'cuajadilla',
    name: {
      es: 'Cuajadilla',
      en: 'Cuajadilla',
      pt: 'Cuajadilla',
      qu: 'Cuajadilla'
    },
    description: {
      es: 'Postre tradicional de Cochabamba: cuajada fresca hecha con leche, cuajo y sal. Se sirve con mermelada de guindas, frutillas o miel. Un postre suave y refrescante.',
      en: 'Traditional dessert from Cochabamba: fresh curd made with milk, rennet and salt. Served with cherry jam, strawberries or honey. A soft and refreshing dessert.',
      pt: 'Sobremesa tradicional de Cochabamba: coalhada fresca feita com leite, coalho e sal. Servida com geleia de cerejas, morangos ou mel. Uma sobremesa macia e refrescante.',
      qu: 'Cochabamba llaqtamanta misk\'i: cuajada fresco leche, cuajo, kachiwan. Mermelada guinda, frutilla, miel apaykuy. Llamp\'u, chiri misk\'i.'
    },
    categoryId: 'postres',
    defaultPortions: 10,
    image: '/images/Cuajadilla.png',
    ingredients: [
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Leche'}, amount: 4, unit: 'lt' },
      { name: {es: 'Cuajo', en: 'Rennet', pt: 'Coalho', qu: 'Cuajo'}, amount: 0.25, unit: 'tableta' },
      { name: {es: 'Agua fría', en: 'Cold water', pt: 'Água fria', qu: 'Yaku chiri'}, amount: 1, unit: 'cuchara' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cuchara' }
    ],
    steps: [
      {es:'Directamente se ordeña la leche a un recipiente adecuado o se entibia a temperatura interna del cuerpo; a ella se agrega el cuajo (diluido en la cuchara de agua fría) y la sal.', en:'The milk is milked directly into a suitable container or warmed to body temperature; add the rennet (diluted in the spoonful of cold water) and salt to it.', pt:'O leite é ordenhado diretamente em um recipiente adequado ou aquecido à temperatura corporal; adicione o coalho (diluído na colher de água fria) e o sal.', qu:'Lecheta recipiente ukupi ordeñaykuy chaymanta temperatura corporal qhichuykuy; cuajo (chiri yaku ukupi diluido), kachi churaykuy.'},
      {es:'Mezclamos ligeramente, tapamos el recipiente con el paño limpio y lo dejamos por 45 minutos en un lugar templado al sol.', en:'We mix lightly, cover the container with a clean cloth and leave it for 45 minutes in a warm place in the sun.', pt:'Misturamos levemente, cobrimos o recipiente com um pano limpo e deixamos por 45 minutos em um lugar quente ao sol.', qu:'Huchuy tinkuykuy, recipiente paño llump\'asqawan tapaykuy, 45 minutos inti qhichupi suyaykuy.'},
      {es:'Sacamos con una cuchara bien limpia la cuajada en compoteras o vasos de cristal y la cubrimos con mermelada de guindas o frutillas, con miel de caña o abeja.', en:'We remove the curd with a very clean spoon into compote dishes or glass cups and cover it with cherry or strawberry jam, with cane or bee honey.', pt:'Removemos a coalhada com uma colher bem limpa em compoteiras ou copos de vidro e cobrimos com geleia de cerejas ou morangos, com mel de cana ou abelha.', qu:'Cuajada cuchara llump\'asqawan compotera ukupi apaykuy, mermelada guinda, frutilla, miel caña, abeja churaykuy.'}
    ],
    videoUrl: 'https://youtube.com/shorts/2mNqp-bmSdw?si=FTfuiYvcajd13FP5',
    videoCredit: 'Mamá Belen',
    department: 'cochabamba'
  },
  {
    id: 'garapina',
    name: {
      es: 'Garapiña',
      en: 'Garapiña',
      pt: 'Garapiña',
      qu: 'Garapiña'
    },
    description: {
      es: 'Bebida tradicional de Cochabamba: chicha de maíz fermentado con airampu (colorante de cactus), azúcar, canela y frutillas. Una bebida refrescante y colorida perfecta para días calurosos.',
      en: 'Traditional beverage from Cochabamba: fermented corn chicha with airampu (cactus dye), sugar, cinnamon and strawberries. A refreshing and colorful drink perfect for hot days.',
      pt: 'Bebida tradicional de Cochabamba: chicha de milho fermentado com airampu (corante de cacto), açúcar, canela e morangos. Uma bebida refrescante e colorida perfeita para dias quentes.',
      qu: 'Cochabamba llaqtamanta upyana: sara chicha airampu (cactus colorante), asukar, canela, frutillawan. Chiri upyana, sumaq color, ruphay punchawpaq.'
    },
    categoryId: 'Bebidas',
    defaultPortions: 10,
    image: '/images/Garapiña.jpg',
    ingredients: [
      { name: {es: 'Chicha (maíz fermentado)', en: 'Chicha (fermented corn)', pt: 'Chicha (milho fermentado)', qu: 'Chicha (sara fermentado)'}, amount: 2, unit: 'botellas' },
      { name: {es: 'Airampu (colorante de cactus)', en: 'Airampu (cactus dye)', pt: 'Airampu (corante de cacto)', qu: 'Airampu (cactus colorante)'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Canela molida', en: 'Ground cinnamon', pt: 'Canela moída', qu: 'Canela muru'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Frutillas frescas', en: 'Fresh strawberries', pt: 'Morangos frescos', qu: 'Frutilla fresco'}, amount: 2, unit: 'tazas' }
    ],
    steps: [
      {es:'Remoja el airampu en la taza de chicha durante 1 hora para que suelte color y sabor.', en:'Soak the airampu in the cup of chicha for 1 hour so it releases color and flavor.', pt:'Deixe o airampu de molho na xícara de chicha por 1 hora para soltar cor e sabor.', qu:'Airamputa chicha taza ukupi 1 ura chinkaykuy color, sabor lluqsiykuy.'},
      {es:'En una jarra, mezcla la chicha restante, el azúcar y la canela hasta que se disuelvan completamente.', en:'In a pitcher, mix the remaining chicha, sugar and cinnamon until completely dissolved.', pt:'Em uma jarra, misture a chicha restante, o açúcar e a canela até dissolverem completamente.', qu:'Jarra ukupi chicha restante, asukar, canela tinkuykuy disuelto kaptinchikama.'},
      {es:'Sirve la bebida en copas grandes y decora con las frutillas. Puedes añadir helado de canela o coco rallado para un toque extra especial.', en:'Serve the drink in large glasses and decorate with strawberries. You can add cinnamon ice cream or grated coconut for an extra special touch.', pt:'Sirva a bebida em copos grandes e decore com os morangos. Você pode adicionar sorvete de canela ou coco ralado para um toque extra especial.', qu:'Upyanata hatun copa ukupi apaykuy, frutillawan decora. Canela helado, coco rallado churaykuy sumaq kananpaq.'}
    ],
    videoUrl: 'https://www.tiktok.com/@heladossalome/video/7272945689334697221',
    videoCredit: 'heladossalome',
    department: 'cochabamba'
  },
  {
    id: 'queso-humacha',
    name: {
      es: 'Queso Humacha',
      en: 'Queso Humacha',
      pt: 'Queso Humacha',
      qu: 'Queso Humacha'
    },
    description: {
      es: 'Plato tradicional paceño a base de queso criollo, choclo, papa y hierbas frescas. Cremoso, aromático y delicioso.',
      en: 'Traditional dish from La Paz made with fresh cheese, corn, potatoes and herbs. Creamy, aromatic and delicious.',
      pt: 'Prato tradicional de La Paz feito com queijo fresco, milho, batatas e ervas. Cremoso, aromático e delicioso.',
      qu: 'La Paz llaqtamanta mikuy: queso, sara, papa, yuraq kachikuna. Sumaq, llamp\'u, mikuy.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/Queso humacha.jpg',
    ingredients: [
      { name: {es: 'Queso criollo fresco', en: 'Fresh criollo cheese', pt: 'Queijo fresco criollo', qu: 'Queso criollo'}, amount: 400, unit: 'g' },
      { name: {es: 'Choclo', en: 'Corn', pt: 'Milho', qu: 'Sara'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 8, unit: 'unidades' },
      { name: {es: 'Cebolla blanca', en: 'White onion', pt: 'Cebola branca', qu: 'Sankalla yuraq'}, amount: 400, unit: 'g' },
      { name: {es: 'Ají amarillo', en: 'Yellow chili', pt: 'Pimenta amarela', qu: 'Ají q\'illu'}, amount: 80, unit: 'g' },
      { name: {es: 'Huacatay fresco', en: 'Fresh huacatay', pt: 'Huacatay fresco', qu: 'Huacatay'}, amount: 50, unit: 'g' },
      { name: {es: 'Tomate', en: 'Tomato', pt: 'Tomate', qu: 'Tomate'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Leche'}, amount: 0.5, unit: 'lt' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 1, unit: 'cucharilla' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 1, unit: 'diente' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 2, unit: 'cucharillas' }
    ],
    steps: [
      {es:'Empezar a picar las cebollas y el tomate en pequeños cuadritos.', en:'Chop the onions and tomato into small cubes.', pt:'Pique as cebolas e o tomate em cubos pequenos.', qu:'Cebollata, tomateta huchuy t\'aqakuna.'},
      {es:'Cortamos el queso en cuadros.', en:'Cut the cheese into cubes.', pt:'Corte o queijo em cubos.', qu:'Quesota t\'aqayku.'},
      {es:'Picamos el huacataya.', en:'Chop the huacatay.', pt:'Pique o huacatay.', qu:'Huacatayta t\'aqayku.'},
      {es:'En una olla agregamos un poco de aceite.', en:'Add a little oil to a pot.', pt:'Adicione um pouco de óleo em uma panela.', qu:'Mikhuna qiruman acieteta churayku.'},
      {es:'Agregamos el ajo picado.', en:'Add the chopped garlic.', pt:'Adicione o alho picado.', qu:'Ayuqta t\'aqayku, churayku.'},
      {es:'Freímos la cebolla, tomate, y el huacataya por unos 4 minutos.', en:'Fry the onion, tomato, and huacatay for about 4 minutes.', pt:'Frite a cebola, tomate e huacatay por cerca de 4 minutos.', qu:'Sankalla, tomate, huacatayta 4 minutos wayk\'uyku.'},
      {es:'Agregamos las habas.', en:'Add the broad beans.', pt:'Adicione as favas.', qu:'Habasta churayku.'},
      {es:'Incorporamos el comino y la sal.', en:'Add the cumin and salt.', pt:'Adicione o cominho e o sal.', qu:'Comino, kachita churayku.'},
      {es:'Licuamos el ají amarillo y posteriormente agregamos a la olla.', en:'Blend the yellow chili and then add to the pot.', pt:'Bata a pimenta amarela e depois adicione à panela.', qu:'Ají q\'illuta licuayku, chaymanta qiruman churayku.'},
      {es:'Dejamos cocinar por unos 15 minutos, incorporamos el agua.', en:'Let cook for about 15 minutes, then add water.', pt:'Deixe cozinhar por cerca de 15 minutos, depois adicione água.', qu:'15 minutos wayk\'uyku, yakuta churayku.'},
      {es:'Agregamos el queso y la leche y mezclamos.', en:'Add the cheese and milk and mix.', pt:'Adicione o queijo e o leite e misture.', qu:'Queso, lecheta churayku, tinkuy.'},
      {es:'Y servimos acompañado de papa y choclo.', en:'Serve with potatoes and corn.', pt:'Sirva com batatas e milho.', qu:'Papawan, sarawan apayku.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=ay6LiXKMngI',
    videoCredit: 'Julia Kani',
    department: 'la_paz'
  },
  {
    id: 'fricase-paceno',
    name: {
      es: 'Frícase Paceño',
      en: 'La Paz Fricase',
      pt: 'Frícase Paceño',
      qu: 'Frikasi La Pazmanta'
    },
    description: {
      es: 'Un clásico de La Paz: carne de cerdo, maíz y chuño en un caldo espeso y aromático, perfecto para los días fríos.',
      en: 'A classic from La Paz: pork, corn, and chuño in a thick, aromatic broth, perfect for cold days.',
      pt: 'Um clássico de La Paz: carne de porco, milho e chuño em um caldo espesso e aromático, perfeito para dias frios.',
      qu: 'La Paz llaqtamanta mikuy: k\'uchi aycha, sara, ch\'uñu, asnapa yaku, sumaq mikuy chiri punchawpaq.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/Frícase paceño.jpg',
    ingredients: [
      { name: {es: 'Carne de cerdo', en: 'Pork', pt: 'Carne de porco', qu: 'K\'uchi aycha'}, amount: 800, unit: 'g' },
      { name: {es: 'Chuño remojado y pelado', en: 'Soaked and peeled chuño', pt: 'Chuño demolhado e descascado', qu: 'Ch\'uñu llump\'asqa'}, amount: 2.5, unit: 'tazas' },
      { name: {es: 'Maíz cocido', en: 'Cooked corn', pt: 'Milho cozido', qu: 'Sara wayk\'usqa'}, amount: 800, unit: 'g' },
      { name: {es: 'Pimienta y ajo en polvo', en: 'Pepper and garlic powder', pt: 'Pimenta e alho em pó', qu: 'Pimienta, ayuq polvo'}, amount: 0.75, unit: 'cucharadita' },
      { name: {es: 'Sal molida', en: 'Ground salt', pt: 'Sal moída', qu: 'Kachi muru'}, amount: 0.75, unit: 'cucharada' },
      { name: {es: 'Hierbabuena', en: 'Mint', pt: 'Hortelã', qu: 'Muña'}, amount: 1, unit: 'ramita' },
      { name: {es: 'Ají amarillo en vaina', en: 'Yellow chili pods', pt: 'Pimentas amarelas', qu: 'Ají q\'illu vaina'}, amount: 2.5, unit: 'unidades' },
      { name: {es: 'Pan molido', en: 'Breadcrumbs', pt: 'Pão ralado', qu: 'T\'antata muru'}, amount: 1.5, unit: 'cucharadas' },
      { name: {es: 'Ajo picado', en: 'Chopped garlic', pt: 'Alho picado', qu: 'Ayuq t\'aqasqa'}, amount: 2, unit: 'dientes' },
      { name: {es: 'Comino molido', en: 'Ground cumin', pt: 'Cominho moído', qu: 'Comino muru'}, amount: 0.75, unit: 'cucharada' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 800, unit: 'ml' }
    ],
    steps: [
      {
        es: 'Preparar el Ají: Quitar las semillas de los ajíes en vaina. Licuar las vainas con suficiente agua y 2 dientes de ajo picados.',
        en: 'Prepare the chili: Remove the seeds from the chili pods. Blend the pods with enough water and 2 chopped garlic cloves.',
        pt: 'Preparar o molho: Retire as sementes das pimentas. Bata as vagens com água suficiente e 2 dentes de alho picados.',
        qu: 'Ajita ruwakuy: Ají vaina muq\'uta qichuy, yakuwan, ayuq t\'aqasqawan licuaykuy.'
      },
      {
        es: 'Cortar la Carne: Trocear la carne de cerdo en pedazos medianos, pensando en una porción por plato.',
        en: 'Cut the meat: Cut the pork into medium pieces, one per serving.',
        pt: 'Cortar a carne: Corte a carne de porco em pedaços médios, um por porção.',
        qu: 'Aychat t\'aqaykuy: K\'uchi aychata ch\'ikata t\'aqaykuy, huk mikhuypaq.'
      },
      {
        es: 'Cocinar la Carne: Colocar la carne en una olla con agua y la ramita de hierbabuena. Condimentar con comino, pimienta, ajo en polvo y una pizca de sal. Cocinar por 15 a 20 minutos.',
        en: 'Cook the meat: Place the meat in a pot with water and the mint sprig. Season with cumin, pepper, garlic powder, and a pinch of salt. Cook for 15 to 20 minutes.',
        pt: 'Cozinhar a carne: Coloque a carne em uma panela com água e a hortelã. Tempere com cominho, pimenta, alho em pó e uma pitada de sal. Cozinhe por 15 a 20 minutos.',
        qu: 'Aychat wayk\'uykuy: Aycha qiruman yakuwan, muñawan churaykuy. Comino, pimienta, ayuq polvo, kachiwan misq\'iykuy. 15-20 minutos wayk\'uykuy.'
      },
      {
        es: 'Agregar Maíz y Chuño: Añadir el maíz y el chuño pelado a la olla. Continuar la cocción.',
        en: 'Add corn and chuño: Add the corn and peeled chuño to the pot. Continue cooking.',
        pt: 'Adicionar milho e chuño: Acrescente o milho e o chuño descascado à panela. Continue cozinhando.',
        qu: 'Sara, ch\'uñuta churaykuy: Qiruman sara, ch\'uñu llump\'asqata churaykuy. Wayk\'uykuy.'
      },
      {
        es: 'Ajustar el Caldo: Si es necesario, añadir más agua caliente para mantener el nivel del caldo. Si hay exceso de caldo, espesar con 1 1/2 cucharadas de pan molido y afrecho.',
        en: 'Adjust the broth: If necessary, add more hot water to maintain the broth level. If there is too much broth, thicken with 1 1/2 tablespoons of breadcrumbs and bran.',
        pt: 'Ajustar o caldo: Se necessário, adicione mais água quente para manter o nível do caldo. Se houver excesso de caldo, engrosse com 1 1/2 colheres de pão ralado e farelo.',
        qu: 'Caldoqa chaykuy: Mana allin caldo kaptin, yakuta yapaykuy. Asnapa caldo kaptin, t\'antata muruwan espesaraykuy.'
      },
      {
        es: 'Finalizar la Cocción: Cocinar hasta que la carne y los ingredientes estén bien cocidos y la preparación tenga una consistencia espesa. Si es necesario, agregar más pan molido para espesar.',
        en: 'Finish cooking: Cook until the meat and ingredients are well done and the preparation is thick. If necessary, add more breadcrumbs to thicken.',
        pt: 'Finalizar o cozimento: Cozinhe até que a carne e os ingredientes estejam bem cozidos e a preparação esteja espessa. Se necessário, adicione mais pão ralado para engrossar.',
        qu: 'Wayk\'uykuy tukuy: Aycha, ingredientes sumaq wayk\'usqakama, espeso kaptinchik. Mana allin kaptin, t\'antata muru yapaykuy.'
      },
      {
        es: 'Servir: Presentar en platos hondos, preferiblemente de barro, adornado con rodajas de locoto y acompañado de un trozo de pan.',
        en: 'Serve: Present in deep plates, preferably clay, garnished with slices of locoto and accompanied by a piece of bread.',
        pt: 'Servir: Sirva em pratos fundos, de preferência de barro, decorado com fatias de locoto e acompanhado de um pedaço de pão.',
        qu: 'Apaykuy: Plato hondo, barro hina, locoto rodajaswan, t\'anta q\'ipinwan apaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=NBepVhfE_bs',
    videoCredit: 'Recetas de Melito',
    department: 'la_paz'
  },
  {
    id: 'thimpu',
    name: {
      es: 'Thimpu',
      en: 'Thimpu',
      pt: 'Thimpu',
      qu: 'Thimpu'
    },
    description: {
      es: 'Cordero tierno, chuño, arroz y verduras en un plato tradicional paceño, acompañado de un ahogado de ají amarillo.',
      en: 'Tender lamb, chuño, rice and vegetables in a traditional La Paz dish, served with a yellow chili sauce.',
      pt: 'Cordeiro macio, chuño, arroz e legumes em um prato tradicional de La Paz, servido com molho de pimenta amarela.',
      qu: 'La Paz llaqtamanta: uywa aycha, ch\'uñu, arroz, verduras, ají q\'illu ahogadowan.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/Thimpu.jpg',
    ingredients: [
      { name: {es: 'Pierna de cordero', en: 'Lamb leg', pt: 'Perna de cordeiro', qu: 'Uywa chaki'}, amount: 1, unit: 'grande' },
      { name: {es: 'Chuño mediano remojado y pelado', en: 'Medium soaked and peeled chuño', pt: 'Chuño médio demolhado e descascado', qu: 'Ch\'uñu llump\'asqa'}, amount: 1, unit: 'lb' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 1, unit: 'taza' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 4, unit: 'medianas' },
      { name: {es: 'Hojas de repollo', en: 'Cabbage leaves', pt: 'Folhas de repolho', qu: 'Repollo rapikuna'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Zanahoria', en: 'Carrot', pt: 'Cenoura', qu: 'Aqha'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Sesos de vaca (opcional)', en: 'Beef brains (optional)', pt: 'Cérebro de boi (opcional)', qu: 'Wak\'a umu (mana munasqachu)'}, amount: 1, unit: 'porción' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'al gusto' }
    ],
    steps: [
      {
        es: 'Preparar el cordero: Cortar la pierna en 4 trozos grandes y lavar bien. Cocinar en olla a presión con una cebolla, las zanahorias y sal por una hora.',
        en: 'Prepare the lamb: Cut the leg into 4 large pieces and wash well. Cook in a pressure cooker with one onion, carrots and salt for one hour.',
        pt: 'Preparar o cordeiro: Corte a perna em 4 pedaços grandes e lave bem. Cozinhe na panela de pressão com uma cebola, as cenouras e sal por uma hora.',
        qu: 'Uywa aychata ruwakuy: Chaki tawa t\'aqakuna, sumaq llump\'aykuy. Olla a presiónpi, huk sankalla, aqhakuna, kachiwan, huk ura wayk\'uykuy.'
      },
      {
        es: 'Añadir el chuño: Romper los chuños con los dedos y añadir a la olla. Encima, colocar las papas peladas y las hojas de repollo lavadas.',
        en: 'Add the chuño: Break the chuños with your fingers and add to the pot. On top, place the peeled potatoes and washed cabbage leaves.',
        pt: 'Adicionar o chuño: Quebre o chuño com os dedos e adicione à panela. Por cima, coloque as batatas descascadas e as folhas de repolho lavadas.',
        qu: 'Ch\'uñuta yapaykuy: Ch\'uñuta rukukunawan t\'aqaykuy, ollaman churaykuy. Arriba papakuna, repollo rapikuna churaykuy.'
      },
      {
        es: 'Cocinar el arroz: Cocinar el arroz en agua fría, drenar, lavar y volver a cocinar con cebolla, ajo, aceite y sal. Añadir agua caliente poco a poco hasta que los granos revienten.',
        en: 'Cook the rice: Cook the rice in cold water, drain, wash and cook again with onion, garlic, oil and salt. Add hot water little by little until the grains burst.',
        pt: 'Cozinhar o arroz: Cozinhe o arroz em água fria, escorra, lave e cozinhe novamente com cebola, alho, óleo e sal. Adicione água quente aos poucos até que os grãos estourem.',
        qu: 'Arrozta wayk\'uykuy: Arrozta chiri yakuwan wayk\'uykuy, qichuy, llump\'aykuy, sankalla, ayuq, acietewan, kachiwan wayk\'uykuy. Yaku kallpawan yapaykuy, grano qhichuykama.'
      },
      {
        es: 'Preparar la salsa: Lavar, despepitar y moler el ají amarillo con agua, pimienta, comino y ajo.',
        en: 'Prepare the sauce: Wash, deseed and grind the yellow chili with water, pepper, cumin and garlic.',
        pt: 'Preparar o molho: Lave, retire as sementes e moa a pimenta amarela com água, pimenta, cominho e alho.',
        qu: 'Ají q\'illuta ruwakuy: Ajita llump\'aykuy, muq\'uta qichuy, yakuwan, pimienta, comino, ayuqwan licuaykuy.'
      },
      {
        es: 'Hacer el ahogado: Saltear cebolla en aceite caliente, añadir la salsa de ají y un cucharón de caldo de cordero. Cocinar 15 minutos a fuego lento.',
        en: 'Make the ahogado: Sauté onion in hot oil, add the chili sauce and a ladle of lamb broth. Cook for 15 minutes over low heat.',
        pt: 'Fazer o ahogado: Refogue a cebola em óleo quente, adicione o molho de pimenta e uma concha de caldo de cordeiro. Cozinhe por 15 minutos em fogo baixo.',
        qu: 'Ahogado ruwakuy: Sankallata acietepi wayk\'uykuy, ají salsawan, uywa caldo cucharawan yapaykuy. 15 minutos nina uchuywan wayk\'uykuy.'
      },
      {
        es: 'Servir: Servir un trozo de cordero con ahogado, papa, chuño, arroz, repollo y, si se desea, sesos de vaca cocidos al vapor. Servir el caldo aparte.',
        en: 'Serve: Serve a piece of lamb with ahogado, potato, chuño, rice, cabbage and, if desired, steamed beef brains. Serve the broth separately.',
        pt: 'Servir: Sirva um pedaço de cordeiro com ahogado, batata, chuño, arroz, repolho e, se desejar, cérebro de boi cozido no vapor. Sirva o caldo à parte.',
        qu: 'Apaykuy: Uywa aycha, ahogadowan, papa, ch\'uñu, arroz, repollo, wak\'a umu (munasqachu) vaporpi wayk\'usqa. Caldoqa aparte apaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=2Bum6rxuwSk',
    videoCredit: 'Julia Kani',
    department: 'la_paz'
  },
  {
    id: 'lagua-de-chuno',
    name: {
      es: 'Lagua de Chuño',
      en: 'Chuño Lagua',
      pt: 'Lagua de Chuño',
      qu: 'Ch\'uñu lagua'
    },
    description: {
      es: 'Sopa tradicional paceña a base de chuño, carne de res y verduras, con un toque de hierbas aromáticas.',
      en: 'Traditional La Paz soup made with chuño, beef and vegetables, with a touch of aromatic herbs.',
      pt: 'Sopa tradicional de La Paz feita com chuño, carne bovina e legumes, com um toque de ervas aromáticas.',
      qu: 'La Paz llaqtamanta sopa: ch\'uñu, aycha, verduras, kawsay yuraqkuna.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/Lagua de chuño.jpg',
    ingredients: [
      { name: {es: 'Carne de res', en: 'Beef', pt: 'Carne bovina', qu: 'Wak\'a aycha'}, amount: 0.75, unit: 'kg' },
      { name: {es: 'Lagua de Chuño Sabor Andino', en: 'Andean Chuño Lagua mix', pt: 'Lagua de Chuño Sabor Andino', qu: 'Ch\'uñu lagua mix'}, amount: 1, unit: 'bolsa' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'cabeza' },
      { name: {es: 'Zanahoria', en: 'Carrot', pt: 'Cenoura', qu: 'Aqha'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Nabo', en: 'Turnip', pt: 'Nabo', qu: 'Napu'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Habas y arvejas', en: 'Broad beans and peas', pt: 'Favas e ervilhas', qu: 'Haba, arwija'}, amount: 1, unit: 'platillo' },
      { name: {es: 'Apio', en: 'Celery', pt: 'Aipo', qu: 'Apiyu'}, amount: 1, unit: 'ramito' },
      { name: {es: 'Hierbabuena', en: 'Mint', pt: 'Hortelã', qu: 'Muña'}, amount: 1, unit: 'ramito' },
      { name: {es: 'Perejil', en: 'Parsley', pt: 'Salsa', qu: 'Perejil'}, amount: 1, unit: 'ramito' },
      { name: {es: 'Ajo molido', en: 'Ground garlic', pt: 'Alho moído', qu: 'Ayuq muru'}, amount: 1, unit: 'pizca' },
      { name: {es: 'Pimentón colorado', en: 'Red paprika', pt: 'Páprica vermelha', qu: 'Pimentón puka'}, amount: 1, unit: 'cucharilla' },
      { name: {es: 'Orégano desmenuzado', en: 'Crumbled oregano', pt: 'Orégano desfiado', qu: 'Ulluku t\'aqasqa'}, amount: 1, unit: 'cucharilla' },
      { name: {es: 'Perejil picado', en: 'Chopped parsley', pt: 'Salsa picada', qu: 'Perejil t\'aqasqa'}, amount: 4, unit: 'cucharillas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'al gusto' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 1, unit: 'cuchara' }
    ],
    steps: [
      {
        es: 'Cocer la carne en un litro y medio de agua durante 60 minutos. Colar y reservar el caldo caliente.',
        en: 'Boil the beef in one and a half liters of water for 60 minutes. Strain and keep the broth hot.',
        pt: 'Cozinhe a carne em um litro e meio de água por 60 minutos. Coe e reserve o caldo quente.',
        qu: 'Aychat huk litro iskay chunka milla yakuwan 60 minutos wayk\'uykuy. Caldoqa qichuy, kallpawan suyaykuy.'
      },
      {
        es: 'Raspar la cebolla, zanahoria y nabo lavados. Saltear en aceite con habas, arvejas, ajo, pimentón colorado e incorporar al caldo reservado junto con hierbabuena, apio, perejil, carne y sal. Cocer 20 minutos.',
        en: 'Grate the washed onion, carrot and turnip. Sauté in oil with beans, peas, garlic, paprika and add to the reserved broth with mint, celery, parsley, meat and salt. Cook for 20 minutes.',
        pt: 'Rale a cebola, cenoura e nabo lavados. Refogue no óleo com favas, ervilhas, alho, páprica e adicione ao caldo reservado com hortelã, aipo, salsa, carne e sal. Cozinhe por 20 minutos.',
        qu: 'Sankalla, aqha, naputa llump\'aykuy, raspaykuy. Acietepi habawan, arwijawan, ayuq, pimentón puka wayk\'uykuy, caldo kallpawan, muña, apiyu, perejil, aycha, kachiwan yapaykuy. 20 minutos wayk\'uykuy.'
      },
      {
        es: 'Disolver la lagua de chuño en una taza de agua y añadir a la olla con las papas picadas al hilo. Cocinar y espolvorear con orégano al final.',
        en: 'Dissolve the chuño lagua mix in a cup of water and add to the pot with julienned potatoes. Cook and sprinkle with oregano at the end.',
        pt: 'Dissolva a lagua de chuño em uma xícara de água e adicione à panela com batatas em tiras. Cozinhe e polvilhe com orégano no final.',
        qu: 'Ch\'uñu laguata yakuwan chinkaykuy, ollaman papawan yapaykuy. Wayk\'uykuy, ulluku qhipapi churaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=KbTRhO1our8',
    videoCredit: 'La Peruanita Express',
    department: 'la_paz'
  },
  {
    id: 'chairo-paceno',
    name: {
      es: 'Chairo Paceño',
      en: 'La Paz Chairo',
      pt: 'Chairo Paceño',
      qu: 'Chayru La Pazmanta'
    },
    description: {
      es: 'Sopa emblemática de La Paz con carne, chalona, chuño, papa, trigo y hierbas, llena de sabor y tradición.',
      en: 'Iconic La Paz soup with beef, chalona, chuño, potato, wheat and herbs, full of flavor and tradition.',
      pt: 'Sopa emblemática de La Paz com carne, chalona, chuño, batata, trigo e ervas, cheia de sabor e tradição.',
      qu: 'La Paz llaqtamanta sopa: aycha, chalona, ch\'uñu, papa, trigo, yuraqkuna.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/CHAIRO PACEÑO.jpg',
    ingredients: [
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 6, unit: 'tazas' },
      { name: {es: 'Carne de vaca (cadera con hueso)', en: 'Beef (hip with bone)', pt: 'Carne bovina (anca com osso)', qu: 'Wak\'a aycha (rakiwan)'}, amount: 150, unit: 'g' },
      { name: {es: 'Chalona', en: 'Chalona (dried salted lamb)', pt: 'Chalona (cordeiro seco e salgado)', qu: 'Chalona (uywa aycha ch\'urukuy)'}, amount: 150, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 0.75, unit: 'cuchara' },
      { name: {es: 'Habas verdes peladas', en: 'Peeled green broad beans', pt: 'Favas verdes descascadas', qu: 'Haba q\'omer llump\'asqa'}, amount: 0.375, unit: 'taza' },
      { name: {es: 'Arvejas verdes peladas', en: 'Peeled green peas', pt: 'Ervilhas verdes descascadas', qu: 'Arwija q\'omer llump\'asqa'}, amount: 0.375, unit: 'taza' },
      { name: {es: 'Zanahoria pelada, picada en bastoncitos', en: 'Peeled carrot, julienned', pt: 'Cenoura descascada em tiras', qu: 'Aqha llump\'asqa, bastoncitoman t\'aqasqa'}, amount: 0.375, unit: 'taza' },
      { name: {es: 'Papa pelada, picada en bastoncitos', en: 'Peeled potato, julienned', pt: 'Batata descascada em tiras', qu: 'Papa llump\'asqa, bastoncitoman t\'aqasqa'}, amount: 3, unit: 'tazas' },
      { name: {es: 'Chuño remojado, pelado, martajado y lavado', en: 'Soaked, peeled, crushed and washed chuño', pt: 'Chuño demolhado, descascado, esmagado e lavado', qu: 'Ch\'uñu llump\'asqa, martajado, llump\'aykuy'}, amount: 0.75, unit: 'taza' },
      { name: {es: 'Maíz blanco pelado cocido', en: 'Cooked peeled white corn', pt: 'Milho branco descascado cozido', qu: 'Sara yuraq llump\'asqa wayk\'usqa'}, amount: 0.75, unit: 'taza' },
      { name: {es: 'Trigo mote pelado cocido', en: 'Cooked peeled wheat mote', pt: 'Trigo mote descascado cozido', qu: 'Trigu mote llump\'asqa wayk\'usqa'}, amount: 0.75, unit: 'taza' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 1.5, unit: 'cucharas' },
      { name: {es: 'Cebolla blanca picada fina', en: 'Finely chopped white onion', pt: 'Cebola branca picada fina', qu: 'Sankalla yuraq t\'aqasqa'}, amount: 0.75, unit: 'taza' },
      { name: {es: 'Ají colorado molido', en: 'Ground red chili', pt: 'Pimenta vermelha moída', qu: 'Ají puka muru'}, amount: 1.5, unit: 'cucharas' },
      { name: {es: 'Comino molido', en: 'Ground cumin', pt: 'Cominho moído', qu: 'Comino muru'}, amount: 0.375, unit: 'cucharilla' },
      { name: {es: 'Orégano desmenuzado', en: 'Crumbled oregano', pt: 'Orégano desfiado', qu: 'Ulluku t\'aqasqa'}, amount: 0.375, unit: 'cucharilla' },
      { name: {es: 'Pimienta molida', en: 'Ground pepper', pt: 'Pimenta moída', qu: 'Pimienta muru'}, amount: 0.125, unit: 'cucharilla' },
      { name: {es: 'Cebolla verde picada fina', en: 'Finely chopped green onion', pt: 'Cebolinha picada fina', qu: 'Sankalla q\'omer t\'aqasqa'}, amount: 0.125, unit: 'taza' },
      { name: {es: 'Perejil picado fino', en: 'Finely chopped parsley', pt: 'Salsa picada fina', qu: 'Perejil t\'aqasqa'}, amount: 0.75, unit: 'cucharilla' },
      { name: {es: 'Orégano desmenuzado', en: 'Crumbled oregano', pt: 'Orégano desfiado', qu: 'Ulluku t\'aqasqa'}, amount: 0.375, unit: 'cucharilla' },
      { name: {es: 'Hierbabuena picada fina', en: 'Finely chopped mint', pt: 'Hortelã picada fina', qu: 'Muña t\'aqasqa'}, amount: 0.75, unit: 'cucharilla' }
    ],
    steps: [
      {
        es: 'La noche anterior, remojar el chuño. Al día siguiente, pelar, majar y lavar varias veces para quitar el sabor agrio.',
        en: 'The night before, soak the chuño. The next day, peel, crush and wash several times to remove the sour taste.',
        pt: 'Na noite anterior, deixe o chuño de molho. No dia seguinte, descasque, esmague e lave várias vezes para tirar o sabor azedo.',
        qu: 'Ch\'uñuta tutaykama chinkaykuy. Qayna punchaw, llump\'aykuy, martajaykuy, llump\'aykuy, kachiykuy.'
      },
      {
        es: 'En una olla grande, calentar el agua. Añadir la carne de vaca y la chalona. Quitar la espuma, agregar sal y cocinar a fuego medio por una hora.',
        en: 'In a large pot, heat the water. Add the beef and chalona. Remove the foam, add salt and cook over medium heat for one hour.',
        pt: 'Em uma panela grande, aqueça a água. Adicione a carne bovina e a chalona. Retire a espuma, adicione sal e cozinhe em fogo médio por uma hora.',
        qu: 'Hatun ollapi yakuta qhichuykuy. Wak\'a aycha, chalona yapaykuy. Espuma qichuy, kachi yapaykuy, huk ura wayk\'uykuy.'
      },
      {
        es: 'Agregar habas, arvejas, zanahorias y papas. Cocinar 15 minutos. Añadir el chuño, luego el maíz y el trigo mote. Cocinar hasta que las papas estén suaves.',
        en: 'Add beans, peas, carrots and potatoes. Cook for 15 minutes. Add the chuño, then the corn and wheat mote. Cook until the potatoes are soft.',
        pt: 'Adicione favas, ervilhas, cenouras e batatas. Cozinhe por 15 minutos. Adicione o chuño, depois o milho e o trigo mote. Cozinhe até que as batatas estejam macias.',
        qu: 'Habawan, arwijawan, aqha, papawan yapaykuy. 15 minutos wayk\'uykuy. Ch\'uñu yapaykuy, chaymanta sara, trigo mote yapaykuy. Papakuna llamp\'u kaptinchikama wayk\'uykuy.'
      },
      {
        es: 'En una sartén, calentar el aceite y freír la cebolla blanca. Añadir ají colorado, comino, orégano y pimienta. Mezclar y sumar al chairo. Cocinar 10 minutos.',
        en: 'In a pan, heat the oil and fry the white onion. Add red chili, cumin, oregano and pepper. Mix and add to the chairo. Cook for 10 minutes.',
        pt: 'Em uma frigideira, aqueça o óleo e frite a cebola branca. Adicione pimenta vermelha, cominho, orégano e pimenta. Misture e adicione ao chairo. Cozinhe por 10 minutos.',
        qu: 'Sarténpi acieteta qhichuykuy, sankalla yuraqta wayk\'uykuy. Ají puka, comino, ulluku, pimienta yapaykuy. Tinkuykuy, chayruman yapaykuy. 10 minutos wayk\'uykuy.'
      },
      {
        es: 'Apagar el fuego y añadir cebolla verde, perejil, orégano y hierbabuena. Revolver bien.',
        en: 'Turn off the heat and add green onion, parsley, oregano and mint. Stir well.',
        pt: 'Desligue o fogo e adicione cebolinha, salsa, orégano e hortelã. Misture bem.',
        qu: 'Nina chinkaykuy, sankalla q\'omer, perejil, ulluku, muña yapaykuy. Allin tinkuykuy.'
      },
      {
        es: 'Servir el chairo en platos, asegurando poner un trozo de carne de vaca y chalona en cada uno. Si está muy espeso, añadir más caldo o agua caliente.',
        en: 'Serve the chairo in bowls, making sure to put a piece of beef and chalona in each. If it is too thick, add more broth or hot water.',
        pt: 'Sirva o chairo em tigelas, colocando um pedaço de carne bovina e chalona em cada uma. Se estiver muito grosso, adicione mais caldo ou água quente.',
        qu: 'Chayruta platupi apaykuy, wak\'a aycha, chalona sapa platupi churaykuy. Asnapa kaptin, caldo utaq yaku kallpa yapaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=9q1Ld4okxFU&t=6s',
    videoCredit: 'Recetas de Melito',
    department: 'la_paz'
  },
  {
    id: 'budin-de-quinua',
    name: {
      es: 'Budín de Quinua',
      en: 'Quinoa Pudding',
      pt: 'Pudim de Quinoa',
      qu: 'Kinwa budin'
    },
    description: {
      es: 'Postre tradicional paceño a base de quinua, huevos, pasas y canela, suave y nutritivo.',
      en: 'Traditional La Paz dessert made with quinoa, eggs, raisins and cinnamon, soft and nutritious.',
      pt: 'Sobremesa tradicional de La Paz feita com quinoa, ovos, passas e canela, macia e nutritiva.',
      qu: 'La Paz llaqtamanta postre: kinwa, runtu, pasa, canela, llamp\'u, kawsaypaq.'
    },
    categoryId: 'postres',
    defaultPortions: 5,
    image: '/images/BUDIN DE QUINUA.jpg',
    ingredients: [
      { name: {es: 'Mantequilla', en: 'Butter', pt: 'Manteiga', qu: 'Mantequilla'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Uva pasa', en: 'Raisin', pt: 'Uva passa', qu: 'Pasa'}, amount: 150, unit: 'g' },
      { name: {es: 'Canela en rama', en: 'Cinnamon stick', pt: 'Canela em pau', qu: 'Canela astilla'}, amount: 1, unit: 'astilla' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 80, unit: 'g' },
      { name: {es: 'Quinua', en: 'Quinoa', pt: 'Quinoa', qu: 'Kinwa'}, amount: 250, unit: 'g' }
    ],
    steps: [
      {
        es: 'Cocer la quinua con el azúcar y la canela en agua por 15 minutos. Cuando el grano esté transparente, retirar del fuego.',
        en: 'Cook the quinoa with sugar and cinnamon in water for 15 minutes. When the grain is transparent, remove from heat.',
        pt: 'Cozinhe a quinoa com açúcar e canela na água por 15 minutos. Quando o grão estiver transparente, retire do fogo.',
        qu: 'Kinwata asukarwan, canelawan yakupi 15 minutos wayk\'uykuy. Grano transparente kaptinchik, ninamanta apaykuy.'
      },
      {
        es: 'Batir los huevos y las pasas, incorporar a la mezcla de quinua. Mezclar bien.',
        en: 'Beat the eggs and raisins, add to the quinoa mixture. Mix well.',
        pt: 'Bata os ovos e as passas, adicione à mistura de quinoa. Misture bem.',
        qu: 'Runtuta, pasata maqllaykuy, kinwa mezclaman yapaykuy. Allin tinkuykuy.'
      },
      {
        es: 'Verter la mezcla en un molde engrasado.',
        en: 'Pour the mixture into a greased mold.',
        pt: 'Despeje a mistura em uma forma untada.',
        qu: 'Mezclata molde engrasadoman churaykuy.'
      },
      {
        es: 'Hornear por 30 a 35 minutos.',
        en: 'Bake for 30 to 35 minutes.',
        pt: 'Asse por 30 a 35 minutos.',
        qu: '30-35 minutos hornopi wayk\'uykuy.'
      },
      {
        es: 'Dejar enfriar y servir como postre, acompañado de salsa dulce si se desea.',
        en: 'Let cool and serve as dessert, accompanied by sweet sauce if desired.',
        pt: 'Deixe esfriar e sirva como sobremesa, acompanhado de calda doce se desejar.',
        qu: 'Chiriykuy, postre hina apaykuy, munasqachu salsa misk\'iwan.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=iR41woet72E&t=33s',
    videoCredit: 'Cocina Casera con Reyna',
    department: 'la_paz'
  },
  {
    id: 'refresco-de-mocochinchi',
    name: {
      es: 'Refresco de Mocochinchi',
      en: 'Mocochinchi Drink',
      pt: 'Refresco de Mocochinchi',
      qu: 'Mocochinchi upyana'
    },
    description: {
      es: 'Bebida tradicional paceña a base de durazno deshidratado, canela y clavo de olor, refrescante y dulce.',
      en: 'Traditional La Paz drink made with dried peach, cinnamon and cloves, refreshing and sweet.',
      pt: 'Bebida tradicional de La Paz feita com pêssego seco, canela e cravo, refrescante e doce.',
      qu: 'La Paz llaqtamanta upyana: durazno ch\'urukuy, canela, clavo, misk\'i, chiri.'
    },
    categoryId: 'Bebidas',
    defaultPortions: 6,
    image: '/images/Mocochinchi.jpg',
    ingredients: [
      { name: {es: 'Durazno deshidratado', en: 'Dried peach', pt: 'Pêssego seco', qu: 'Durazno ch\'urukuy'}, amount: 20, unit: 'unidades' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 6, unit: 'litros' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 2, unit: 'tazas' },
      { name: {es: 'Clavo de olor', en: 'Clove', pt: 'Cravo-da-índia', qu: 'Clavo'}, amount: 8, unit: 'unidades' },
      { name: {es: 'Canela en rama', en: 'Cinnamon stick', pt: 'Canela em pau', qu: 'Canela astilla'}, amount: 1, unit: 'ramita' }
    ],
    steps: [
      {
        es: 'La noche anterior, remojar los duraznos en 1 litro de agua. Al día siguiente, hervir con especias, canela y el resto del agua por 30-45 minutos.',
        en: 'The night before, soak the peaches in 1 liter of water. The next day, boil with spices, cinnamon and the rest of the water for 30-45 minutes.',
        pt: 'Na noite anterior, deixe os pêssegos de molho em 1 litro de água. No dia seguinte, ferva com especiarias, canela e o restante da água por 30-45 minutos.',
        qu: 'Tutaykama duraznota yakupi chinkaykuy. Qayna punchaw, especias, canela, yakuwan 30-45 minutos qhichuykuy.'
      },
      {
        es: 'Preparar caramelo con 1 taza de azúcar en una olla pequeña. Derretir y agregar 3 tazas de agua hirviendo, revolviendo hasta integrar.',
        en: 'Prepare caramel with 1 cup of sugar in a small pot. Melt and add 3 cups of boiling water, stirring until combined.',
        pt: 'Prepare caramelo com 1 xícara de açúcar em uma panela pequena. Derreta e adicione 3 xícaras de água fervente, mexendo até incorporar.',
        qu: 'Caramelota ruwakuy: huk taza asukar huchuy ollapi qhichuykuy, 3 taza yaku qhichuykuy, tinkuykuy.'
      },
      {
        es: 'Dejar enfriar ambas cocciones. Retirar los duraznos cocidos a una jarra y vaciar la mitad del caramelo. Diluir el resto del caramelo y azúcar en el agua hervida.',
        en: 'Let both mixtures cool. Remove the cooked peaches to a jar and pour in half the caramel. Dilute the rest of the caramel and sugar in the boiled water.',
        pt: 'Deixe ambas as misturas esfriarem. Retire os pêssegos cozidos para uma jarra e despeje metade do caramelo. Dilua o restante do caramelo e açúcar na água fervida.',
        qu: 'Huknin cocciones chiriykuy. Duraznota jaraman apaykuy, caramelota chawpi churaykuy. Qhipa caramelota, asukarta yakupi chinkaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=UXifcceJW1c',
    videoCredit: 'ELBA COCINA',
    department: 'la_paz'
  },
  {
    id: 'aloja-de-cebada',
    name: {
      es: 'Aloja de cebada',
      en: 'Barley Aloja',
      pt: 'Aloja de cevada',
      qu: 'Cebada Aloja'
    },
    description: {
      es: 'Bebida tradicional paceña refrescante y dulce, elaborada con cebada y maíz tostado, membrillo seco y especias aromáticas. Perfecta para días calurosos.',
      en: 'Traditional refreshing and sweet drink from La Paz, made with toasted barley and corn, dried quince and aromatic spices. Perfect for hot days.',
      pt: 'Bebida tradicional refrescante e doce de La Paz, feita com cevada e milho torrados, marmelo seco e especiarias aromáticas. Perfeita para dias quentes.',
      qu: 'La Paz llaqtamanta upyana chiri, misk\'i, cebada, sara tustasqa, membrillo ch\'aki, especias sumaq asnayuq. K\'aja p\'unchawkunapaq allin.'
    },
    categoryId: 'Bebidas',
    defaultPortions: 4,
    image: '/images/aloja.jpeg',
    ingredients: [
      { name: {es: 'Cebada tostada', en: 'Toasted barley', pt: 'Cevada torrada', qu: 'Cebada tustasqa'}, amount: 100, unit: 'g' },
      { name: {es: 'Maíz amarillo tostado', en: 'Toasted yellow corn', pt: 'Milho amarelo torrado', qu: 'Sara q\'illu tustasqa'}, amount: 100, unit: 'g' },
      { name: {es: 'Membrillo seco (cacha de membrillo)', en: 'Dried quince', pt: 'Marmelo seco', qu: 'Membrillo ch\'aki'}, amount: 100, unit: 'g' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 400, unit: 'g' },
      { name: {es: 'Agua para cocción', en: 'Water for cooking', pt: 'Água para cozimento', qu: 'Yaku wayk\'unapaq'}, amount: 2, unit: 'lt' },
      { name: {es: 'Agua fría para completar', en: 'Cold water to complete', pt: 'Água fria para completar', qu: 'Yaku chiri hunt\'anapaq'}, amount: 3, unit: 'lt' },
      { name: {es: 'Ramita de canela', en: 'Cinnamon stick', pt: 'Pau de canela', qu: 'Canela k\'aspi'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Clavos de olor', en: 'Cloves', pt: 'Cravos-da-índia', qu: 'Clavo'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Cáscara de naranja', en: 'Orange peel', pt: 'Casca de laranja', qu: 'Naranja q\'ara'}, amount: 1, unit: 'unidad' }
    ],
    steps: [
      {
        es: 'Tostar la cebada y el maíz en una sartén o comal hasta que estén dorados y aromáticos, removiendo constantemente para evitar que se quemen.',
        en: 'Toast the barley and corn in a pan or griddle until golden and aromatic, stirring constantly to prevent burning.',
        pt: 'Torre a cevada e o milho em uma frigideira até ficarem dourados e aromáticos, mexendo constantemente para evitar queimar.',
        qu: 'Cebada, sarata sartén ukupi tustaykuy q\'illu, sumaq asnayuq kama, sapa kuti kuyuchkaspa mana ruphachkunampaq.'
      },
      {
        es: 'En una olla grande, hervir la cebada y el maíz tostados en los 2 litros de agua junto con la cáscara de naranja, la ramita de canela y los clavos de olor.',
        en: 'In a large pot, boil the toasted barley and corn in 2 liters of water along with the orange peel, cinnamon stick and cloves.',
        pt: 'Em uma panela grande, ferva a cevada e o milho torrados em 2 litros de água junto com a casca de laranja, o pau de canela e os cravos.',
        qu: 'Hatun qiru ukupi, cebada, sara tustasqa iskay litru yakupi t\'impuchiy, naranja q\'ara, canela k\'aspi, clavo clavowanchiswan.'
      },
      {
        es: 'Cocinar a fuego medio-alto hasta que los granos revienten o se ablanden completamente (aproximadamente 45 minutos a 1 hora). Agregar el membrillo seco durante los últimos 20 minutos de cocción.',
        en: 'Cook over medium-high heat until the grains burst or soften completely (about 45 minutes to 1 hour). Add the dried quince during the last 20 minutes of cooking.',
        pt: 'Cozinhe em fogo médio-alto até que os grãos estourem ou amoleçam completamente (cerca de 45 minutos a 1 hora). Adicione o marmelo seco nos últimos 20 minutos de cozimento.',
        qu: 'Chawpi-hatun ninapi wayk\'uykuy granos p\'akikama utaq llamp\'ukama (45 minutos 1 urakama). Membrillo ch\'akita qhipa 20 minutos churaykuy.'
      },
      {
        es: 'Colar la mezcla con un colador fino para separar el líquido de los granos y especias. Desechar los sólidos.',
        en: 'Strain the mixture through a fine sieve to separate the liquid from the grains and spices. Discard the solids.',
        pt: 'Coe a mistura com uma peneira fina para separar o líquido dos grãos e especiarias. Descarte os sólidos.',
        qu: 'Mezcla coladorwan colayku, yakuta granomanta, especiasmanta t\'aqanapaq. Sólidos wikch\'uykuy.'
      },
      {
        es: 'Añadir los 3 litros de agua fría al líquido colado para completar la bebida y enfriarla.',
        en: 'Add 3 liters of cold water to the strained liquid to complete the drink and cool it down.',
        pt: 'Adicione 3 litros de água fria ao líquido coado para completar a bebida e esfriá-la.',
        qu: 'Kimsa litru yaku chiri colasqa yakuman yapaykuy, upyana hunt\'anapaq, chiriyachinapaqwan.'
      },
      {
        es: 'Disolver el azúcar en la bebida al gusto, mezclando bien hasta que se integre completamente.',
        en: 'Dissolve the sugar in the drink to taste, mixing well until completely integrated.',
        pt: 'Dissolva o açúcar na bebida a gosto, misturando bem até incorporar completamente.',
        qu: 'Asukar upyana ukupi chinkachiy munasqaykimanhina, sumaq tinkuykuy tukuy chinkakama.'
      },
      {
        es: 'Refrigerar la aloja por al menos 2-3 horas antes de servir. Servir bien fría en vasos o jarras.',
        en: 'Refrigerate the aloja for at least 2-3 hours before serving. Serve very cold in glasses or pitchers.',
        pt: 'Refrigere a aloja por pelo menos 2-3 horas antes de servir. Sirva bem gelada em copos ou jarras.',
        qu: 'Aloja chiriyachiy iskay-kimsa ura mana asnapa apanaykipaq. Ancha chiri vasokunapicha apaykuy.'
      }
    ],
    videoUrl: 'https://youtu.be/r5WB2_vNtso?si=3IL8ESgQSvncVo2C',
    department: 'la_paz'
  },
  {
    id: 'sopa-de-chipilo',
    name: {
      es: 'Sopa de Chipilo',
      en: 'Chipilo Soup',
      pt: 'Sopa de Chipilo',
      qu: 'Chipilo chupi'
    },
    description: {
      es: 'Sopa tradicional beniana a base de plátanos verdes, costilla de res y verduras. Especiosa, nutritiva y deliciosa.',
      en: 'Traditional Beni soup made with green plantains, beef ribs and vegetables. Spicy, nutritious and delicious.',
      pt: 'Sopa tradicional de Beni feita com bananas verdes, costela de boi e legumes. Picante, nutritiva e deliciosa.',
      qu: 'Beni llaqtamanta chupi: plátano verde, costilla, yuraq mikuy. Q\'illu, kawsaypaq, sumaq.'
    },
    categoryId: 'Sopas',
    defaultPortions: 3,
    image: '/images/SOPA DE CHIPILO.jpg',
    ingredients: [
      { name: {es: 'Plátanos verdes', en: 'Green plantains', pt: 'Bananas verdes', qu: 'Plátano q\'illu'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Costilla de res', en: 'Beef ribs', pt: 'Costela de boi', qu: 'Waka costilla'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Pimentón mediano', en: 'Medium bell pepper', pt: 'Pimentão médio', qu: 'Pimentón chawpi'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Zanahorias medianas', en: 'Medium carrots', pt: 'Cenouras médias', qu: 'Zanahoria chawpi'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Cebolla pequeña', en: 'Small onion', pt: 'Cebola pequena', qu: 'Sankalla huchuy'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Diente de ajo', en: 'Garlic clove', pt: 'Dente de alho', qu: 'Ayuq diente'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'litro' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharilla' }
    ],
    steps: [
      {
        es: 'Pelar las zanahorias y lavarlas bien.',
        en: 'Peel the carrots and wash them well.',
        pt: 'Descasque as cenouras e lave-as bem.',
        qu: 'Zanahoriata q\'araykuy, allin mayllaykuy.'
      },
      {
        es: 'Lavar el pimentón y cortarlo en 4 pedacitos en un recipiente.',
        en: 'Wash the bell pepper and cut it into 4 pieces in a container.',
        pt: 'Lave o pimentão e corte-o em 4 pedaços em um recipiente.',
        qu: 'Pimentón mayllaykuy, 4 t\'aqakuna huchuy ollapi t\'aqaykuy.'
      },
      {
        es: 'Pelar la papa y cortarla en cuatro pedacitos en un recipiente.',
        en: 'Peel the potato and cut it into four pieces in a container.',
        pt: 'Descasque a batata e corte-a em quatro pedaços em um recipiente.',
        qu: 'Papata q\'araykuy, 4 t\'aqakuna huchuy ollapi t\'aqaykuy.'
      },
      {
        es: 'Cortar la cebolla en dos pedazos, lavarla y pelar el diente de ajo.',
        en: 'Cut the onion into two pieces, wash it and peel the garlic clove.',
        pt: 'Corte a cebola em dois pedaços, lave-a e descasque o dente de alho.',
        qu: 'Sankallata iskay t\'aqakuna t\'aqaykuy, mayllaykuy, ayuq dienteta q\'araykuy.'
      },
      {
        es: 'En una olla presión colocar 1L de agua a calentar.',
        en: 'In a pressure cooker place 1L of water to heat.',
        pt: 'Em uma panela de pressão coloque 1L de água para aquecer.',
        qu: 'Olla presiónpi 1L yaku churaykuy qhichuykuy.'
      },
      {
        es: 'Cortar la carne en pedacitos.',
        en: 'Cut the meat into small pieces.',
        pt: 'Corte a carne em pedaços pequenos.',
        qu: 'Aychata huchuy t\'aqakuna t\'aqaykuy.'
      },
      {
        es: 'Agregar la carne a la olla e incorporar las zanahorias enteras, el pimentón, la cebolla, el diente de ajo y la papa.',
        en: 'Add the meat to the pot and incorporate the whole carrots, bell pepper, onion, garlic clove and potato.',
        pt: 'Adicione a carne à panela e incorpore as cenouras inteiras, pimentão, cebola, dente de alho e batata.',
        qu: 'Aychata ollaman churaykuy, zanahoria hunt\'a, pimentón, sankalla, ayuq diente, papata churaykuy.'
      },
      {
        es: 'Después de incorporar todos los ingredientes, tapar la olla para que hierva.',
        en: 'After incorporating all ingredients, cover the pot to boil.',
        pt: 'Após incorporar todos os ingredientes, tampe a panela para ferver.',
        qu: 'Llapan ingredientes churaykuy, ollata tapaykuy qhichuykuy.'
      },
      {
        es: 'Pelar el plátano y cortarlo en pedacitos largos finitos.',
        en: 'Peel the plantain and cut it into long thin pieces.',
        pt: 'Descasque a banana e corte-a em pedaços longos e finos.',
        qu: 'Plátanota q\'araykuy, suni huchuy t\'aqakuna t\'aqaykuy.'
      },
      {
        es: 'En un sartén colocar aceite y agregar el plátano ya cortado, dejar freír.',
        en: 'In a frying pan place oil and add the already cut plantain, let fry.',
        pt: 'Em uma frigideira coloque óleo e adicione a banana já cortada, deixe fritar.',
        qu: 'Sarténpi aciete churaykuy, plátano t\'aqasqata churaykuy, wayk\'uykuy.'
      },
      {
        es: 'Sacar el plátano ya cocido, ponerlo en un tacú y empezar a molerlo.',
        en: 'Remove the already cooked plantain, put it in a mortar and start grinding it.',
        pt: 'Retire a banana já cozida, coloque-a em um pilão e comece a moê-la.',
        qu: 'Plátano wayk\'usqata apaykuy, tacúman churaykuy, maqllaykuy.'
      },
      {
        es: 'Estando ya cocida la sopa, abrir la olla a presión y sacar las verduras y papa.',
        en: 'Once the soup is cooked, open the pressure cooker and remove the vegetables and potato.',
        pt: 'Estando a sopa já cozida, abra a panela de pressão e retire os legumes e batata.',
        qu: 'Chupi wayk\'usqan kaptin, olla presiónta kichaykuy, yuraq mikuy, papata apaykuy.'
      },
      {
        es: 'Incorporar las verduras y papa en una licuadora, agregar sal y licuar.',
        en: 'Incorporate the vegetables and potato in a blender, add salt and blend.',
        pt: 'Incorpore os legumes e batata em um liquidificador, adicione sal e bata.',
        qu: 'Yuraq mikuy, papata licuadoraman churaykuy, kachita churaykuy, licuaykuy.'
      },
      {
        es: 'Estando ya licuadas las verduras, agregarlas a la olla que tiene la sopa.',
        en: 'Once the vegetables are blended, add them to the pot that has the soup.',
        pt: 'Estando os legumes já batidos, adicione-os à panela que tem a sopa.',
        qu: 'Yuraq mikuy licuadas kaptin, ollaman churaykuy chupi kachkan.'
      },
      {
        es: 'Luego agregar la banana ya molida de a poco y revolviendo.',
        en: 'Then add the already ground plantain little by little while stirring.',
        pt: 'Depois adicione a banana já moída aos poucos e mexendo.',
        qu: 'Qhipa plátano maqllasqata huchuy huchuy churaykuy, tinkuykuy.'
      },
      {
        es: 'Proceder a servir la sopa en un plato y degustar.',
        en: 'Proceed to serve the soup in a plate and taste.',
        pt: 'Proceda a servir a sopa em um prato e degustar.',
        qu: 'Chupita plato man apaykuy, mikuykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=TtqVarFDD-c',
    videoCredit: 'ENCINTATE recetas de cocina',
    department: 'beni'
  },
  {
    id: 'sopa-de-platano-verde-con-pollo',
    name: {
      es: 'Sopa de Plátano Verde con Pollo',
      en: 'Green Plantain Soup with Chicken',
      pt: 'Sopa de Banana Verde com Frango',
      qu: 'Plátano Q\'illu Chupi Wallpa Aychawan'
    },
    description: {
      es: 'Sopa tradicional beniana a base de plátanos verdes rallados, pollo y arroz. Nutritiva, especiosa y deliciosa.',
      en: 'Traditional Beni soup made with grated green plantains, chicken and rice. Nutritious, spicy and delicious.',
      pt: 'Sopa tradicional de Beni feita com bananas verdes raladas, frango e arroz. Nutritiva, picante e deliciosa.',
      qu: 'Beni llaqtamanta chupi: plátano q\'illu rallado, wallpa aycha, arroz. Kawsaypaq, q\'illu, sumaq.'
    },
    categoryId: 'Sopas',
    defaultPortions: 3,
    image: '/images/Sopa de Platano.jpg',
    ingredients: [
      { name: {es: 'Cebollas', en: 'Onions', pt: 'Cebolas', qu: 'Sankalla'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Pimentón', en: 'Bell pepper', pt: 'Pimentão', qu: 'Pimentón'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Dientes de ajo', en: 'Garlic cloves', pt: 'Dentes de alho', qu: 'Ayuq dientes'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Plátanos verdes', en: 'Green plantains', pt: 'Bananas verdes', qu: 'Plátano q\'illu'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 0.5, unit: 'vaso' },
      { name: {es: 'Pollo', en: 'Chicken', pt: 'Frango', qu: 'Wallpa aycha'}, amount: 0.5, unit: 'unidad' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'gr' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 0.5, unit: 'gr' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 0.3, unit: 'gr' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 2, unit: 'litros' }
    ],
    steps: [
      {
        es: 'Picar la cebolla, pimentón y ajo en cuadros pequeños.',
        en: 'Chop the onion, bell pepper and garlic into small cubes.',
        pt: 'Pique a cebola, pimentão e alho em cubos pequenos.',
        qu: 'Sankalla, pimentón, ayuq dienteta huchuy cuadrokuna t\'aqaykuy.'
      },
      {
        es: 'Hervir agua en una olla mientras se preparan los ingredientes.',
        en: 'Boil water in a pot while preparing the ingredients.',
        pt: 'Ferva água em uma panela enquanto prepara os ingredientes.',
        qu: 'Yakuta ollapi qhichuykuy ingredientes ruwakuykama.'
      },
      {
        es: 'Rayar los plátanos verdes.',
        en: 'Grate the green plantains.',
        pt: 'Rale as bananas verdes.',
        qu: 'Plátano q\'illuta rallaykuy.'
      },
      {
        es: 'Cortar el pollo en cuadros medianos.',
        en: 'Cut the chicken into medium cubes.',
        pt: 'Corte o frango em cubos médios.',
        qu: 'Wallpa aychata chawpi cuadrokuna t\'aqaykuy.'
      },
      {
        es: 'Sazonar el pollo con sal, pimienta y comino al gusto.',
        en: 'Season the chicken with salt, pepper and cumin to taste.',
        pt: 'Tempere o frango com sal, pimenta e cominho a gosto.',
        qu: 'Wallpa aychata kachi, pimienta, cominowan sazonaykuy.'
      },
      {
        es: 'Mezclar bien todos los ingredientes.',
        en: 'Mix all ingredients well.',
        pt: 'Misture bem todos os ingredientes.',
        qu: 'Llapan ingredientes allin tinkuykuy.'
      },
      {
        es: 'En un sartén freír las piezas de pollo.',
        en: 'In a frying pan fry the chicken pieces.',
        pt: 'Em uma frigideira frite os pedaços de frango.',
        qu: 'Sarténpi wallpa aycha t\'aqakunata wayk\'uykuy.'
      },
      {
        es: 'Retirar el pollo y agregar en el mismo sartén la cebolla, pimentón y ajo.',
        en: 'Remove the chicken and add the onion, bell pepper and garlic to the same pan.',
        pt: 'Retire o frango e adicione na mesma frigideira a cebola, pimentão e alho.',
        qu: 'Wallpa aychata apaykuy, chay sarténpi sankalla, pimentón, ayuq dienteta churaykuy.'
      },
      {
        es: 'Batir de vez en cuando y luego retirarlo.',
        en: 'Stir occasionally and then remove.',
        pt: 'Mexa de vez em quando e depois retire.',
        qu: 'Wakinkama tinkuykuy, qhipa apaykuy.'
      },
      {
        es: 'Agregar el pollo a la olla con agua hirviendo. Dejarlo por 5 minutos.',
        en: 'Add the chicken to the pot with boiling water. Let it cook for 5 minutes.',
        pt: 'Adicione o frango à panela com água fervente. Deixe por 5 minutos.',
        qu: 'Wallpa aychata yaku qhichuy ollaman churaykuy. 5 minutos saqiykuy.'
      },
      {
        es: 'Agregar las verduras a la olla que está con el pollo y dejar hervir por 5 minutos.',
        en: 'Add the vegetables to the pot with the chicken and let boil for 5 minutes.',
        pt: 'Adicione os legumes à panela com o frango e deixe ferver por 5 minutos.',
        qu: 'Yuraq mikuyta wallpa aycha kachkan ollaman churaykuy, 5 minutos qhichuykuy.'
      },
      {
        es: 'Pasado el tiempo agregar el arroz y dejar cocer por unos minutos.',
        en: 'After the time, add the rice and let cook for a few minutes.',
        pt: 'Passado o tempo, adicione o arroz e deixe cozinhar por alguns minutos.',
        qu: 'Tiempo pasasqan qhipa arrozta churaykuy, wakinkama wayk\'uykuy.'
      },
      {
        es: 'Agregar sal, pimienta y comino al gusto.',
        en: 'Add salt, pepper and cumin to taste.',
        pt: 'Adicione sal, pimenta e cominho a gosto.',
        qu: 'Kachi, pimienta, cominota churaykuy.'
      },
      {
        es: 'Agregar los plátanos rallados a la olla.',
        en: 'Add the grated plantains to the pot.',
        pt: 'Adicione as bananas raladas à panela.',
        qu: 'Plátano rallado ollaman churaykuy.'
      },
      {
        es: 'Cocer hasta que el arroz ya esté cocido.',
        en: 'Cook until the rice is cooked.',
        pt: 'Cozinhe até o arroz estar cozido.',
        qu: 'Arroz wayk\'usqan kama wayk\'uykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=d4YJJrIoehg',
    videoCredit: 'Arcil Ponferrada',
    department: 'beni'
  },
  {
    id: 'fritanga',
    name: {
      es: 'Fritanga',
      en: 'Fritanga',
      pt: 'Fritanga',
      qu: 'Fritanga'
    },
    description: {
      es: 'Plato tradicional cochabambino de carne de cerdo frita con ají colorado, mote y papas. Especioso, sabroso y contundente.',
      en: 'Traditional Cochabamba dish of fried pork with red chili, hominy and potatoes. Spicy, flavorful and hearty.',
      pt: 'Prato tradicional de Cochabamba de carne de porco frita com pimenta vermelha, hominy e batatas. Picante, saboroso e substancial.',
      qu: 'Cochabamba llaqtamanta mikuy: chancho aycha frito, ají puka, mote, papa. Q\'illu, sumaq, hatun.'
    },
    categoryId: 'Segundos',
    defaultPortions: 4,
    image: '/images/Fritanga.jpg',
    ingredients: [
      { name: {es: 'Carne de cerdo', en: 'Pork meat', pt: 'Carne de porco', qu: 'Chancho aycha'}, amount: 1500, unit: 'g' },
      { name: {es: 'Papas blancas peladas', en: 'Peeled white potatoes', pt: 'Batatas brancas descascadas', qu: 'Papa yuraq q\'arasqa'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Mote cocido', en: 'Cooked hominy', pt: 'Hominy cozido', qu: 'Mote wayk\'usqa'}, amount: 900, unit: 'g' },
      { name: {es: 'Ají colorado molido', en: 'Ground red chili', pt: 'Pimenta vermelha moída', qu: 'Ají puka maqllasqa'}, amount: 134, unit: 'g' },
      { name: {es: 'Dientes de ajo', en: 'Garlic cloves', pt: 'Dentes de alho', qu: 'Ayuq dientes'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Hierba buena fresca', en: 'Fresh mint', pt: 'Hortelã fresca', qu: 'Hierba buena q\'ala'}, amount: 5, unit: 'g' },
      { name: {es: 'Pimienta negra molida', en: 'Ground black pepper', pt: 'Pimenta preta moída', qu: 'Pimienta yana maqllasqa'}, amount: 3, unit: 'g' },
      { name: {es: 'Comino molido', en: 'Ground cumin', pt: 'Cominho moído', qu: 'Comino maqllasqa'}, amount: 3, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 10, unit: 'g' },
      { name: {es: 'Ají no moto', en: 'Ají no moto', pt: 'Ají no moto', qu: 'Ají no moto'}, amount: 7, unit: 'g' },
      { name: {es: 'Agua caliente', en: 'Hot water', pt: 'Água quente', qu: 'Yaku qhichuy'}, amount: 1, unit: 'litro' },
      { name: {es: 'Aceite para freír', en: 'Oil for frying', pt: 'Óleo para fritar', qu: 'Aciete wayk\'uypaq'}, amount: 80, unit: 'ml' }
    ],
    steps: [
      {
        es: 'Corta la carne de cerdo en trozos medianos y lávalos bien. Colócala en una olla grande.',
        en: 'Cut the pork meat into medium pieces and wash them well. Place it in a large pot.',
        pt: 'Corte a carne de porco em pedaços médios e lave-os bem. Coloque-a em uma panela grande.',
        qu: 'Chancho aychata chawpi t\'aqakuna t\'aqaykuy, allin mayllaykuy. Hatun ollaman churaykuy.'
      },
      {
        es: 'Agrega el ají colorado molido, los ajos triturados, la hierba buena, el comino, la pimienta, el ají no moto y la sal. Añade 1 litro de agua caliente.',
        en: 'Add the ground red chili, crushed garlic, mint, cumin, pepper, ají no moto and salt. Add 1 liter of hot water.',
        pt: 'Adicione a pimenta vermelha moída, alho esmagado, hortelã, cominho, pimenta, ají no moto e sal. Adicione 1 litro de água quente.',
        qu: 'Ají puka maqllasqa, ayuq dientes maqllasqa, hierba buena, comino, pimienta, ají no moto, kachita churaykuy. 1 litro yaku qhichuy yapaykuy.'
      },
      {
        es: 'Cocina a fuego medio hasta que la carne esté cocida y tierna, aproximadamente 50 minutos. Luego separa la carne del caldo y resérvalos.',
        en: 'Cook over medium heat until the meat is cooked and tender, approximately 50 minutes. Then separate the meat from the broth and reserve them.',
        pt: 'Cozinhe em fogo médio até a carne estar cozida e macia, aproximadamente 50 minutos. Depois separe a carne do caldo e reserve-os.',
        qu: 'Chawpi ninapi wayk\'uykuy aycha wayk\'usqan kama, 50 minutos. Qhipa aychata caldoman rakiykuy, waqaychaykuy.'
      },
      {
        es: 'En una sartén grande, fríe los trozos de carne en su propia grasa o en aceite caliente hasta que queden bien dorados. Reserva.',
        en: 'In a large frying pan, fry the meat pieces in their own fat or hot oil until they are well browned. Reserve.',
        pt: 'Em uma frigideira grande, frite os pedaços de carne na própria gordura ou óleo quente até ficarem bem dourados. Reserve.',
        qu: 'Hatun sarténpi aycha t\'aqakunata wirachayninpi wayk\'uykuy q\'illu kaptin kama. Waqaychaykuy.'
      },
      {
        es: 'En otra olla, calienta un poco de aceite y sofríe una parte del ají colorado molido reservado por 5 minutos. Añade un cucharón del caldo y cocina hasta obtener una salsa espesa y brillante.',
        en: 'In another pot, heat a little oil and sauté a portion of the reserved ground red chili for 5 minutes. Add a ladle of broth and cook until you get a thick and bright sauce.',
        pt: 'Em outra panela, aqueça um pouco de óleo e refogue uma parte da pimenta vermelha moída reservada por 5 minutos. Adicione uma concha do caldo e cozinhe até obter um molho grosso e brilhante.',
        qu: 'Huk ollapi aciete qhichuykuy, ají puka maqllasqa waqaychasqata 5 minutos wayk\'uykuy. Caldo cucharón churaykuy, llamp\'u, q\'illu salsata ruwakuy.'
      },
      {
        es: 'Añade los trozos de cerdo fritos a la salsa y cocina a fuego lento durante 10 a 15 minutos para que se integren los sabores. Si la salsa queda muy espesa, puedes agregar un poco más del caldo.',
        en: 'Add the fried pork pieces to the sauce and cook over low heat for 10 to 15 minutes so the flavors integrate. If the sauce is too thick, you can add a little more broth.',
        pt: 'Adicione os pedaços de porco fritos ao molho e cozinhe em fogo baixo por 10 a 15 minutos para que os sabores se integrem. Se o molho ficar muito grosso, você pode adicionar um pouco mais do caldo.',
        qu: 'Chancho aycha frito salsaman churaykuy, huchuy ninapi 10-15 minutos wayk\'uykuy sabores tinkunanpaq. Salsa llamp\'u kaptin caldo yapaykuy.'
      },
      {
        es: 'Sirve caliente. Acompaña con el mote cocido y una papa cocida por persona.',
        en: 'Serve hot. Accompany with cooked hominy and a cooked potato per person.',
        pt: 'Sirva quente. Acompanhe com hominy cozido e uma batata cozida por pessoa.',
        qu: 'Qhichuy apaykuy. Mote wayk\'usqa, papa wayk\'usqa sapa runapaq apaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=SoxLABSmNeE&t=161s',
    videoCredit: 'Cocina Fácil Con Ruth',
    department: 'cochabamba'
  },
  {
    id: 'keperi-beniano',
    name: {
      es: 'Keperi Beniano',
      en: 'Beni Keperi',
      pt: 'Keperi Beniano',
      qu: 'Keperi Beniano'
    },
    description: {
      es: 'Plato tradicional beniano de costilla de res marinada en jugos cítricos y salsa soya, horneada y servida con arroz con queso y yuca. Sabroso y jugoso.',
      en: 'Traditional Beni dish of beef ribs marinated in citrus juices and soy sauce, baked and served with cheese rice and cassava. Flavorful and juicy.',
      pt: 'Prato tradicional de Beni de costela de boi marinada em sucos cítricos e molho de soja, assada e servida com arroz com queijo e mandioca. Saboroso e suculento.',
      qu: 'Beni llaqtamanta mikuy: waka costilla limón, naranja, soya marinado, horno, arroz queso, yuca. Sumaq, juq\'u.'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Keperi.jpg',
    ingredients: [
      { name: {es: 'Keperi (costilla de res)', en: 'Keperi (beef ribs)', pt: 'Keperi (costela de boi)', qu: 'Keperi (waka costilla)'}, amount: 2, unit: 'kg' },
      { name: {es: 'Jugo de limón', en: 'Lemon juice', pt: 'Suco de limão', qu: 'Limón juq\'u'}, amount: 1, unit: 'vaso' },
      { name: {es: 'Jugo de naranja', en: 'Orange juice', pt: 'Suco de laranja', qu: 'Naranja juq\'u'}, amount: 1, unit: 'vaso' },
      { name: {es: 'Salsa soya', en: 'Soy sauce', pt: 'Molho de soja', qu: 'Soya salsa'}, amount: 1, unit: 'vaso' },
      { name: {es: 'Dientes de ajo', en: 'Garlic cloves', pt: 'Dentes de alho', qu: 'Ayuq dientes'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Mostaza', en: 'Mustard', pt: 'Mostarda', qu: 'Mostaza'}, amount: 1, unit: 'cuchara' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1.44, unit: 'gr' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 1, unit: 'pizca' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 3, unit: 'tazas' },
      { name: {es: 'Queso', en: 'Cheese', pt: 'Queijo', qu: 'Queso'}, amount: 1, unit: 'kg' },
      { name: {es: 'Yuca', en: 'Cassava', pt: 'Mandioca', qu: 'Yuca'}, amount: 3, unit: 'kg' },
      { name: {es: 'Sal para guarnición', en: 'Salt for garnish', pt: 'Sal para guarnição', qu: 'Kachi apaypaq'}, amount: 10, unit: 'gr' },
      { name: {es: 'Aceite de oliva', en: 'Olive oil', pt: 'Azeite de oliva', qu: 'Oliva aciete'}, amount: 1, unit: 'chorrito' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Leche'}, amount: 1, unit: 'taza' }
    ],
    steps: [
      {
        es: 'Cortamos el keperi haciendo pequeños cortes por arriba y abajo para que así pueda absorber los demás condimentos.',
        en: 'We cut the keperi making small cuts on top and bottom so it can absorb the other seasonings.',
        pt: 'Cortamos o keperi fazendo pequenos cortes por cima e por baixo para que assim possa absorver os outros condimentos.',
        qu: 'Keperita hana, uray huchuy t\'aqakuna t\'aqaykuy huk condimentos chinkachinanpaq.'
      },
      {
        es: 'En un recipiente agregamos la salsa soya, el jugo de naranja, el jugo de limón y la mostaza.',
        en: 'In a container we add the soy sauce, orange juice, lemon juice and mustard.',
        pt: 'Em um recipiente adicionamos o molho de soja, suco de laranja, suco de limão e mostarda.',
        qu: 'Huk recipiente soya salsa, naranja juq\'u, limón juq\'u, mostazata churaykuy.'
      },
      {
        es: 'Raspamos 2 dientes de ajo y mezclamos con la carne y le agregamos la sal.',
        en: 'We grate 2 garlic cloves and mix with the meat and add salt.',
        pt: 'Ralamos 2 dentes de alho e misturamos com a carne e adicionamos sal.',
        qu: 'Iskay ayuq dienteta rallaykuy, aychawan tinkuykuy, kachita churaykuy.'
      },
      {
        es: 'Damos la vuelta la carne y colocamos salsa soya y la sal.',
        en: 'We turn the meat over and add soy sauce and salt.',
        pt: 'Viramos a carne e colocamos molho de soja e sal.',
        qu: 'Aychata muyuykuy, soya salsa, kachita churaykuy.'
      },
      {
        es: 'Colocamos un plástico encima para que pueda reposar mejor por 4 horas.',
        en: 'We place plastic on top so it can rest better for 4 hours.',
        pt: 'Colocamos um plástico por cima para que possa repousar melhor por 4 horas.',
        qu: 'Plástico hana churaykuy 4 horas allin saqinanpaq.'
      },
      {
        es: 'Llevamos al horno a cocer a 200 grados centígrados. Dentro de cada 30 minutos lo giramos del otro lado para que así pueda cocer bien.',
        en: 'We take it to the oven to cook at 200 degrees Celsius. Every 30 minutes we turn it to the other side so it can cook well.',
        pt: 'Levamos ao forno para cozinhar a 200 graus Celsius. A cada 30 minutos viramos para o outro lado para que assim possa cozinhar bem.',
        qu: 'Hornoman 200 grados centígrados wayk\'uypaq apaykuy. 30 minutos sapa muyuykuy huk ladoman allin wayk\'unanpaq.'
      },
      {
        es: 'En una olla colocamos el arroz y colocamos el agua, la sal y aceite de oliva y lo dejamos por unos 5 minutos a hervir.',
        en: 'In a pot we place the rice and add water, salt and olive oil and let it boil for about 5 minutes.',
        pt: 'Em uma panela colocamos o arroz e adicionamos água, sal e azeite de oliva e deixamos ferver por cerca de 5 minutos.',
        qu: 'Huk ollapi arroz churaykuy, yaku, kachi, oliva aciete churaykuy, 5 minutos qhichuykuy.'
      },
      {
        es: 'Pelamos la yuca, en un recipiente la cortamos en trozos medianos y la ponemos a hervir por unos 20 minutos.',
        en: 'We peel the cassava, cut it into medium pieces in a container and boil it for about 20 minutes.',
        pt: 'Descascamos a mandioca, em um recipiente cortamos em pedaços médios e fervemos por cerca de 20 minutos.',
        qu: 'Yucata q\'araykuy, huk recipiente chawpi t\'aqakuna t\'aqaykuy, 20 minutos qhichuykuy.'
      },
      {
        es: 'Estando el arroz ya hervido los 5 minutos, exprimimos el agua y le cambiamos de agua, colocamos agua fría y lo movemos para que no se prenda a la olla.',
        en: 'Once the rice has boiled for 5 minutes, we drain the water and change it, add cold water and stir so it doesn\'t stick to the pot.',
        pt: 'Estando o arroz já fervido por 5 minutos, escorremos a água e trocamos, colocamos água fria e mexemos para não grudar na panela.',
        qu: 'Arroz 5 minutos qhichusqan kaptin, yakuta apaykuy, huk yakuta churaykuy, chiri yaku churaykuy, ollaman mana k\'askinanpaq tinkuykuy.'
      },
      {
        es: 'Lo volvemos a exprimir el arroz.',
        en: 'We drain the rice again.',
        pt: 'Escorremos o arroz novamente.',
        qu: 'Arrozta yapaykuy yakuta apaykuy.'
      },
      {
        es: 'Sacamos el keperi y lo remojamos con su propio juguito y lo volvemos a colocar al horno por unos 40 minutos más.',
        en: 'We take out the keperi and baste it with its own juice and put it back in the oven for about 40 more minutes.',
        pt: 'Tiramos o keperi e regamos com seu próprio suco e colocamos de volta no forno por mais 40 minutos.',
        qu: 'Keperita apaykuy, juq\'unwan remojaykuy, hornoman yapaykuy 40 minutos.'
      },
      {
        es: 'Le agregamos la leche a nuestro arroz y el queso y lo mezclamos.',
        en: 'We add milk to our rice and cheese and mix it.',
        pt: 'Adicionamos leite ao nosso arroz e queijo e misturamos.',
        qu: 'Arrozman leche, quesota churaykuy, tinkuykuy.'
      },
      {
        es: 'Estando ya cocida la yuca y el keperi, servimos en un plato y degustamos del riquísimo plato.',
        en: 'Once the cassava and keperi are cooked, we serve on a plate and taste the delicious dish.',
        pt: 'Estando a mandioca e keperi já cozidos, servimos em um prato e degustamos o delicioso prato.',
        qu: 'Yuca, keperi wayk\'usqan kaptin, platoman apaykuy, sumaq mikuyta mikuykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=-NMFUXAPfaY',
    videoCredit: 'Sabores y Pasiones con Mery',
    department: 'beni'
  },
  {
    id: 'tripa-rellena',
    name: {
      es: 'Tripa Rellena',
      en: 'Stuffed Tripe',
      pt: 'Tripas Recheadas',
      qu: 'Tripa Hunt\'asqa'
    },
    description: {
      es: 'Plato tradicional beniano de tripa de res rellena con carne molida, arroz y verduras, cocida y frita. Sabroso y contundente.',
      en: 'Traditional Beni dish of beef tripe stuffed with ground meat, rice and vegetables, cooked and fried. Flavorful and hearty.',
      pt: 'Prato tradicional de Beni de tripas de boi recheadas com carne moída, arroz e legumes, cozidas e fritas. Saboroso e substancial.',
      qu: 'Beni llaqtamanta mikuy: waka tripa hunt\'asqa aycha molido, arroz, yuraq mikuy, wayk\'usqa, frito. Sumaq, hatun.'
    },
    categoryId: 'Segundos',
    defaultPortions: 4,
    image: '/images/Tripa rellena.jpg',
    ingredients: [
      { name: {es: 'Tripa de res cruda', en: 'Raw beef tripe', pt: 'Tripas de boi cruas', qu: 'Waka tripa q\'ala'}, amount: 200, unit: 'g' },
      { name: {es: 'Carne molida', en: 'Ground meat', pt: 'Carne moída', qu: 'Aycha molido'}, amount: 300, unit: 'g' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 160, unit: 'g' },
      { name: {es: 'Morrón', en: 'Bell pepper', pt: 'Pimentão', qu: 'Morrón'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Cebolla grande', en: 'Large onion', pt: 'Cebola grande', qu: 'Sankalla hatun'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 0.5, unit: 'g' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 0.15, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 0.9, unit: 'g' },
      { name: {es: 'Hierba buena', en: 'Mint', pt: 'Hortelã', qu: 'Hierba buena'}, amount: 1, unit: 'ramito' },
      { name: {es: 'Hoja de laurel', en: 'Bay leaf', pt: 'Folha de louro', qu: 'Laurel raphi'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Pimientas enteras', en: 'Whole peppercorns', pt: 'Pimentas inteiras', qu: 'Pimienta hunt\'a'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 500, unit: 'ml' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 2, unit: 'litros' },
      { name: {es: 'Hilo', en: 'Thread', pt: 'Linha', qu: 'Hilo'}, amount: 1, unit: 'rollo' }
    ],
    steps: [
      {
        es: 'En un recipiente cortamos el morrón y la cebolla en cuadritos pequeños.',
        en: 'In a container we cut the bell pepper and onion into small cubes.',
        pt: 'Em um recipiente cortamos o pimentão e a cebola em cubos pequenos.',
        qu: 'Huk recipiente morrón, sankallata huchuy cuadrokuna t\'aqaykuy.'
      },
      {
        es: 'Desmenuzamos las hojas de la hierba buena y la cortamos en pedazos pequeñitos.',
        en: 'We crumble the mint leaves and cut them into very small pieces.',
        pt: 'Desfiamos as folhas de hortelã e cortamos em pedaços bem pequenos.',
        qu: 'Hierba buena raphikunata t\'aqaykuy, huchuy t\'aqakuna t\'aqaykuy.'
      },
      {
        es: 'En un recipiente remojamos el arroz en agua por unos 30 minutos.',
        en: 'In a container we soak the rice in water for about 30 minutes.',
        pt: 'Em um recipiente deixamos o arroz de molho na água por cerca de 30 minutos.',
        qu: 'Huk recipiente arrozta yakupi 30 minutos chinkaykuy.'
      },
      {
        es: 'En un recipiente incorporamos todos los ingredientes obtenidos: carne molida, verduras picadas y especias.',
        en: 'In a container we incorporate all the obtained ingredients: ground meat, chopped vegetables and spices.',
        pt: 'Em um recipiente incorporamos todos os ingredientes obtidos: carne moída, legumes picados e especiarias.',
        qu: 'Huk recipiente llapan ingredientes churaykuy: aycha molido, yuraq mikuy t\'aqasqa, especias.'
      },
      {
        es: 'Incorporamos el arroz ya remojado al recipiente donde están los demás ingredientes y lo mezclamos bien.',
        en: 'We incorporate the already soaked rice to the container with the other ingredients and mix well.',
        pt: 'Incorporamos o arroz já de molho ao recipiente onde estão os outros ingredientes e misturamos bem.',
        qu: 'Arroz chinkasqata huk ingredientes kachkan recipiente churaykuy, allin tinkuykuy.'
      },
      {
        es: 'Rellenamos la tripa con la ayuda de un embudo, introduciendo la mezcla poco a poco.',
        en: 'We stuff the tripe with the help of a funnel, introducing the mixture little by little.',
        pt: 'Recheamos as tripas com a ajuda de um funil, introduzindo a mistura aos poucos.',
        qu: 'Embudo yanapaywan tripata hunt\'aykuy, mezcla huchuy huchuy churaykuy.'
      },
      {
        es: 'Amarramos en las orillas de la tripa con un hilo para que así no se salga el relleno.',
        en: 'We tie the edges of the tripe with thread so the filling doesn\'t come out.',
        pt: 'Amarramos nas bordas das tripas com linha para que assim o recheio não saia.',
        qu: 'Tripapa k\'uchunkunata hilowan wataykuy hunt\'asqa mana lluqsinanpaq.'
      },
      {
        es: 'En una olla colocamos agua a hervir con el laurel, la hierba buena y las pimientas por unos 5 minutos.',
        en: 'In a pot we place water to boil with bay leaf, mint and peppercorns for about 5 minutes.',
        pt: 'Em uma panela colocamos água para ferver com louro, hortelã e pimentas por cerca de 5 minutos.',
        qu: 'Huk ollapi yaku churaykuy laurel, hierba buena, pimienta 5 minutos qhichunanpaq.'
      },
      {
        es: 'Estando ya caliente el agua, incorporamos la tripa a hervir por unos 50 minutos hasta que esté cocida.',
        en: 'Once the water is hot, we add the tripe to boil for about 50 minutes until cooked.',
        pt: 'Estando a água já quente, incorporamos as tripas para ferver por cerca de 50 minutos até cozinhar.',
        qu: 'Yaku qhichusqan kaptin, tripata churaykuy 50 minutos wayk\'usqan kama qhichuykuy.'
      },
      {
        es: 'Estando la tripa ya cocida, la sacamos en un plato y la dejamos enfriar un poco.',
        en: 'Once the tripe is cooked, we take it out on a plate and let it cool a little.',
        pt: 'Estando as tripas já cozidas, tiramos em um prato e deixamos esfriar um pouco.',
        qu: 'Tripa wayk\'usqan kaptin, platoman apaykuy, chiriykuy.'
      },
      {
        es: 'Colocamos el aceite en un sartén y dejamos unos minutos a que caliente el aceite.',
        en: 'We place the oil in a frying pan and let it heat for a few minutes.',
        pt: 'Colocamos o óleo em uma frigideira e deixamos alguns minutos para aquecer.',
        qu: 'Sarténpi aciete churaykuy, wakinkama qhichunanpaq saqiykuy.'
      },
      {
        es: 'Incorporamos las tripas rellenas al aceite caliente y las freímos hasta que queden doradas y crujientes.',
        en: 'We add the stuffed tripe to the hot oil and fry until golden and crispy.',
        pt: 'Incorporamos as tripas recheadas ao óleo quente e fritamos até ficarem douradas e crocantes.',
        qu: 'Tripa hunt\'asqata aciete qhichuy churaykuy, q\'illu, crujiente kaptin wayk\'uykuy.'
      },
      {
        es: 'Servimos caliente y disfrutamos de este delicioso plato tradicional beniano.',
        en: 'We serve hot and enjoy this delicious traditional Beni dish.',
        pt: 'Servimos quente e desfrutamos deste delicioso prato tradicional de Beni.',
        qu: 'Qhichuy apaykuy, kay sumaq Beni llaqtamanta mikuyta disfrutaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=xbHU7PdJ1wQ',
    videoCredit: 'Ana Maria Rivas Serrudo',
    department: 'beni'
  },
  {
    id: 'payuje',
    name: {
      es: 'Payuje',
      en: 'Payuje',
      pt: 'Payuje',
      qu: 'Payuje'
    },
    description: {
      es: 'Postre tradicional beniano de plátanos maduros cocidos en agua con clavo de olor, canela y azúcar, servido con leche fría. Dulce y aromático.',
      en: 'Traditional Beni dessert of ripe plantains cooked in water with cloves, cinnamon and sugar, served with cold milk. Sweet and aromatic.',
      pt: 'Sobremesa tradicional de Beni de bananas maduras cozidas em água com cravo, canela e açúcar, servida com leite frio. Doce e aromática.',
      qu: 'Beni llaqtamanta postre: plátano maduro yaku clavo, canela, asukarwan wayk\'usqa, leche chiriwan. Misk\'i, sumaq.'
    },
    categoryId: 'postres',
    defaultPortions: 2,
    image: '/images/Payuje.jpg',
    ingredients: [
      { name: {es: 'Clavos de olor', en: 'Cloves', pt: 'Cravos-da-índia', qu: 'Clavo'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 60, unit: 'g' },
      { name: {es: 'Ramas de canela', en: 'Cinnamon sticks', pt: 'Paus de canela', qu: 'Canela astilla'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Leche'}, amount: 500, unit: 'ml' },
      { name: {es: 'Plátanos maduros', en: 'Ripe plantains', pt: 'Bananas maduras', qu: 'Plátano maduro'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'litro' },
      { name: {es: 'Canela molida', en: 'Ground cinnamon', pt: 'Canela em pó', qu: 'Canela molida'}, amount: 1, unit: 'cucharada' }
    ],
    steps: [
      {
        es: 'En un recipiente cortamos los plátanos en rodajas pequeñas.',
        en: 'In a container we cut the plantains into small slices.',
        pt: 'Em um recipiente cortamos as bananas em rodelas pequenas.',
        qu: 'Huk recipiente plátanota huchuy rodajakuna t\'aqaykuy.'
      },
      {
        es: 'En una olla incorporamos los plátanos cortados y agregamos agua hasta que los plátanos estén semi cubiertos.',
        en: 'In a pot we add the cut plantains and add water until the plantains are semi-covered.',
        pt: 'Em uma panela incorporamos as bananas cortadas e adicionamos água até as bananas ficarem semi-cobertas.',
        qu: 'Huk ollapi plátano t\'aqasqata churaykuy, yakuta churaykuy plátano semi-cubierto kaptin kama.'
      },
      {
        es: 'Incorporamos el clavo de olor, la canela y el azúcar y lo ponemos a hervir a fuego lento por unos 30 minutos.',
        en: 'We add the cloves, cinnamon and sugar and bring to a boil over low heat for about 30 minutes.',
        pt: 'Incorporamos o cravo, canela e açúcar e deixamos ferver em fogo baixo por cerca de 30 minutos.',
        qu: 'Clavo, canela, asukarta churaykuy, huchuy ninapi 30 minutos qhichuykuy.'
      },
      {
        es: 'Revisamos constantemente hasta que los plátanos se deshagan y se forme una mezcla espesa.',
        en: 'We check constantly until the plantains break down and form a thick mixture.',
        pt: 'Verificamos constantemente até as bananas se desfazerem e formar uma mistura grossa.',
        qu: 'Wakinkama qhawaykuy plátano t\'aqakuna p\'akiykama, llamp\'u mezcla ruwakuykama.'
      },
      {
        es: 'Retiramos del fuego y dejamos enfriar completamente.',
        en: 'We remove from heat and let cool completely.',
        pt: 'Retiramos do fogo e deixamos esfriar completamente.',
        qu: 'Ninamanta apaykuy, hunt\'a chiriykuy.'
      },
      {
        es: 'Colocamos en un recipiente y le agregamos la leche fría y espolvoreamos con canela molida por encima.',
        en: 'We place in a container and add cold milk and sprinkle with ground cinnamon on top.',
        pt: 'Colocamos em um recipiente e adicionamos leite frio e polvilhamos com canela em pó por cima.',
        qu: 'Huk recipiente churaykuy, leche chiri churaykuy, canela molida hana espolvoreaykuy.'
      },
      {
        es: 'Procedemos a degustar del riquísimo postre tradicional beniano.',
        en: 'We proceed to taste the delicious traditional Beni dessert.',
        pt: 'Procedemos a degustar a deliciosa sobremesa tradicional de Beni.',
        qu: 'Kay sumaq Beni llaqtamanta postreta mikuykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=iZI3_f2J-Gg',
    videoCredit: 'A Todo Sabor',
    department: 'beni'
  },
  {
    id: 'masaco-de-platano',
    name: {
      es: 'Masaco de Plátano',
      en: 'Plantain Masaco',
      pt: 'Masaco de Banana',
      qu: 'Plátano Masaco'
    },
    description: {
      es: 'Plato tradicional beniano de plátano verde frito y machacado con carne de ternera y queso. Sabroso, contundente y delicioso.',
      en: 'Traditional Beni dish of fried and mashed green plantain with beef and cheese. Flavorful, hearty and delicious.',
      pt: 'Prato tradicional de Beni de banana verde frita e amassada com carne de vitela e queijo. Saboroso, substancial e delicioso.',
      qu: 'Beni llaqtamanta mikuy: plátano q\'illu frito, maqllasqa, ternera aycha, queso. Sumaq, hatun, misk\'i.'
    },
    categoryId: 'Segundos',
    defaultPortions: 3,
    image: '/images/MASACO DE PLÁTANO.jpg',
    ingredients: [
      { name: {es: 'Plátano verde', en: 'Green plantain', pt: 'Banana verde', qu: 'Plátano q\'illu'}, amount: 1.5, unit: 'kg' },
      { name: {es: 'Carne de ternera', en: 'Beef', pt: 'Carne de vitela', qu: 'Ternera aycha'}, amount: 500, unit: 'g' },
      { name: {es: 'Queso', en: 'Cheese', pt: 'Queijo', qu: 'Queso'}, amount: 500, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 2.5, unit: 'g' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 500, unit: 'ml' },
      { name: {es: 'Papel absorbente', en: 'Paper towels', pt: 'Papel absorvente', qu: 'Papel absorbente'}, amount: 1, unit: 'rollo' }
    ],
    steps: [
      {
        es: 'Cortamos las puntas del plátano para así poder pelarlos fácilmente.',
        en: 'We cut the tips of the plantain so we can peel them easily.',
        pt: 'Cortamos as pontas da banana para assim poder descascá-las facilmente.',
        qu: 'Plátanopa puntakunata t\'aqaykuy q\'araykuy atiykuy.'
      },
      {
        es: 'Una vez obtenidos los plátanos pelados, los cortamos en rodajas pequeñas.',
        en: 'Once we have the peeled plantains, we cut them into small slices.',
        pt: 'Uma vez obtidas as bananas descascadas, cortamos em rodelas pequenas.',
        qu: 'Plátano q\'arasqa kaptin, huchuy rodajakuna t\'aqaykuy.'
      },
      {
        es: 'El queso lo cortamos en cubitos pequeños.',
        en: 'We cut the cheese into small cubes.',
        pt: 'O queijo cortamos em cubinhos pequenos.',
        qu: 'Quesota huchuy cubokuna t\'aqaykuy.'
      },
      {
        es: 'Cortamos la carne en cuadros pequeños y le agregamos la sal y mezclamos.',
        en: 'We cut the meat into small squares and add salt and mix.',
        pt: 'Cortamos a carne em quadrados pequenos e adicionamos sal e misturamos.',
        qu: 'Aychata huchuy cuadrokuna t\'aqaykuy, kachita churaykuy, tinkuykuy.'
      },
      {
        es: 'En un sartén colocamos el aceite a calentar 2 minutos y luego incorporamos la carne y dejamos freír durante unos 10 minutos.',
        en: 'In a frying pan we heat the oil for 2 minutes and then add the meat and let it fry for about 10 minutes.',
        pt: 'Em uma frigideira colocamos o óleo para aquecer por 2 minutos e depois incorporamos a carne e deixamos fritar por cerca de 10 minutos.',
        qu: 'Sarténpi aciete 2 minutos qhichuykuy, qhipa aychata churaykuy 10 minutos wayk\'uykuy.'
      },
      {
        es: 'Pasado el tiempo revolvemos la carne para que así pueda cocer bien y dejamos por unos 8 minutos más.',
        en: 'After the time we stir the meat so it can cook well and let it cook for about 8 more minutes.',
        pt: 'Passado o tempo mexemos a carne para que assim possa cozinhar bem e deixamos por mais 8 minutos.',
        qu: 'Tiempo pasasqan aychata tinkuykuy allin wayk\'unanpaq, 8 minutos yapaykuy.'
      },
      {
        es: 'Retiramos la carne cocida del sartén y la ponemos en un recipiente con papel absorbente.',
        en: 'We remove the cooked meat from the pan and place it in a container with paper towels.',
        pt: 'Retiramos a carne cozida da frigideira e colocamos em um recipiente com papel absorvente.',
        qu: 'Aycha wayk\'usqata sarténmanta apaykuy, papel absorbente kachkan recipiente churaykuy.'
      },
      {
        es: 'En el mismo aceite donde se frió la carne, freímos el plátano durante 10 minutos.',
        en: 'In the same oil where the meat was fried, we fry the plantain for 10 minutes.',
        pt: 'No mesmo óleo onde a carne foi frita, fritamos a banana por 10 minutos.',
        qu: 'Chay aciete aycha wayk\'usqa kachkan, plátanota 10 minutos wayk\'uykuy.'
      },
      {
        es: 'Una vez pasado el tiempo revolvemos el plátano y dejamos cocer por unos 10 minutos más.',
        en: 'Once the time has passed we stir the plantain and let it cook for about 10 more minutes.',
        pt: 'Uma vez passado o tempo mexemos a banana e deixamos cozinhar por mais 10 minutos.',
        qu: 'Tiempo pasasqan plátanota tinkuykuy, 10 minutos yapaykuy.'
      },
      {
        es: 'Retiramos el plátano frito y lo colocamos en un recipiente con papel absorbente.',
        en: 'We remove the fried plantain and place it in a container with paper towels.',
        pt: 'Retiramos a banana frita e colocamos em um recipiente com papel absorvente.',
        qu: 'Plátano frito apaykuy, papel absorbente kachkan recipiente churaykuy.'
      },
      {
        es: 'La carne que teníamos frita la colocamos en un tacú y comenzamos a machacar.',
        en: 'We place the fried meat in a mortar and begin to pound it.',
        pt: 'A carne que tínhamos frita colocamos em um pilão e começamos a socar.',
        qu: 'Aycha frito tacúman churaykuy, maqllaykuy.'
      },
      {
        es: 'Agregamos el plátano frito y le colocamos sal y comenzamos a machacar hasta que se deshaga el plátano.',
        en: 'We add the fried plantain and add salt and begin to pound until the plantain breaks down.',
        pt: 'Adicionamos a banana frita e colocamos sal e começamos a socar até a banana se desfazer.',
        qu: 'Plátano frito churaykuy, kachita churaykuy, plátano p\'akiykama maqllaykuy.'
      },
      {
        es: 'Incorporamos un poco de aceite, lo removemos bien y seguimos machacando.',
        en: 'We add a little oil, mix it well and continue pounding.',
        pt: 'Incorporamos um pouco de óleo, mexemos bem e continuamos socando.',
        qu: 'Huchuy aciete churaykuy, allin tinkuykuy, maqllaykuy.'
      },
      {
        es: 'Incorporamos el queso y seguimos machacando hasta que se deshaga completamente.',
        en: 'We add the cheese and continue pounding until it completely breaks down.',
        pt: 'Incorporamos o queijo e continuamos socando até se desfazer completamente.',
        qu: 'Quesota churaykuy, hunt\'a p\'akiykama maqllaykuy.'
      },
      {
        es: 'Una vez obtenido el masaco, procedemos a degustar del delicioso plato tradicional beniano.',
        en: 'Once we have the masaco, we proceed to taste the delicious traditional Beni dish.',
        pt: 'Uma vez obtido o masaco, procedemos a degustar o delicioso prato tradicional de Beni.',
        qu: 'Masaco ruwasqan kaptin, kay sumaq Beni llaqtamanta mikuyta mikuykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=K-v1XRtoLrY',
    videoCredit: 'Cocinando Con CheKing',
    department: 'beni'
  },
  {
    id: 'sopa-tapada',
    name: {
      es: 'Sopa Tapada',
      en: 'Covered Soup',
      pt: 'Sopa Coberta',
      qu: 'Chupi Tapasqa'
    },
    description: {
      es: 'Plato tradicional cruceño de relleno de charque con arroz y plátanos, cubierto con masa de harina horneada. Sabroso y contundente.',
      en: 'Traditional Santa Cruz dish of charque filling with rice and plantains, covered with baked flour dough. Flavorful and hearty.',
      pt: 'Prato tradicional de Santa Cruz de recheio de charque com arroz e bananas, coberto com massa de farinha assada. Saboroso e substancial.',
      qu: 'Santa Cruz llaqtamanta mikuy: charque hunt\'asqa arroz, plátanowan, harina masa tapasqa horno. Sumaq, hatun.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/SopaTapada.png',
    ingredients: [
      { name: {es: 'Charque o carne', en: 'Charque or meat', pt: 'Charque ou carne', qu: 'Charque o aycha'}, amount: 500, unit: 'g' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 1.5, unit: 'tazas' },
      { name: {es: 'Plátano maduro', en: 'Ripe plantain', pt: 'Banana madura', qu: 'Plátano maduro'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'unidad grande' },
      { name: {es: 'Ajo molido', en: 'Ground garlic', pt: 'Alho moído', qu: 'Ayuq molido'}, amount: 3, unit: 'dientes' },
      { name: {es: 'Tomate', en: 'Tomato', pt: 'Tomate', qu: 'Tomate'}, amount: 2, unit: 'medianos' },
      { name: {es: 'Pimentón rojo picado', en: 'Chopped red bell pepper', pt: 'Pimentão vermelho picado', qu: 'Pimentón puka t\'aqasqa'}, amount: 0.5, unit: 'unidad' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Perejil picado', en: 'Chopped parsley', pt: 'Salsa picada', qu: 'Perejil t\'aqasqa'}, amount: 1, unit: 'ramita' },
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigo harina'}, amount: 2, unit: 'tazas' },
      { name: {es: 'Manteca o margarina', en: 'Butter or margarine', pt: 'Manteiga ou margarina', qu: 'Manteca o margarina'}, amount: 3, unit: 'cucharadas' },
      { name: {es: 'Sal para masa', en: 'Salt for dough', pt: 'Sal para massa', qu: 'Kachi masa'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Agua tibia', en: 'Warm water', pt: 'Água morna', qu: 'Yaku tibio'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Yema de huevo', en: 'Egg yolk', pt: 'Gema de ovo', qu: 'Runtu yema'}, amount: 1, unit: 'unidad' }
    ],
    steps: [
      {
        es: 'Preparar el relleno: Sofríe en aceite la cebolla, ajo, tomate y pimentón por unos 5 minutos.',
        en: 'Prepare the filling: Sauté onion, garlic, tomato and bell pepper in oil for about 5 minutes.',
        pt: 'Prepare o recheio: Refogue cebola, alho, tomate e pimentão no óleo por cerca de 5 minutos.',
        qu: 'Hunt\'asqata ruwakuy: Sankalla, ayuq, tomate, pimentón aciete 5 minutos wayk\'uykuy.'
      },
      {
        es: 'Agrega el charque o carne cocida y picada.',
        en: 'Add the cooked and chopped charque or meat.',
        pt: 'Adicione o charque ou carne cozida e picada.',
        qu: 'Charque o aycha wayk\'usqa, t\'aqasqata churaykuy.'
      },
      {
        es: 'Incorpora el arroz cocido y mezcla bien.',
        en: 'Incorporate the cooked rice and mix well.',
        pt: 'Incorpore o arroz cozido e misture bem.',
        qu: 'Arroz wayk\'usqata churaykuy, allin tinkuykuy.'
      },
      {
        es: 'Añade el plátano maduro frito en rodajas y los huevos duros picados.',
        en: 'Add the fried ripe plantain slices and chopped hard-boiled eggs.',
        pt: 'Adicione as rodelas de banana madura frita e os ovos cozidos picados.',
        qu: 'Plátano maduro frito rodajakuna, runtu wayk\'usqa t\'aqasqata churaykuy.'
      },
      {
        es: 'Salpimienta al gusto, añade comino y perejil. Reserva.',
        en: 'Season with salt and pepper to taste, add cumin and parsley. Reserve.',
        pt: 'Tempere com sal e pimenta a gosto, adicione cominho e salsa. Reserve.',
        qu: 'Kachi, pimienta churaykuy, comino, perejil churaykuy. Waqaychaykuy.'
      },
      {
        es: 'Preparar la masa: En un bol, mezcla la harina con sal y la manteca derretida.',
        en: 'Prepare the dough: In a bowl, mix the flour with salt and melted butter.',
        pt: 'Prepare a massa: Em uma tigela, misture a farinha com sal e manteiga derretida.',
        qu: 'Masa ruwakuy: Huk bol harina, kachi, manteca derretida tinkuykuy.'
      },
      {
        es: 'Agrega agua tibia poco a poco hasta formar una masa suave y manejable.',
        en: 'Add warm water little by little until you form a soft and manageable dough.',
        pt: 'Adicione água morna aos poucos até formar uma massa macia e manejável.',
        qu: 'Yaku tibio huchuy huchuy churaykuy masa suave, manejable ruwakuykama.'
      },
      {
        es: 'Amasa unos minutos, cubre con un paño y deja reposar 15 minutos.',
        en: 'Knead for a few minutes, cover with a cloth and let rest for 15 minutes.',
        pt: 'Sove por alguns minutos, cubra com um pano e deixe repousar por 15 minutos.',
        qu: 'Wakinkama amasaykuy, paño tapaykuy, 15 minutos saqiykuy.'
      },
      {
        es: 'Armar la sopa tapada: Engrasa una fuente para horno (profunda).',
        en: 'Assemble the covered soup: Grease a deep baking dish.',
        pt: 'Montar a sopa coberta: Unte uma forma para forno (profunda).',
        qu: 'Chupi tapasqa ruwakuy: Horno fuente engrasaykuy (hatun).'
      },
      {
        es: 'Coloca el relleno caliente dentro de la fuente.',
        en: 'Place the hot filling inside the dish.',
        pt: 'Coloque o recheio quente dentro da forma.',
        qu: 'Hunt\'asqa qhichuy fuenteman churaykuy.'
      },
      {
        es: 'Estira la masa con un rodillo hasta formar una lámina fina.',
        en: 'Roll out the dough with a rolling pin until you form a thin sheet.',
        pt: 'Estique a massa com um rolo até formar uma folha fina.',
        qu: 'Rodillo yanapaywan masata estiraykuy lámina fina ruwakuykama.'
      },
      {
        es: 'Cubre el relleno con la masa como si fuera una "tapa".',
        en: 'Cover the filling with the dough as if it were a "lid".',
        pt: 'Cubra o recheio com a massa como se fosse uma "tampa".',
        qu: 'Hunt\'asqata masa tapaykuy "tapa" hinata.'
      },
      {
        es: 'Haz pequeños cortes en la masa para que respire y barniza con yema de huevo.',
        en: 'Make small cuts in the dough so it can breathe and brush with egg yolk.',
        pt: 'Faça pequenos cortes na massa para que respire e pincele com gema de ovo.',
        qu: 'Masa huchuy t\'aqakuna t\'aqaykuy respirananpaq, runtu yema barnizaykuy.'
      },
      {
        es: 'Horneado: Lleva al horno precalentado a 180°C por 25 a 30 minutos, o hasta que la masa esté dorada.',
        en: 'Baking: Take to preheated oven at 180°C for 25 to 30 minutes, or until the dough is golden.',
        pt: 'Assamento: Leve ao forno pré-aquecido a 180°C por 25 a 30 minutos, ou até a massa estar dourada.',
        qu: 'Horno: 180°C horno precalentado 25-30 minutos apaykuy, masa q\'illu kaptin kama.'
      },
      {
        es: 'Servir: Se sirve caliente, cortando porciones como si fuera una lasaña.',
        en: 'Serve: Serve hot, cutting portions as if it were lasagna.',
        pt: 'Servir: Sirva quente, cortando porções como se fosse lasanha.',
        qu: 'Apaykuy: Qhichuy apaykuy, lasaña hinata porciones t\'aqaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=yoc373HvfP8&t=123s',
    videoCredit: 'Delicias de Chachi',
    department: 'santa_cruz'
  },
  {
    id: 'sopa-de-yuca',
    name: {
      es: 'Sopa de Yuca',
      en: 'Cassava Soup',
      pt: 'Sopa de Mandioca',
      qu: 'Yuca Chupi'
    },
    description: {
      es: 'Sopa tradicional cruceña de yuca con carne de res o charque, espesada naturalmente y aromatizada con especias. Nutritiva y reconfortante.',
      en: 'Traditional Santa Cruz soup of cassava with beef or charque, naturally thickened and flavored with spices. Nutritious and comforting.',
      pt: 'Sopa tradicional de Santa Cruz de mandioca com carne de boi ou charque, naturalmente engrossada e aromatizada com especiarias. Nutritiva e reconfortante.',
      qu: 'Santa Cruz llaqtamanta chupi: yuca waka aycha o charquewan, natural llamp\'u, especias aromático. Kawsaypaq, sumaq.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/SopaYuca.jpg',
    ingredients: [
      { name: {es: 'Yuca', en: 'Cassava', pt: 'Mandioca', qu: 'Yuca'}, amount: 800, unit: 'g' },
      { name: {es: 'Carne de res o charque', en: 'Beef or charque', pt: 'Carne de boi ou charque', qu: 'Waka aycha o charque'}, amount: 500, unit: 'g' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'unidad grande' },
      { name: {es: 'Ajo molido', en: 'Ground garlic', pt: 'Alho moído', qu: 'Ayuq molido'}, amount: 3, unit: 'dientes' },
      { name: {es: 'Pimentón rojo', en: 'Red bell pepper', pt: 'Pimentão vermelho', qu: 'Pimentón puka'}, amount: 0.5, unit: 'unidad' },
      { name: {es: 'Tomate', en: 'Tomato', pt: 'Tomate', qu: 'Tomate'}, amount: 1, unit: 'unidad mediana' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Pimienta negra', en: 'Black pepper', pt: 'Pimenta preta', qu: 'Pimienta yana'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Orégano seco', en: 'Dried oregano', pt: 'Orégano seco', qu: 'Orégano ch\'urukuy'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 2.5, unit: 'litros' },
      { name: {es: 'Cebollita verde o perejil picado', en: 'Green onion or chopped parsley', pt: 'Cebolinha ou salsa picada', qu: 'Cebollita verde o perejil t\'aqasqa'}, amount: 2, unit: 'ramitas' }
    ],
    steps: [
      {
        es: 'Hervir la carne: En una olla grande, hierve los 2.5 litros de agua con la carne o charque cortado en trozos y un poco de sal. Cocina por 45 minutos hasta que esté suave.',
        en: 'Boil the meat: In a large pot, boil 2.5 liters of water with the meat or charque cut into pieces and a little salt. Cook for 45 minutes until tender.',
        pt: 'Ferva a carne: Em uma panela grande, ferva 2.5 litros de água com a carne ou charque cortado em pedaços e um pouco de sal. Cozinhe por 45 minutos até ficar macia.',
        qu: 'Aychata qhichuykuy: Hatun ollapi 2.5 litro yaku aycha o charque t\'aqasqa, huchuy kachi churaykuy. 45 minutos wayk\'uykuy llamp\'u kaptin kama.'
      },
      {
        es: 'Agregar la yuca: Incorpora la yuca pelada y cortada en trozos medianos. Cocina por 20-25 minutos, hasta que esté bien cocida y empiece a deshacerse ligeramente.',
        en: 'Add the cassava: Incorporate the peeled and cut cassava into medium pieces. Cook for 20-25 minutes, until well cooked and starts to break down slightly.',
        pt: 'Adicione a mandioca: Incorpore a mandioca descascada e cortada em pedaços médios. Cozinhe por 20-25 minutos, até ficar bem cozida e começar a se desfazer levemente.',
        qu: 'Yucata churaykuy: Yuca q\'arasqa, chawpi t\'aqakuna churaykuy. 20-25 minutos wayk\'uykuy allin wayk\'usqa, huchuy p\'akiykama.'
      },
      {
        es: 'Preparar el ahogado (sofrito): En una sartén, calienta el aceite. Sofríe la cebolla, el ajo, el tomate y el pimentón por 5 minutos.',
        en: 'Prepare the sofrito: In a frying pan, heat the oil. Sauté the onion, garlic, tomato and bell pepper for 5 minutes.',
        pt: 'Prepare o refogado: Em uma frigideira, aqueça o óleo. Refogue a cebola, alho, tomate e pimentão por 5 minutos.',
        qu: 'Ahogado ruwakuy: Sarténpi aciete qhichuykuy. Sankalla, ayuq, tomate, pimentón 5 minutos wayk\'uykuy.'
      },
      {
        es: 'Agrega comino, pimienta y orégano al sofrito.',
        en: 'Add cumin, pepper and oregano to the sofrito.',
        pt: 'Adicione cominho, pimenta e orégano ao refogado.',
        qu: 'Comino, pimienta, orégano sofritoman churaykuy.'
      },
      {
        es: 'Unir el sofrito a la sopa: Incorpora el sofrito a la olla con yuca y carne. Cocina todo junto por unos 10 minutos más para que los sabores se integren bien.',
        en: 'Combine the sofrito with the soup: Incorporate the sofrito to the pot with cassava and meat. Cook everything together for about 10 more minutes so the flavors integrate well.',
        pt: 'Unir o refogado à sopa: Incorpore o refogado à panela com mandioca e carne. Cozinhe tudo junto por mais 10 minutos para que os sabores se integrem bem.',
        qu: 'Sofrito chupiman churaykuy: Sofrito yuca, aycha kachkan ollaman churaykuy. 10 minutos yapaykuy sabores tinkunanpaq.'
      },
      {
        es: 'Rectificar sabor: Prueba la sal y ajusta al gusto. Si la sopa está muy espesa, puedes añadir un poco más de agua caliente.',
        en: 'Adjust seasoning: Taste the salt and adjust to taste. If the soup is too thick, you can add a little more hot water.',
        pt: 'Ajustar o sabor: Prove a sal e ajuste a gosto. Se a sopa estiver muito grossa, você pode adicionar um pouco mais de água quente.',
        qu: 'Sabor rectificaykuy: Kachi malliykuy, gustoman ajustaykuy. Chupi llamp\'u kaptin yaku qhichuy yapaykuy.'
      },
      {
        es: 'Servir: Sirve caliente en platos hondos. Decora con cebollita verde o perejil picado. Puedes acompañar con arroz blanco o pan.',
        en: 'Serve: Serve hot in deep plates. Decorate with green onion or chopped parsley. You can accompany with white rice or bread.',
        pt: 'Servir: Sirva quente em pratos fundos. Decore com cebolinha ou salsa picada. Você pode acompanhar com arroz branco ou pão.',
        qu: 'Apaykuy: Qhichuy plato hatun apaykuy. Cebollita verde o perejil t\'aqasqa decoraykuy. Arroz yuraq o tanta yanapaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=hRn6AKZPtoE',
    videoCredit: 'Cocineros Bolivianos',
    department: 'santa_cruz'
  },
  {
    id: 'locro-de-gallina-cruceno',
    name: {
      es: 'Locro de Gallina Cruceño',
      en: 'Santa Cruz Chicken Locro',
      pt: 'Locro de Frango Cruceño',
      qu: 'Santa Cruz Wallpa Locro'
    },
    description: {
      es: 'Plato tradicional cruceño de gallina criolla con arroz, verduras y especias, cocido lentamente hasta obtener una sopa espesa y sabrosa. Reconfortante y nutritivo.',
      en: 'Traditional Santa Cruz dish of creole chicken with rice, vegetables and spices, slowly cooked until you get a thick and flavorful soup. Comforting and nutritious.',
      pt: 'Prato tradicional de Santa Cruz de frango crioulo com arroz, legumes e especiarias, cozido lentamente até obter uma sopa grossa e saborosa. Reconfortante e nutritivo.',
      qu: 'Santa Cruz llaqtamanta mikuy: wallpa criollo arroz, yuraq mikuy, especiaswan, huchuy ninapi wayk\'usqa llamp\'u, sumaq chupi. Sumaq, kawsaypaq.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/LOCRO DE GALLINA CRUSEÑO.jpg',
    ingredients: [
      { name: {es: 'Gallina criolla', en: 'Creole chicken', pt: 'Frango crioulo', qu: 'Wallpa criollo'}, amount: 2, unit: 'kg' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 400, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 3, unit: 'litros' },
      { name: {es: 'Cebolla grande picada', en: 'Large chopped onion', pt: 'Cebola grande picada', qu: 'Sankalla hatun t\'aqasqa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Dientes de ajo picados', en: 'Chopped garlic cloves', pt: 'Dentes de alho picados', qu: 'Ayuq dientes t\'aqasqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Tomate grande pelado y picado', en: 'Large peeled and chopped tomato', pt: 'Tomate grande descascado e picado', qu: 'Tomate hatun q\'arasqa, t\'aqasqa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Pimentón rojo en tiras', en: 'Red bell pepper in strips', pt: 'Pimentão vermelho em tiras', qu: 'Pimentón puka tiras'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Cebollita verde picada', en: 'Chopped green onion', pt: 'Cebolinha picada', qu: 'Cebollita verde t\'aqasqa'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Plátano verde en rodajas', en: 'Green plantain in slices', pt: 'Banana verde em rodelas', qu: 'Plátano q\'illu rodajakuna'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 30, unit: 'g' },
      { name: {es: 'Orégano seco', en: 'Dried oregano', pt: 'Orégano seco', qu: 'Orégano ch\'urukuy'}, amount: 20, unit: 'g' },
      { name: {es: 'Hoja de laurel', en: 'Bay leaf', pt: 'Folha de louro', qu: 'Laurel raphi'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Comino molido', en: 'Ground cumin', pt: 'Cominho moído', qu: 'Comino molido'}, amount: 0.5, unit: 'cucharadita' }
    ],
    steps: [
      {
        es: 'Hervir la gallina: En una olla grande, coloca los 3 litros de agua con la gallina trozada, sal, laurel y comino. Cocina a fuego medio-alto durante 1 hora o hasta que la carne esté suave.',
        en: 'Boil the chicken: In a large pot, place 3 liters of water with the chopped chicken, salt, bay leaf and cumin. Cook over medium-high heat for 1 hour or until the meat is tender.',
        pt: 'Ferva o frango: Em uma panela grande, coloque 3 litros de água com o frango cortado, sal, louro e cominho. Cozinhe em fogo médio-alto por 1 hora ou até a carne ficar macia.',
        qu: 'Wallpata qhichuykuy: Hatun ollapi 3 litro yaku wallpa t\'aqasqa, kachi, laurel, comino churaykuy. Chawpi-hana ninapi 1 hora wayk\'uykuy aycha llamp\'u kaptin kama.'
      },
      {
        es: 'Preparar el sofrito: En una sartén, calienta el aceite y sofríe la cebolla, el ajo, el tomate y el pimentón hasta que estén tiernos. Añade una pizca de sal y pimienta.',
        en: 'Prepare the sofrito: In a frying pan, heat the oil and sauté the onion, garlic, tomato and bell pepper until tender. Add a pinch of salt and pepper.',
        pt: 'Prepare o refogado: Em uma frigideira, aqueça o óleo e refogue a cebola, alho, tomate e pimentão até ficarem macios. Adicione uma pitada de sal e pimenta.',
        qu: 'Sofrito ruwakuy: Sarténpi aciete qhichuykuy, sankalla, ayuq, tomate, pimentón llamp\'u kaptin wayk\'uykuy. Huchuy kachi, pimienta churaykuy.'
      },
      {
        es: 'Incorporar el sofrito: Agrega este sofrito a la olla con la gallina y deja hervir 10 minutos más para que se integren los sabores.',
        en: 'Incorporate the sofrito: Add this sofrito to the pot with the chicken and let it boil for 10 more minutes so the flavors integrate.',
        pt: 'Incorpore o refogado: Adicione este refogado à panela com o frango e deixe ferver por mais 10 minutos para que os sabores se integrem.',
        qu: 'Sofrito churaykuy: Sofrito wallpa kachkan ollaman churaykuy, 10 minutos yapaykuy sabores tinkunanpaq.'
      },
      {
        es: 'Añadir el arroz: Incorpora el arroz lavado a la olla. Cocina por unos 20-25 minutos más, hasta que el arroz esté suave y el caldo algo espeso.',
        en: 'Add the rice: Incorporate the washed rice to the pot. Cook for about 20-25 more minutes, until the rice is soft and the broth is somewhat thick.',
        pt: 'Adicione o arroz: Incorpore o arroz lavado à panela. Cozinhe por mais 20-25 minutos, até o arroz ficar macio e o caldo um pouco grosso.',
        qu: 'Arroz churaykuy: Arroz mayllasqa ollaman churaykuy. 20-25 minutos yapaykuy arroz llamp\'u, caldo llamp\'u kaptin kama.'
      },
      {
        es: 'Agregar plátano (opcional): Si decides usarlo, añade las rodajas de plátano verde en los últimos 15 minutos de cocción.',
        en: 'Add plantain (optional): If you decide to use it, add the green plantain slices in the last 15 minutes of cooking.',
        pt: 'Adicione banana (opcional): Se decidir usá-la, adicione as rodelas de banana verde nos últimos 15 minutos de cozimento.',
        qu: 'Plátano churaykuy (opcional): Munasqachu, plátano q\'illu rodajakuna qhipa 15 minutos wayk\'uypi churaykuy.'
      },
      {
        es: 'Rectificar sabores: Ajusta sal, orégano y pimienta al gusto.',
        en: 'Adjust flavors: Adjust salt, oregano and pepper to taste.',
        pt: 'Ajustar sabores: Ajuste sal, orégano e pimenta a gosto.',
        qu: 'Sabores rectificaykuy: Kachi, orégano, pimienta gustoman ajustaykuy.'
      },
      {
        es: 'Servir caliente: Sirve el locro en platos hondos, espolvoreando cebollita verde encima.',
        en: 'Serve hot: Serve the locro in deep plates, sprinkling green onion on top.',
        pt: 'Servir quente: Sirva o locro em pratos fundos, polvilhando cebolinha por cima.',
        qu: 'Qhichuy apaykuy: Locro plato hatun apaykuy, cebollita verde hana espolvoreaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=1aWfDhq-AsY',
    videoCredit: 'Cocinado con Sebas',
    department: 'santa_cruz'
  },
  {
    id: 'sopa-de-arroz-con-charque',
    name: {
      es: 'Sopa de Arroz con Charque',
      en: 'Rice Soup with Charque',
      pt: 'Sopa de Arroz com Charque',
      qu: 'Arroz Chupi Charquewan'
    },
    description: {
      es: 'Sopa tradicional cruceña de arroz con charque (carne seca), papas y verduras, cocida lentamente hasta obtener una textura espesa y sabrosa. Reconfortante y nutritiva.',
      en: 'Traditional Santa Cruz rice soup with charque (dried meat), potatoes and vegetables, slowly cooked until you get a thick and flavorful texture. Comforting and nutritious.',
      pt: 'Sopa tradicional de Santa Cruz de arroz com charque (carne seca), batatas e legumes, cozida lentamente até obter uma textura grossa e saborosa. Reconfortante e nutritiva.',
      qu: 'Santa Cruz llaqtamanta chupi: arroz charque (aycha ch\'urukuy), papa, yuraq mikuywan, huchuy ninapi wayk\'usqa llamp\'u, sumaq textura. Sumaq, kawsaypaq.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/SOPA DE ARROZ CON CHARQUE.jpg',
    ingredients: [
      { name: {es: 'Charque de res', en: 'Beef charque', pt: 'Charque de boi', qu: 'Waka charque'}, amount: 400, unit: 'g' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 1, unit: 'taza' },
      { name: {es: 'Cebolla blanca', en: 'White onion', pt: 'Cebola branca', qu: 'Sankalla yuraq'}, amount: 1, unit: 'unidad mediana' },
      { name: {es: 'Dientes de ajo', en: 'Garlic cloves', pt: 'Dentes de alho', qu: 'Ayuq dientes'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Pimentón rojo o verde', en: 'Red or green bell pepper', pt: 'Pimentão vermelho ou verde', qu: 'Pimentón puka o q\'illu'}, amount: 0.5, unit: 'unidad' },
      { name: {es: 'Papas', en: 'Potatoes', pt: 'Batatas', qu: 'Papa'}, amount: 2, unit: 'unidades medianas' },
      { name: {es: 'Zanahoria', en: 'Carrot', pt: 'Cenoura', qu: 'Zanahoria'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aciete'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Orégano', en: 'Oregano', pt: 'Orégano', qu: 'Orégano'}, amount: 40, unit: 'g' },
      { name: {es: 'Colorante o achiote', en: 'Food coloring or achiote', pt: 'Corante ou urucum', qu: 'Colorante o achiote'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 2.5, unit: 'litros' }
    ],
    steps: [
      {
        es: 'Preparar el charque: Hervir el charque durante unos 40 minutos hasta que esté blando. Desmenuzar y reservar.',
        en: 'Prepare the charque: Boil the charque for about 40 minutes until tender. Shred and reserve.',
        pt: 'Prepare o charque: Ferva o charque por cerca de 40 minutos até ficar macio. Desfie e reserve.',
        qu: 'Charqueta ruwakuy: Charque 40 minutos qhichuykuy llamp\'u kaptin kama. T\'aqaykuy, waqaychaykuy.'
      },
      {
        es: 'Hacer el sofrito: En una olla grande, calienta el aceite. Sofríe la cebolla, el ajo y el pimentón hasta que estén doraditos. Agrega el achiote, comino y orégano.',
        en: 'Make the sofrito: In a large pot, heat the oil. Sauté the onion, garlic and bell pepper until golden. Add achiote, cumin and oregano.',
        pt: 'Fazer o refogado: Em uma panela grande, aqueça o óleo. Refogue a cebola, alho e pimentão até ficarem dourados. Adicione urucum, cominho e orégano.',
        qu: 'Sofrito ruwakuy: Hatun ollapi aciete qhichuykuy. Sankalla, ayuq, pimentón q\'illu kaptin wayk\'uykuy. Achiote, comino, orégano churaykuy.'
      },
      {
        es: 'Agregar el arroz y el charque: Añade el arroz lavado y el charque desmenuzado al sofrito. Remueve bien por un par de minutos.',
        en: 'Add rice and charque: Add the washed rice and shredded charque to the sofrito. Stir well for a couple of minutes.',
        pt: 'Adicione arroz e charque: Adicione o arroz lavado e charque desfiado ao refogado. Mexa bem por alguns minutos.',
        qu: 'Arroz, charque churaykuy: Arroz mayllasqa, charque t\'aqasqa sofritoman churaykuy. Wakinkama tinkuykuy.'
      },
      {
        es: 'Agregar el agua: Incorpora los 2.5 a 3 litros de agua caliente. Agrega las papas y la zanahoria. Cocina a fuego medio-alto durante unos 30 minutos, revolviendo de vez en cuando.',
        en: 'Add water: Incorporate 2.5 to 3 liters of hot water. Add potatoes and carrot. Cook over medium-high heat for about 30 minutes, stirring occasionally.',
        pt: 'Adicione água: Incorpore 2.5 a 3 litros de água quente. Adicione batatas e cenoura. Cozinhe em fogo médio-alto por cerca de 30 minutos, mexendo de vez em quando.',
        qu: 'Yaku churaykuy: 2.5-3 litro yaku qhichuy ollaman churaykuy. Papa, zanahoria churaykuy. Chawpi-hana ninapi 30 minutos wayk\'uykuy, wakinkama tinkuykuy.'
      },
      {
        es: 'Rectificar y espesar: Ajusta la sal al gusto. Cocina hasta que el arroz esté bien cocido y la sopa tenga textura espesa (como un locro suave).',
        en: 'Adjust and thicken: Adjust salt to taste. Cook until rice is well cooked and soup has thick texture (like a soft locro).',
        pt: 'Ajustar e engrossar: Ajuste sal a gosto. Cozinhe até o arroz estar bem cozido e a sopa ter textura grossa (como um locro macio).',
        qu: 'Rectificaykuy, llamp\'uykuy: Kachi gustoman ajustaykuy. Arroz allin wayk\'usqa, chupi llamp\'u kaptin wayk\'uykuy (locro suave hinata).'
      },
      {
        es: 'Servir: Sirve caliente en plato hondo. Puedes acompañar con llajwa cruceña (salsa de locoto), plátano frito o una ensalada de tomate y cebolla.',
        en: 'Serve: Serve hot in deep plate. You can accompany with Santa Cruz llajwa (locoto sauce), fried plantain or tomato and onion salad.',
        pt: 'Servir: Sirva quente em prato fundo. Você pode acompanhar com llajwa cruceña (molho de pimenta), banana frita ou salada de tomate e cebola.',
        qu: 'Apaykuy: Qhichuy plato hatun apaykuy. Llajwa cruceña (locoto salsa), plátano frito o tomate, sankalla ensalada yanapaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=yDK-OK5WyZM',
    videoCredit: 'Cocina con Claudia',
    department: 'santa_cruz'
  },
  {
    id: 'locro-carretero',
    name: {
      es: 'Locro Carretero',
      en: 'Carretero Locro',
      pt: 'Locro Carretero',
      qu: 'Carretero Locro'
    },
    description: {
      es: 'Plato tradicional cruceño de charque con arroz, verduras y especias, cocido lentamente hasta obtener una textura entre calduda y espesa. Sabroso y reconfortante.',
      en: 'Traditional Santa Cruz dish of charque with rice, vegetables and spices, slowly cooked until you get a texture between brothy and thick. Flavorful and comforting.',
      pt: 'Prato tradicional de Santa Cruz de charque com arroz, legumes e especiarias, cozido lentamente até obter uma textura entre caldosa e grossa. Saboroso e reconfortante.',
      qu: 'Santa Cruz llaqtamanta mikuy: charque arroz, yuraq mikuy, especiaswan, huchuy ninapi wayk\'usqa caldo-llamp\'u textura. Sumaq, sumaq.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/LOCRO CARRETERO.jpg',
    ingredients: [
      { name: {es: 'Charque de res', en: 'Beef charque', pt: 'Charque de boi', qu: 'Waka charque'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 2, unit: 'tazas' },
      { name: {es: 'Cebolla grande picada', en: 'Large chopped onion', pt: 'Cebola grande picada', qu: 'Sankalla hatun t\'aqasqa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Dientes de ajo picados', en: 'Chopped garlic cloves', pt: 'Dentes de alho picados', qu: 'Ayuq dientes t\'aqasqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Tomate grande picado', en: 'Large chopped tomato', pt: 'Tomate grande picado', qu: 'Tomate hatun t\'aqasqa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Pimentón rojo en tiras', en: 'Red bell pepper in strips', pt: 'Pimentão vermelho em tiras', qu: 'Pimentón puka tiras'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Achiote disuelto en aceite', en: 'Achiote dissolved in oil', pt: 'Urucum dissolvido em óleo', qu: 'Achiote aciete disuelto'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Agua caliente', en: 'Hot water', pt: 'Água quente', qu: 'Yaku qhichuy'}, amount: 4, unit: 'tazas' },
      { name: {es: 'Aceite o grasa de cerdo', en: 'Oil or pork fat', pt: 'Óleo ou gordura de porco', qu: 'Aciete o khuchi wira'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 30, unit: 'g' },
      { name: {es: 'Orégano al gusto', en: 'Oregano to taste', pt: 'Orégano a gosto', qu: 'Orégano gustoman'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Cebollita verde picada', en: 'Chopped green onion', pt: 'Cebolinha picada', qu: 'Cebollita verde t\'aqasqa'}, amount: 1, unit: 'kg' },
      { name: {es: 'Plátano maduro', en: 'Ripe plantain', pt: 'Banana madura', qu: 'Plátano maduro'}, amount: 1, unit: 'kg' }
    ],
    steps: [
      {
        es: 'Cocer el charque: Lava el charque y cocínalo en agua hasta que esté suave (1–2 horas si es seco). Luego, desmenúzalo en tiras finas. Reserva.',
        en: 'Cook the charque: Wash the charque and cook it in water until tender (1-2 hours if dry). Then, shred it into thin strips. Reserve.',
        pt: 'Cozinhe o charque: Lave o charque e cozinhe em água até ficar macio (1-2 horas se estiver seco). Depois, desfie em tiras finas. Reserve.',
        qu: 'Charqueta wayk\'uykuy: Charque mayllaykuy, yaku 1-2 hora wayk\'uykuy llamp\'u kaptin kama. Tiras finas t\'aqaykuy. Waqaychaykuy.'
      },
      {
        es: 'Preparar el sofrito: En una olla grande, calienta el aceite. Sofríe la cebolla, el ajo, el tomate y el pimentón. Añade el achiote y mezcla bien hasta que todo esté doradito.',
        en: 'Prepare the sofrito: In a large pot, heat the oil. Sauté the onion, garlic, tomato and bell pepper. Add achiote and mix well until everything is golden.',
        pt: 'Prepare o refogado: Em uma panela grande, aqueça o óleo. Refogue a cebola, alho, tomate e pimentão. Adicione urucum e misture bem até tudo ficar dourado.',
        qu: 'Sofrito ruwakuy: Hatun ollapi aciete qhichuykuy. Sankalla, ayuq, tomate, pimentón wayk\'uykuy. Achiote churaykuy, q\'illu kaptin kama tinkuykuy.'
      },
      {
        es: 'Incorporar el charque: Agrega la carne desmenuzada al sofrito. Cocina por unos 5 minutos más para que tome sabor.',
        en: 'Incorporate the charque: Add the shredded meat to the sofrito. Cook for about 5 more minutes so it takes flavor.',
        pt: 'Incorpore o charque: Adicione a carne desfiada ao refogado. Cozinhe por mais 5 minutos para pegar sabor.',
        qu: 'Charque churaykuy: Aycha t\'aqasqa sofritoman churaykuy. 5 minutos yapaykuy sabor chaskinanpaq.'
      },
      {
        es: 'Añadir arroz y agua: Incorpora el arroz lavado y el agua caliente. Sazona con sal, comino y orégano al gusto.',
        en: 'Add rice and water: Incorporate the washed rice and hot water. Season with salt, cumin and oregano to taste.',
        pt: 'Adicione arroz e água: Incorpore o arroz lavado e água quente. Tempere com sal, cominho e orégano a gosto.',
        qu: 'Arroz, yaku churaykuy: Arroz mayllasqa, yaku qhichuy churaykuy. Kachi, comino, orégano gustoman churaykuy.'
      },
      {
        es: 'Cocer a fuego medio: Cocina sin tapar, revolviendo ocasionalmente hasta que el arroz esté suave y el locro tenga una textura entre calduda y espesa.',
        en: 'Cook over medium heat: Cook uncovered, stirring occasionally until rice is soft and locro has a texture between brothy and thick.',
        pt: 'Cozinhe em fogo médio: Cozinhe sem tampar, mexendo ocasionalmente até o arroz ficar macio e o locro ter textura entre caldosa e grossa.',
        qu: 'Chawpi ninapi wayk\'uykuy: Mana tapaykuy, wakinkama tinkuykuy arroz llamp\'u, locro caldo-llamp\'u textura kaptin kama.'
      },
      {
        es: 'Rectificar sazón y servir: Ajusta la sal si es necesario. Sirve caliente, decorando con cebollita verde picada si deseas.',
        en: 'Adjust seasoning and serve: Adjust salt if necessary. Serve hot, decorating with chopped green onion if desired.',
        pt: 'Ajustar tempero e servir: Ajuste sal se necessário. Sirva quente, decorando com cebolinha picada se desejar.',
        qu: 'Sazón rectificaykuy, apaykuy: Kachi munasqachu ajustaykuy. Qhichuy apaykuy, cebollita verde t\'aqasqa decoraykuy.'
      },
      {
        es: 'Acompañamiento (opcional): Puedes acompañar con plátano maduro frito o con yuca cocida.',
        en: 'Accompaniment (optional): You can accompany with fried ripe plantain or cooked cassava.',
        pt: 'Acompanhamento (opcional): Você pode acompanhar com banana madura frita ou mandioca cozida.',
        qu: 'Yanapay (opcional): Plátano maduro frito o yuca wayk\'usqa yanapaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=2YJjBmxzR7I',
    videoCredit: 'Alfredo',
    department: 'santa_cruz'
  },
  {
    id: 'masaco-de-yuca',
    name: {
      es: 'Masaco de Yuca',
      en: 'Cassava Masaco',
      pt: 'Masaco de Mandioca',
      qu: 'Yuca Masaco'
    },
    description: {
      es: 'Plato tradicional cruceño de yuca machacada con charque frito, formando una pasta suave y sabrosa. Simple pero delicioso y nutritivo.',
      en: 'Traditional Santa Cruz dish of mashed cassava with fried charque, forming a soft and flavorful paste. Simple but delicious and nutritious.',
      pt: 'Prato tradicional de Santa Cruz de mandioca amassada com charque frito, formando uma pasta macia e saborosa. Simples mas delicioso e nutritivo.',
      qu: 'Santa Cruz llaqtamanta mikuy: yuca machacada charque frito, suave pasta sumaq. Simple icha sumaq, kawsaypaq.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/MASACO DE YUCA.jpg',
    ingredients: [
      { name: {es: 'Yuca', en: 'Cassava', pt: 'Mandioca', qu: 'Yuca'}, amount: 1.2, unit: 'kg' },
      { name: {es: 'Charque de res', en: 'Beef charque', pt: 'Charque de boi', qu: 'Waka charque'}, amount: 400, unit: 'g' },
      { name: {es: 'Aceite o manteca', en: 'Oil or butter', pt: 'Óleo ou manteiga', qu: 'Aciete o manteca'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' }
    ],
    steps: [
      {
        es: 'Cocer la yuca: Pela la yuca, córtala en trozos y ponla a hervir en agua con sal hasta que esté bien suave (unos 25-30 minutos). Luego, escurre y quita la vena central de cada trozo.',
        en: 'Cook the cassava: Peel the cassava, cut it into pieces and boil it in salted water until very tender (about 25-30 minutes). Then, drain and remove the central vein from each piece.',
        pt: 'Cozinhe a mandioca: Descasque a mandioca, corte em pedaços e ferva em água com sal até ficar bem macia (cerca de 25-30 minutos). Depois, escorra e remova a veia central de cada pedaço.',
        qu: 'Yucata wayk\'uykuy: Yuca q\'araykuy, t\'aqakuna churaykuy, kachi yaku 25-30 minutos wayk\'uykuy llamp\'u kaptin kama. Qhipa qhichuykuy, vena central q\'araykuy.'
      },
      {
        es: 'Machacar la yuca: Mientras está caliente, machaca la yuca con un mortero, pisón o tenedor hasta formar una pasta suave.',
        en: 'Mash the cassava: While hot, mash the cassava with a mortar, pestle or fork until you form a soft paste.',
        pt: 'Amasse a mandioca: Enquanto quente, amasse a mandioca com pilão, socador ou garfo até formar uma pasta macia.',
        qu: 'Yucata machacaykuy: Qhichuy kachkan kaptin, mortero, pisón o tenedor yanapaywan yucata machacaykuy pasta suave ruwakuykama.'
      },
      {
        es: 'Preparar el charque: Lava el charque para quitarle la sal y ponlo a hervir hasta que esté blando (unos 40 minutos). Después, escúrrelo y desmenúzalo en trozos pequeños.',
        en: 'Prepare the charque: Wash the charque to remove salt and boil it until tender (about 40 minutes). Then, drain it and shred it into small pieces.',
        pt: 'Prepare o charque: Lave o charque para remover o sal e ferva até ficar macio (cerca de 40 minutos). Depois, escorra e desfie em pedaços pequenos.',
        qu: 'Charqueta ruwakuy: Charque mayllaykuy kachi q\'arananpaq, 40 minutos wayk\'uykuy llamp\'u kaptin kama. Qhipa qhichuykuy, huchuy t\'aqakuna t\'aqaykuy.'
      },
      {
        es: 'Freír el charque: Calienta el aceite o manteca en una sartén y fríe el charque desmenuzado hasta que quede doradito.',
        en: 'Fry the charque: Heat oil or butter in a frying pan and fry the shredded charque until golden.',
        pt: 'Frite o charque: Aqueça óleo ou manteiga em uma frigideira e frite o charque desfiado até ficar dourado.',
        qu: 'Charqueta fritaykuy: Sarténpi aciete o manteca qhichuykuy, charque t\'aqasqa fritaykuy q\'illu kaptin kama.'
      },
      {
        es: 'Mezclar: Junta la pasta de yuca con el charque frito y mezcla bien hasta integrar.',
        en: 'Mix: Combine the cassava paste with the fried charque and mix well until integrated.',
        pt: 'Misturar: Junte a pasta de mandioca com o charque frito e misture bem até integrar.',
        qu: 'Tinkuykuy: Yuca pasta charque frito tinkuykuy, allin tinkuykuy tinkunanpaq.'
      },
      {
        es: 'Servir: Forma porciones y sirve caliente. Puedes acompañar con café o jugo.',
        en: 'Serve: Form portions and serve hot. You can accompany with coffee or juice.',
        pt: 'Servir: Forme porções e sirva quente. Você pode acompanhar com café ou suco.',
        qu: 'Apaykuy: Porciones ruwakuy, qhichuy apaykuy. Café o jugo yanapaykuy.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=xTZJzEJNGiY',
    videoCredit: 'La Cocina de Paola',
    department: 'santa_cruz'
  },
  {
    id: 'brocheta-camba',
    name: {
      es: 'Brocheta Camba',
      en: 'Camba Skewer',
      pt: 'Espeto Camba',
      qu: 'Camba Brocheta'
    },
    description: {
      es: 'Plato tradicional cruceño de carne de res marinada con verduras y especias, ensartada en palillos y cocida a la parrilla o horno. Sabroso y colorido.',
      en: 'Traditional Santa Cruz dish of marinated beef with vegetables and spices, skewered and grilled or baked. Flavorful and colorful.',
      pt: 'Prato tradicional de Santa Cruz de carne bovina marinada com legumes e especiarias, espetada e grelhada ou assada. Saboroso e colorido.',
      qu: 'Santa Cruz llaqtamanta mikuy: waka aycha marinado, yuraq mikuy, especiaswan, palillo, parrilla o horno. Sumaq, q\'illu.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/BROCHETAS CAMBAS.png',
    ingredients: [
      { name: {es: 'Carne de res', en: 'Beef', pt: 'Carne bovina', qu: 'Waka aycha'}, amount: 800, unit: 'g' },
      { name: {es: 'Chorizo criollo', en: 'Creole chorizo', pt: 'Chouriço crioulo', qu: 'Chorizo criollo'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Pimentón rojo', en: 'Red bell pepper', pt: 'Pimentão vermelho', qu: 'Pimentón puka'}, amount: 1, unit: 'unidad grande' },
      { name: {es: 'Pimentón verde', en: 'Green bell pepper', pt: 'Pimentão verde', qu: 'Pimentón q\'illu'}, amount: 1, unit: 'unidad grande' },
      { name: {es: 'Cebolla blanca', en: 'White onion', pt: 'Cebola branca', qu: 'Sankalla yuraq'}, amount: 2, unit: 'unidades medianas' },
      { name: {es: 'Tomates cherry', en: 'Cherry tomatoes', pt: 'Tomates cereja', qu: 'Tomate cherry'}, amount: 15, unit: 'unidades' },
      { name: {es: 'Aceite vegetal o de oliva', en: 'Vegetable or olive oil', pt: 'Óleo vegetal ou azeite', qu: 'Aciete vegetal o oliva'}, amount: 3, unit: 'cucharadas' },
      { name: {es: 'Jugo de limón', en: 'Lemon juice', pt: 'Suco de limão', qu: 'Limón juq\'u'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 3, unit: 'dientes' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 30, unit: 'g' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 40, unit: 'g' },
      { name: {es: 'Orégano', en: 'Oregano', pt: 'Orégano', qu: 'Orégano'}, amount: 20, unit: 'g' },
      { name: {es: 'Palillos para brochetas', en: 'Skewers', pt: 'Palitos para espetos', qu: 'Palillo brocheta'}, amount: 12, unit: 'unidades' }
    ],
    steps: [
      {
        es: 'Preparar la carne: Corta la carne en cubos medianos de aprox. 3 x 3 cm. En un recipiente, mezcla la carne con el ajo, jugo de limón, aceite, sal, pimienta, comino y orégano. Tapa y deja marinar mínimo 30 minutos (ideal 1 hora).',
        en: 'Prepare the meat: Cut the meat into medium cubes of approx. 3 x 3 cm. In a container, mix the meat with garlic, lemon juice, oil, salt, pepper, cumin and oregano. Cover and let marinate for at least 30 minutes (ideally 1 hour).',
        pt: 'Prepare a carne: Corte a carne em cubos médios de aprox. 3 x 3 cm. Em um recipiente, misture a carne com alho, suco de limão, óleo, sal, pimenta, cominho e orégano. Tampe e deixe marinar por pelo menos 30 minutos (ideal 1 hora).',
        qu: 'Aychata ruwakuy: Aychata 3 x 3 cm chawpi cubokuna t\'aqaykuy. Huk recipiente aycha, ayuq, limón juq\'u, aciete, kachi, pimienta, comino, orégano tinkuykuy. Tapaykuy, 30 minutos marinaykuy (1 hora allin).'
      },
      {
        es: 'Cortar los vegetales: Corta los pimentones y cebollas en cuadros del mismo tamaño que la carne. Si usas tomates grandes, córtalos en gajos gruesos.',
        en: 'Cut the vegetables: Cut the bell peppers and onions into squares the same size as the meat. If using large tomatoes, cut them into thick wedges.',
        pt: 'Corte os legumes: Corte os pimentões e cebolas em quadrados do mesmo tamanho da carne. Se usar tomates grandes, corte em gomos grossos.',
        qu: 'Yuraq mikuy t\'aqaykuy: Pimentón, sankallata aycha hinata cuadrokuna t\'aqaykuy. Tomate hatun kaptin gajos gruesos t\'aqaykuy.'
      },
      {
        es: 'Armar las brochetas: Inserta alternadamente: carne, pimentón, cebolla, chorizo, tomate cherry… y repite. Llena cada palillo con 4 o 5 piezas de carne intercaladas con verduras.',
        en: 'Assemble the skewers: Insert alternately: meat, bell pepper, onion, chorizo, cherry tomato... and repeat. Fill each skewer with 4 or 5 pieces of meat interspersed with vegetables.',
        pt: 'Monte os espetos: Insira alternadamente: carne, pimentão, cebola, chouriço, tomate cereja... e repita. Encha cada palito com 4 ou 5 pedaços de carne intercalados com legumes.',
        qu: 'Brochetakuna ruwakuy: Alternadamente churaykuy: aycha, pimentón, sankalla, chorizo, tomate cherry... qhipaykuy. Sapa palillo 4-5 aycha t\'aqa yuraq mikuy intercalado churaykuy.'
      },
      {
        es: 'Cocinar: A la parrilla: Asa las brochetas 10–15 minutos, girando para dorar parejo. Al horno: Precalienta a 200°C y hornea 20–25 minutos. En sartén grill: Cocina a fuego medio-alto hasta que la carne esté dorada y cocida.',
        en: 'Cook: On the grill: Grill the skewers for 10-15 minutes, turning to brown evenly. In the oven: Preheat to 200°C and bake for 20-25 minutes. On grill pan: Cook over medium-high heat until meat is browned and cooked.',
        pt: 'Cozinhar: Na grelha: Grelhe os espetos por 10-15 minutos, virando para dourar uniformemente. No forno: Pré-aqueça a 200°C e asse por 20-25 minutos. Na frigideira grelhada: Cozinhe em fogo médio-alto até a carne estar dourada e cozida.',
        qu: 'Wayk\'uykuy: Parrilla: 10-15 minutos asaykuy, muyuykuy q\'illu kaptin kama. Horno: 200°C precalentado, 20-25 minutos asaykuy. Sartén grill: Chawpi-hana ninapi wayk\'uykuy aycha q\'illu, wayk\'usqa kaptin kama.'
      },
      {
        es: 'Servir: Sirve caliente con los acompañamientos sugeridos: yuca cocida o frita, ensalada cruceña, salsa picante o arroz con queso.',
        en: 'Serve: Serve hot with suggested accompaniments: cooked or fried cassava, Santa Cruz salad, spicy sauce or rice with cheese.',
        pt: 'Servir: Sirva quente com os acompanhamentos sugeridos: mandioca cozida ou frita, salada cruceña, molho picante ou arroz com queijo.',
        qu: 'Apaykuy: Qhichuy apaykuy yanapaykuna: yuca wayk\'usqa o frito, ensalada cruceña, salsa picante o arroz queso.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=IdEh3TFKCjo',
    videoCredit: 'Sandra Taborga',
    department: 'santa_cruz'
  },
  {
    id: 'asadito-cruceno',
    name: {
      es: 'Asadito Cruceño',
      en: 'Santa Cruz Asadito',
      pt: 'Asadito Cruceño',
      qu: 'Santa Cruz Asadito'
    },
    description: {
      es: 'Plato tradicional cruceño de carne molida de res cocida con ají colorado, cebolla, ajo y especias. Sabroso, especioso y típico de la cocina camba.',
      en: 'Traditional Santa Cruz dish of ground beef cooked with red chili, onion, garlic and spices. Flavorful, spicy and typical of Camba cuisine.',
      pt: 'Prato tradicional de Santa Cruz de carne bovina moída cozida com pimenta vermelha, cebola, alho e especiarias. Saboroso, picante e típico da culinária camba.',
      qu: 'Santa Cruz llaqtamanta mikuy: waka aycha molido ají puka, sankalla, ayuq, especiaswan wayk\'usqa. Sumaq, q\'illu, camba cocina típico.'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/ASADITO CRUSEÑO.jpg',
    ingredients: [
      { name: {es: 'Carne molida de res', en: 'Ground beef', pt: 'Carne bovina moída', qu: 'Waka aycha molido'}, amount: 800, unit: 'g' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 3, unit: 'dientes' },
      { name: {es: 'Cebolla blanca', en: 'White onion', pt: 'Cebola branca', qu: 'Sankalla yuraq'}, amount: 2, unit: 'unidades medianas' },
      { name: {es: 'Ají colorado', en: 'Red chili', pt: 'Pimenta vermelha', qu: 'Ají puka'}, amount: 2, unit: 'cucharadas colmadas' },
      { name: {es: 'Aceite vegetal', en: 'Vegetable oil', pt: 'Óleo vegetal', qu: 'Aciete vegetal'}, amount: 3, unit: 'cucharadas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Orégano seco', en: 'Dried oregano', pt: 'Orégano seco', qu: 'Orégano ch\'urukuy'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Yuca cocida o arroz blanco', en: 'Cooked cassava or white rice', pt: 'Mandioca cozida ou arroz branco', qu: 'Yuca wayk\'usqa o arroz yuraq'}, amount: 1, unit: 'para acompañar' }
    ],
    steps: [
      {
        es: 'Sofrito base: En una sartén grande o cazuela, calienta el aceite. Añade la cebolla y el ajo, y sofríe hasta que estén dorados.',
        en: 'Base sofrito: In a large frying pan or pot, heat the oil. Add the onion and garlic, and sauté until golden.',
        pt: 'Refogado base: Em uma frigideira grande ou panela, aqueça o óleo. Adicione a cebola e alho, e refogue até ficarem dourados.',
        qu: 'Sofrito base: Hatun sartén o cazuelapi aciete qhichuykuy. Sankalla, ayuq churaykuy, q\'illu kaptin wayk\'uykuy.'
      },
      {
        es: 'Agregar el ají y las especias: Incorpora el ají colorado, el comino, el orégano y la sal. Sofríe unos minutos hasta que el ají suelte su aroma y color.',
        en: 'Add chili and spices: Incorporate the red chili, cumin, oregano and salt. Sauté for a few minutes until the chili releases its aroma and color.',
        pt: 'Adicione pimenta e especiarias: Incorpore a pimenta vermelha, cominho, orégano e sal. Refogue por alguns minutos até a pimenta soltar seu aroma e cor.',
        qu: 'Ají, especias churaykuy: Ají puka, comino, orégano, kachita churaykuy. Wakinkama wayk\'uykuy ají aroma, color sueltanpaq.'
      },
      {
        es: 'Cocinar la carne: Añade la carne molida y mezcla bien con el sofrito. Cocina a fuego medio-alto, removiendo con cuchara de palo, hasta que la carne se cueza completamente y quede bien suelta.',
        en: 'Cook the meat: Add the ground meat and mix well with the sofrito. Cook over medium-high heat, stirring with a wooden spoon, until the meat is completely cooked and well loose.',
        pt: 'Cozinhar a carne: Adicione a carne moída e misture bem com o refogado. Cozinhe em fogo médio-alto, mexendo com colher de pau, até a carne estar completamente cozida e bem solta.',
        qu: 'Aychata wayk\'uykuy: Aycha molido churaykuy, sofrito allin tinkuykuy. Chawpi-hana ninapi wayk\'uykuy, cuchara palo tinkuykuy, aycha hunt\'a wayk\'usqa, suelta kaptin kama.'
      },
      {
        es: 'Si lo prefieres más jugoso, agrega un poco de agua o caldo y deja cocinar 5 minutos más.',
        en: 'If you prefer it juicier, add a little water or broth and let it cook for 5 more minutes.',
        pt: 'Se preferir mais suculento, adicione um pouco de água ou caldo e deixe cozinhar por mais 5 minutos.',
        qu: 'Juq\'u munasqachu, yaku o caldo huchuy churaykuy, 5 minutos yapaykuy.'
      },
      {
        es: 'Rectificar sabor: Prueba y ajusta sal o condimentos si es necesario. Debe quedar con un sabor fuerte y sabroso, típico de la cocina camba.',
        en: 'Adjust seasoning: Taste and adjust salt or seasonings if necessary. It should have a strong and flavorful taste, typical of Camba cuisine.',
        pt: 'Ajustar tempero: Prove e ajuste sal ou condimentos se necessário. Deve ficar com sabor forte e saboroso, típico da culinária camba.',
        qu: 'Sabor rectificaykuy: Malliykuy, kachi o condimentos munasqachu ajustaykuy. Hatun sabor, sumaq kaptin, camba cocina típico.'
      },
      {
        es: 'Servir: Sirve caliente con los acompañamientos tradicionales: yuca cocida al vapor o hervida, arroz blanco graneado, ensalada cruceña, plátano frito o llajwa camba.',
        en: 'Serve: Serve hot with traditional accompaniments: steamed or boiled cassava, grainy white rice, Santa Cruz salad, fried plantain or Camba llajwa.',
        pt: 'Servir: Sirva quente com os acompanhamentos tradicionais: mandioca cozida no vapor ou fervida, arroz branco graúdo, salada cruceña, banana frita ou llajwa camba.',
        qu: 'Apaykuy: Qhichuy apaykuy yanapaykuna: yuca wayk\'usqa o hervida, arroz yuraq graneado, ensalada cruceña, plátano frito o llajwa camba.'
      }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=-ip9u1E6YAA',
    videoCredit: 'Julia kani',
    department: 'santa_cruz'
  },
  {
    id: 'jugo-de-tamarindo-cruceno',
    name: {
      es: 'Jugo de Tamarindo Cruceño',
      en: 'Santa Cruz Tamarind Juice',
      pt: 'Suco de Tamarindo Cruceño',
      qu: 'Santa Cruz Tamarindo Juq\'u'
    },
    description: {
      es: 'Bebida tradicional cruceña a base de tamarindo, refrescante y ligeramente ácida. Perfecta para el clima cálido de Santa Cruz.',
      en: 'Traditional Santa Cruz drink made with tamarind, refreshing and slightly sour. Perfect for Santa Cruz\'s warm climate.',
      pt: 'Bebida tradicional de Santa Cruz feita com tamarindo, refrescante e ligeiramente azeda. Perfeita para o clima quente de Santa Cruz.',
      qu: 'Santa Cruz llaqtamanta upyana: tamarindo, chiri, huchuy kachiy. Santa Cruz clima qhichuy allin.'
    },
    categoryId: 'Bebidas',
    defaultPortions: 4,
    image: '/images/Jugo de Tamarindo Cruceño.jpg',
    ingredients: [
      { name: {es: 'Tamarindo', en: 'Tamarind', pt: 'Tamarindo', qu: 'Tamarindo'}, amount: 200, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'litro' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 1, unit: 'al gusto' },
      { name: {es: 'Hielo', en: 'Ice', pt: 'Gelo', qu: 'Chiri'}, amount: 1, unit: 'opcional' }
    ],
    steps: [
      {
        es: 'Si usas tamarindo en vainas, primero quítales la cáscara y las semillas.',
        en: 'If using tamarind in pods, first remove the shell and seeds.',
        pt: 'Se usar tamarindo em vagens, primeiro remova a casca e as sementes.',
        qu: 'Tamarindo vaina kaptin, qallariykuy q\'araykuy, semillas q\'araykuy.'
      },
      {
        es: 'Coloca la pulpa en agua caliente por unos 10 minutos para suavizarla.',
        en: 'Place the pulp in hot water for about 10 minutes to soften it.',
        pt: 'Coloque a polpa em água quente por cerca de 10 minutos para amolecer.',
        qu: 'Pulpa yaku qhichuy 10 minutos churaykuy llamp\'unanpaq.'
      },
      {
        es: 'Licúa la pulpa con agua, luego cuela para eliminar residuos.',
        en: 'Blend the pulp with water, then strain to remove residue.',
        pt: 'Bata a polpa com água, depois coe para remover resíduos.',
        qu: 'Pulpa yakupi licuaykuy, qhipa colador filtraykuy residuos q\'arananpaq.'
      },
      {
        es: 'Agrega azúcar al gusto y mezcla bien.',
        en: 'Add sugar to taste and mix well.',
        pt: 'Adicione açúcar a gosto e misture bem.',
        qu: 'Asukar gustoman churaykuy, allin tinkuykuy.'
      },
      {
        es: 'Sirve frío con hielo si deseas.',
        en: 'Serve cold with ice if desired.',
        pt: 'Sirva frio com gelo se desejar.',
        qu: 'Chiri apaykuy chiri munasqachu.'
      }
    ],
    videoUrl: 'https://youtu.be/UAwQ7-6xB20?si=109leiWlAZvY_Di5',
    videoCredit: 'Asi lo hago yo',
    department: 'santa_cruz'
  },
  {
    id: 'escabeche-torcaza',
    name: {
      es: 'Escabeche de Torcaza',
      en: 'Dove Escabeche',
      pt: 'Escabeche de Pombo',
      qu: 'Torcaza Escabeche'
    },
    description: {
      es: 'Delicioso escabeche preparado con torcazas tiernas, marinadas en vinagre con verduras y especias aromáticas. Un plato tradicional de Pando con sabores únicos.',
      en: 'Delicious escabeche prepared with tender doves, marinated in vinegar with vegetables and aromatic spices. A traditional Pando dish with unique flavors.',
      pt: 'Delicioso escabeche preparado com pombos macios, marinados em vinagre com legumes e especiarias aromáticas. Um prato tradicional de Pando com sabores únicos.',
      qu: 'Sumaq torcaza escabeche, vinagre ukhupi, verduras especias kaqwan. Pando suyumanta tradicional mikuy.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/Escabeche de Torcaza.jpg',
    ingredients: [
      { name: {es: 'Torcazas limpias', en: 'Clean doves', pt: 'Pombos limpos', qu: 'Torcaza ch\'uya'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aceite'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Cebolla grande', en: 'Large onion', pt: 'Cebola grande', qu: 'Hatun sankalla'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 4, unit: 'dientes' },
      { name: {es: 'Zanahoria', en: 'Carrot', pt: 'Cenoura', qu: 'Aqha'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Hoja de laurel', en: 'Bay leaf', pt: 'Folha de louro', qu: 'Laurel raphi'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Vino', en: 'Wine', pt: 'Vinho', qu: 'Vino'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Pimienta negra', en: 'Black pepper', pt: 'Pimenta preta', qu: 'Yana pimienta'}, amount: 5, unit: 'granos' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 25, unit: 'g' },
      { name: {es: 'Caldo de pollo', en: 'Chicken broth', pt: 'Caldo de frango', qu: 'Wallpa caldo'}, amount: 1, unit: 'taza' },
      { name: {es: 'Vinagre', en: 'Vinegar', pt: 'Vinagre', qu: 'Vinagre'}, amount: 4, unit: 'cucharadas' }
    ],
    steps: [
      {es: 'En una olla grande, calienta un poco de aceite y dora bien las torcazas por todos lados.', en: 'In a large pot, heat some oil and brown the doves well on all sides.', pt: 'Em uma panela grande, aqueça um pouco de óleo e doure bem os pombos de todos os lados.', qu: 'Hatun qiru ukhupi, aceite qhichukuy, torcazata sumaq qhilliykuy.'},
      {es: 'En el mismo aceite, sofríe la cebolla, zanahoria, ajo y pimentón. Cocina unos 5 minutos hasta que se ablanden.', en: 'In the same oil, sauté the onion, carrot, garlic and pepper. Cook for about 5 minutes until they soften.', pt: 'No mesmo óleo, refogue a cebola, cenoura, alho e pimentão. Cozinhe por cerca de 5 minutos até amolecerem.', qu: 'Chay aceite ukhupi, sankalla, aqha, ayuq, pimentónta sofríy. Pichqa minuto qhichuykuy llamp\'aykama.'},
      {es: 'Añade el laurel, pimienta, sal, vinagre, caldo de pollo y el vino.', en: 'Add the bay leaf, pepper, salt, vinegar, chicken broth and wine.', pt: 'Adicione o louro, pimenta, sal, vinagre, caldo de frango e vinho.', qu: 'Laurel, pimienta, kachi, vinagre, wallpa caldo, vino churay.'},
      {es: 'Vuelve a poner las torcazas en la olla, tapa y cocina a fuego medio por unos 40 a 60 minutos, o hasta que la carne esté suave y se haya absorbido el sabor del escabeche.', en: 'Put the doves back in the pot, cover and cook over medium heat for about 40 to 60 minutes, or until the meat is tender and has absorbed the escabeche flavor.', pt: 'Coloque os pombos de volta na panela, tampe e cozinhe em fogo médio por cerca de 40 a 60 minutos, ou até que a carne esteja macia e tenha absorvido o sabor do escabeche.', qu: 'Torcazata qiru ukhu churay, tapay, chawpi nina ukhupi 40-60 minuto qhichuykuy, aycha llamp\'aykama, escabeche sabor ch\'unkakama.'},
      {es: 'Es ideal dejarlo reposar unas horas antes de servir, incluso de un día para otro, ya que mejora el sabor.', en: 'It is ideal to let it rest a few hours before serving, even overnight, as it improves the flavor.', pt: 'É ideal deixá-lo descansar algumas horas antes de servir, até mesmo de um dia para o outro, pois melhora o sabor.', qu: 'Puchkay ñawpaq samachiykuy, huk p\'unchay kama, aswan sumaq sabor hayk\'ay.'}
    ],
    videoUrl: 'https://youtu.be/uGtACQ0d4fg?feature=shared',
    videoCredit: 'Ei Zaleth',
    department: 'pando'
  },
  {
    id: 'sudado-surubi',
    name: {
      es: 'Sudado de Surubí',
      en: 'Surubí Stew',
      pt: 'Sudado de Surubim',
      qu: 'Surubí Sudado'
    },
    description: {
      es: 'Plato tradicional amazónico con surubí fresco cocido en su propio jugo con verduras aromáticas. Una preparación típica de Pando que resalta el sabor del pescado de río.',
      en: 'Traditional Amazonian dish with fresh surubí cooked in its own juice with aromatic vegetables. A typical Pando preparation that highlights the flavor of river fish.',
      pt: 'Prato tradicional amazônico com surubim fresco cozido no próprio suco com legumes aromáticos. Uma preparação típica de Pando que realça o sabor do peixe de rio.',
      qu: 'Amazonia suyumanta tradicional mikuy, surubí challwa ukhuypi qhichuykuy verduras aromáticas kaqwan. Pando suyumanta mikuy challwa sabor aswan sumaq ruway.'
    },
    categoryId: 'Sopas',
    defaultPortions: 5,
    image: '/images/Sudado de Surubí.jpg',
    ingredients: [
      { name: {es: 'Surubí', en: 'Surubí fish', pt: 'Surubim', qu: 'Surubí challwa'}, amount: 1.5, unit: 'kg' },
      { name: {es: 'Tomate grande', en: 'Large tomato', pt: 'Tomate grande', qu: 'Hatun tomate'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Cebolla grande', en: 'Large onion', pt: 'Cebola grande', qu: 'Hatun sankalla'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Pimentón rojo', en: 'Red pepper', pt: 'Pimentão vermelho', qu: 'Puka pimentón'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 3, unit: 'dientes' },
      { name: {es: 'Limón', en: 'Lemon', pt: 'Limão', qu: 'Limón'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Cilantro o perejil', en: 'Cilantro or parsley', pt: 'Coentro ou salsa', qu: 'Culantro utaq perejil'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Aceite vegetal', en: 'Vegetable oil', pt: 'Óleo vegetal', qu: 'Verdura aceite'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 25, unit: 'g' },
      { name: {es: 'Pimienta', en: 'Pepper', pt: 'Pimenta', qu: 'Pimienta'}, amount: 5, unit: 'g' }
    ],
    steps: [
      {es: 'En un recipiente, adoba las rodajas de surubí con sal, pimienta, comino, ajo y jugo de limón. Deja reposar al menos 30 minutos.', en: 'In a bowl, season the surubí slices with salt, pepper, cumin, garlic and lemon juice. Let rest for at least 30 minutes.', pt: 'Em uma tigela, tempere as fatias de surubim com sal, pimenta, cominho, alho e suco de limão. Deixe descansar por pelo menos 30 minutos.', qu: 'Huk mikhunanapi, surubí rakisqata kachi, pimienta, comino, ayuq, limón yaku ukhupi condimentay. Kimsa chunka minuto samachiy.'},
      {es: 'En una olla grande o sartén honda, calienta el aceite y sofríe la cebolla, tomate, ajo y pimentón. Cocina hasta que la cebolla esté transparente.', en: 'In a large pot or deep pan, heat the oil and sauté the onion, tomato, garlic and pepper. Cook until the onion is transparent.', pt: 'Em uma panela grande ou frigideira funda, aqueça o óleo e refogue a cebola, tomate, alho e pimentão. Cozinhe até que a cebola fique transparente.', qu: 'Hatun qiru utaq ukhu sartén ukhupi, aceite qhichuy sankalla, tomate, ayuq, pimentón sofríy. Sankalla ch\'uya kaykama qhichuykuy.'},
      {es: 'Coloca las rodajas de pescado sobre el sofrito, añade la taza de agua o caldo, añadir el perejil o apio, tapa la olla y cocina a fuego medio por unos 20–25 minutos, o hasta que el pescado esté cocido pero firme.', en: 'Place the fish slices over the sauté, add the cup of water or broth, add the parsley or celery, cover the pot and cook over medium heat for about 20–25 minutes, or until the fish is cooked but firm.', pt: 'Coloque as fatias de peixe sobre o refogado, adicione a xícara de água ou caldo, adicione a salsa ou aipo, tampe a panela e cozinhe em fogo médio por cerca de 20–25 minutos, ou até que o peixe esteja cozido mas firme.', qu: 'Challwa rakisqata sofrito hawapi churay, huk taza yaku utaq caldo yapay, perejil utaq apio yapay, qiru tapay chawpi nina ukhupi iskay chunka-pichqa chunka minuto qhichuykuy, challwa qhichuykay ichaqa sinchi kama.'},
      {es: 'Sirve y a disfrutar.', en: 'Serve and enjoy.', pt: 'Sirva e desfrute.', qu: 'Puchkay hinaspa kusikuy.'}
    ],
    videoUrl: 'https://youtu.be/vQqmipVRLkE?si=zkz5Lw82DXIoVAFz',
    videoCredit: 'Andia Caba Vasquez',
    department: 'pando'
  },
  {
    id: 'empanadas-arroz',
    name: {
      es: 'Empanadas de Arroz',
      en: 'Rice Empanadas',
      pt: 'Empanadas de Arroz',
      qu: 'Arrozpa Empanadasnin'
    },
    description: {
      es: 'Deliciosas empanadas hechas con harina de arroz y yuca, horneadas hasta estar doradas',
      en: 'Delicious empanadas made with rice flour and yuca, baked until golden',
      pt: 'Deliciosas empanadas feitas com farinha de arroz e mandioca, assadas até dourar',
      qu: 'Sumaq empanadas arrozpa harinawan yucawan rurasqa, q\'ello kaykama horneasqa'
    },
    categoryId: 'Reposteria',
    defaultPortions: 5,
    image: '/images/Empanadas de Arroz.jpg',
    ingredients: [
      { name: {es: 'Yuca', en: 'Cassava', pt: 'Mandioca', qu: 'Yuca'}, amount: 1, unit: 'kilo' },
      { name: {es: 'Harina de arroz', en: 'Rice flour', pt: 'Farinha de arroz', qu: 'Arrozpa harina'}, amount: 4, unit: 'tazas' },
      { name: {es: 'Mantequilla', en: 'Butter', pt: 'Manteiga', qu: 'Mantequilla'}, amount: 150, unit: 'gr' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aceite'}, amount: 25, unit: 'ml' },
      { name: {es: 'Queso', en: 'Cheese', pt: 'Queijo', qu: 'Qisu'}, amount: 0.5, unit: 'kilo' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'pizca' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Ñuñu'}, amount: 300, unit: 'ml' },
      { name: {es: 'Agua de cocción de yuca', en: 'Yuca cooking water', pt: 'Água do cozimento da mandioca', qu: 'Yuca qhichusqap yakun'}, amount: 1, unit: 'taza' }
    ],
    steps: [
      {es: 'En un bol, aplasta la yuca cocida hasta formar una masa suave. Agrega el queso, harina de arroz, aceite, agua, leche y sal. Amasa bien hasta que quede compacta y moldeable.', en: 'In a bowl, mash the cooked yuca until it forms a smooth dough. Add cheese, rice flour, oil, water, milk and salt. Knead well until it becomes compact and moldable.', pt: 'Em uma tigela, amasse a mandioca cozida até formar uma massa lisa. Adicione queijo, farinha de arroz, óleo, água, leite e sal. Amasse bem até ficar compacta e moldável.', qu: 'Huk mikhunanapi, yuca qhichusqata tanqaykuy sumaq masa kananpaq. Qisu, arroz harina, aceite, yaku, ñuñu, kachi yapay. Sumaq tanqaykuy compacta moldeable kananpaq.'},
      {es: 'Toma porciones de la masa, forma bolitas y aplástalas en forma de discos sobre un plástico o con las manos húmedas. Continúa colocando un poco de relleno en el centro y cierra con cuidado, presionando los bordes.', en: 'Take portions of the dough, form balls and flatten them into discs on plastic or with wet hands. Continue placing a little filling in the center and close carefully, pressing the edges.', pt: 'Pegue porções da massa, forme bolinhas e achate-as em formato de discos sobre plástico ou com as mãos úmidas. Continue colocando um pouco de recheio no centro e feche com cuidado, pressionando as bordas.', qu: 'Masa rakinkunata hurquy, bolitas ruray hinaspa disco hinamanmi tanqaykuy plástico hawapi utaq chuya makikunawan. Chawpinman pisillata hunt\'ay hinaspa cuidadowan wisq\'ay, k\'uchunkunata ñit\'iy.'},
      {es: 'Calienta el horno a unos 200 grados. Cuando el horno esté listo procede a hornear por unos 20-30 minutos y están listas.', en: 'Heat the oven to about 200 degrees. When the oven is ready, bake for about 20-30 minutes and they are ready.', pt: 'Aqueça o forno a cerca de 200 graus. Quando o forno estiver pronto, asse por cerca de 20-30 minutos e estarão prontas.', qu: 'Hornota 200 grados ukhupi qhichuy. Horno listo kaptinqa, iskay chunka-kimsa chunka minuto horneaspa listo kanqa.'},
      {es: 'Sirve y a degustar.', en: 'Serve and enjoy.', pt: 'Sirva e desfrute.', qu: 'Puchkay hinaspa kusikuy.'}
    ],
    videoUrl: 'https://youtu.be/Cvmmrz3EIlY?si=CMvCITTcznOnf8Y0',
    videoCredit: 'Sabores Bolivianos',
    department: 'pando'
  },
  {
    id: 'pan-arroz-pandino',
    name: {
      es: 'Pan de Arroz Pandino',
      en: 'Pandino Rice Bread',
      pt: 'Pão de Arroz Pandino',
      qu: 'Pandino Arrozpa T\'anta'
    },
    description: {
      es: 'Delicioso pan horneado hecho con harina de arroz y yuca, típico de Pando',
      en: 'Delicious baked bread made with rice flour and yuca, typical of Pando',
      pt: 'Delicioso pão assado feito com farinha de arroz e mandioca, típico de Pando',
      qu: 'Sumaq t\'anta arrozpa harinawan yucawan rurasqa, Pandomanta'
    },
    categoryId: 'Reposteria',
    defaultPortions: 5,
    image: '/images/Pan de Arroz Pandino.jpg',
    ingredients: [
      { name: {es: 'Harina de arroz', en: 'Rice flour', pt: 'Farinha de arroz', qu: 'Arrozpa harina'}, amount: 0.5, unit: 'kilo' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Queso criollo rallado', en: 'Grated creole cheese', pt: 'Queijo crioulo ralado', qu: 'Qisu criollo k\'utusqa'}, amount: 1, unit: 'taza' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Ñuñu'}, amount: 0.5, unit: 'litro' },
      { name: {es: 'Manteca o mantequilla', en: 'Lard or butter', pt: 'Banha ou manteiga', qu: 'Manteca utaq mantequilla'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Polvo de hornear', en: 'Baking powder', pt: 'Fermento em pó', qu: 'Hornear polvos'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Yuca', en: 'Cassava', pt: 'Mandioca', qu: 'Yuca'}, amount: 1, unit: 'kilo' },
      { name: {es: 'Maicena (opcional)', en: 'Cornstarch (optional)', pt: 'Amido de milho (opcional)', qu: 'Maicena (opcional)'}, amount: 10, unit: 'g' }
    ],
    steps: [
      {es: 'En la batidora colocar la yuca y tritúralo ligeramente con la batidora o con un tenedor. Agrega los huevos, el queso rallado, la leche, la manteca, la sal y el polvo de hornear. Una vez colocados todos los ingredientes mezcla bien hasta obtener una masa espesa y moldeable. Si está muy suelta, añade un poco de maicena o almidón de yuca.', en: 'In the blender, place the yuca and grind it lightly with the blender or with a fork. Add the eggs, grated cheese, milk, lard, salt and baking powder. Once all ingredients are added, mix well until you get a thick and moldable dough. If it\'s too loose, add a little cornstarch or yuca starch.', pt: 'No liquidificador, coloque a mandioca e triture levemente com o liquidificador ou com um garfo. Adicione os ovos, queijo ralado, leite, banha, sal e fermento em pó. Uma vez adicionados todos os ingredientes, misture bem até obter uma massa espessa e moldável. Se estiver muito mole, adicione um pouco de amido de milho ou amido de mandioca.', qu: 'Batidorapi yucata churay hinaspa batidorawan utaq tenedorwan pisi k\'utuy. Runtu, qisu k\'utusqa, ñuñu, manteca, kachi, hornear polvos yapay. Llapa ingredientes churaruspa, sumaq chaqruy hatun moldeable masa kananpaq. Suelto ruwakuptinqa, pisi maicena utaq yuca almidón yapay.'},
      {es: 'Con las manos húmedas o una cuchara, forma bolitas o tortitas pequeñas y colócalas sobre una bandeja engrasada o con papel manteca.', en: 'With wet hands or a spoon, form small balls or little cakes and place them on a greased tray or with parchment paper.', pt: 'Com as mãos úmidas ou uma colher, forme bolinhas ou tortinhas pequenas e coloque-as sobre uma assadeira untada ou com papel manteiga.', qu: 'Chuya makikunawan utaq cucharawan, huch\'uy bolitas utaq tortitas ruray hinaspa bandeja grasasqa utaq papel manteca hawapi churay.'},
      {es: 'Precalienta el horno a 180 °C. Una vez el horno listo, hornea durante 25–30 minutos, o hasta que estén doraditos por fuera y cocidos por dentro.', en: 'Preheat the oven to 180 °C. Once the oven is ready, bake for 25–30 minutes, or until they are golden on the outside and cooked inside.', pt: 'Preaqueça o forno a 180 °C. Uma vez que o forno esteja pronto, asse por 25–30 minutos, ou até que estejam dourados por fora e cozidos por dentro.', qu: 'Hornota 180 °C ukhupi qhichuy. Horno listo kaptinqa, pichqa chunka-kimsa chunka minuto horneaspa, hawanpi q\'ello ukhupi qhichusqa kama.'},
      {es: 'Deja enfriar unos minutos y degusta.', en: 'Let cool for a few minutes and enjoy.', pt: 'Deixe esfriar por alguns minutos e desfrute.', qu: 'Pisi minuto chirisachiy hinaspa kusikuy.'}
    ],
    videoUrl: 'https://youtu.be/mCj68-IlyV8?si=o6Dfpx_aREK5JAHW',
    videoCredit: 'La cocina de Paola',
    department: 'pando'
  },
  {
    id: 'torta-platano',
    name: {
      es: 'Torta de Plátano',
      en: 'Banana Cake',
      pt: 'Torta de Banana',
      qu: 'Platanopa Torta'
    },
    description: {
      es: 'Deliciosa torta casera hecha con plátanos maduros bien dulces, perfecta para acompañar con café',
      en: 'Delicious homemade cake made with very sweet ripe bananas, perfect to accompany with coffee',
      pt: 'Deliciosa torta caseira feita com bananas maduras bem doces, perfeita para acompanhar com café',
      qu: 'Sumaq wasi torta platano puqusqa misk\'i misk\'iwan rurasqa, café kaqwan sumaq'
    },
    categoryId: 'postres',
    defaultPortions: 5,
    image: '/images/Torta de Plátano.jpg',
    ingredients: [
      { name: {es: 'Plátanos maduros grandes', en: 'Large ripe bananas', pt: 'Bananas maduras grandes', qu: 'Hatun platano puqusqa'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Azúcar (opcional)', en: 'Sugar (optional)', pt: 'Açúcar (opcional)', qu: 'Asukar (opcional)'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Canela en polvo (opcional)', en: 'Cinnamon powder (optional)', pt: 'Canela em pó (opcional)', qu: 'Canela polvos (opcional)'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Queso criollo rallado', en: 'Grated creole cheese', pt: 'Queijo crioulo ralado', qu: 'Qisu criollo k\'utusqa'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Mantequilla o aceite', en: 'Butter or oil', pt: 'Manteiga ou óleo', qu: 'Mantequilla utaq aceite'}, amount: 50, unit: 'g' }
    ],
    steps: [
      {es: 'Pela bien los plátanos maduros y procésalos hasta hacer un puré. Añade los huevos y el queso rallado, procede a licuar hasta obtener una mezcla homogénea.', en: 'Peel the ripe bananas well and process them until you make a purée. Add the eggs and grated cheese, proceed to blend until you get a homogeneous mixture.', pt: 'Descasque bem as bananas maduras e processe-as até fazer um purê. Adicione os ovos e o queijo ralado, proceda a bater até obter uma mistura homogênea.', qu: 'Platano puqusqata sumaq qallay hinaspa puré kama ruway. Runtu, qisu k\'utusqa yapay, sumaq chaqrusqa masa kananpaq licuay.'},
      {es: 'Vierte la mezcla en el molde engrasado y agrega la otra mitad de queso por encima si deseas.', en: 'Pour the mixture into the greased mold and add the other half of cheese on top if desired.', pt: 'Despeje a mistura na forma untada e adicione a outra metade do queijo por cima se desejar.', qu: 'Masa grasa molde ukhupi hich\'ay hinaspa wak chawpi qisu hawanpi churay munaspaqa.'},
      {es: 'Precalienta el horno a 180 °C (350 °F). Vierte la mezcla en un molde engrasado y enharinado, déjalo hornear por 35 a 45 minutos, o hasta que al insertar un palillo, salga limpio.', en: 'Preheat the oven to 180 °C (350 °F). Pour the mixture into a greased and floured mold, let it bake for 35 to 45 minutes, or until when inserting a toothpick, it comes out clean.', pt: 'Preaqueça o forno a 180 °C (350 °F). Despeje a mistura em uma forma untada e enfarinhada, deixe assar por 35 a 45 minutos, ou até que ao inserir um palito, saia limpo.', qu: 'Hornota 180 °C (350 °F) ukhupi qhichuy. Masa grasa hinaspa harina molde ukhupi hich\'ay, kimsa chunka pichqa - pichqa chunka minuto horneaspa, palillo churaspa ch\'uya lluqsiykama.'},
      {es: 'Deja enfriar antes de desmoldar. Sirve sola o con un poco de miel o café.', en: 'Let cool before unmolding. Serve alone or with a little honey or coffee.', pt: 'Deixe esfriar antes de desenformar. Sirva sozinha ou com um pouco de mel ou café.', qu: 'Moldemanta hurqay ñawpaqpi chirisachiy. Sapallan utaq pisi miel utaq café kaqwan puchkay.'}
    ],
    videoUrl: 'https://youtu.be/WuWldUV51d4?si=sLCafEg4cYzb2tey',
    videoCredit: 'recetatube',
    department: 'pando'
  },
  {
    id: 'bolitas-yuca-miel',
    name: {
      es: 'Bolitas de Yuca y Miel',
      en: 'Yuca and Honey Balls',
      pt: 'Bolinhas de Mandioca e Mel',
      qu: 'Yuca Mielwan Bolitas'
    },
    description: {
      es: 'Deliciosas bolitas dulces hechas con yuca majada y miel, rellenas de queso y opcionalmente cubiertas con coco',
      en: 'Delicious sweet balls made with mashed yuca and honey, filled with cheese and optionally covered with coconut',
      pt: 'Deliciosas bolinhas doces feitas com mandioca amassada e mel, recheadas com queijo e opcionalmente cobertas com coco',
      qu: 'Sumaq misk\'i bolitas yuca tanqasqawan mielwan rurasqa, qisu hunt\'asqa hinaspa coco qatarisqa'
    },
    categoryId: 'postres',
    defaultPortions: 5,
    image: '/images/Bolitas de Yuca y Miel.jpg',
    ingredients: [
      { name: {es: 'Yuca cocida y majada', en: 'Cooked and mashed yuca', pt: 'Mandioca cozida e amassada', qu: 'Yuca qhichusqa tanqasqa'}, amount: 3, unit: 'tazas' },
      { name: {es: 'Miel de caña', en: 'Cane honey', pt: 'Mel de cana', qu: 'Kañapa miel'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Mantequilla o aceite vegetal', en: 'Butter or vegetable oil', pt: 'Manteiga ou óleo vegetal', qu: 'Mantequilla utaq verdura aceite'}, amount: 1, unit: 'barra' },
      { name: {es: 'Coco rallado (opcional)', en: 'Grated coconut (optional)', pt: 'Coco ralado (opcional)', qu: 'Coco k\'utusqa (opcional)'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 10, unit: 'g' },
      { name: {es: 'Canela en polvo (opcional)', en: 'Cinnamon powder (optional)', pt: 'Canela em pó (opcional)', qu: 'Canela polvos (opcional)'}, amount: 1, unit: 'g' },
      { name: {es: 'Harina', en: 'Flour', pt: 'Farinha', qu: 'Harina'}, amount: 1, unit: 'taza' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Queso', en: 'Cheese', pt: 'Queijo', qu: 'Qisu'}, amount: 0.5, unit: 'taza' }
    ],
    steps: [
      {es: 'Pela y lava la yuca, ponla a hervirla en agua con sal hasta que esté bien suave. Retira el centro fibroso y mája la caliente hasta obtener un puré liso.', en: 'Peel and wash the yuca, boil it in salted water until it is very soft. Remove the fibrous center and mash it hot until you get a smooth purée.', pt: 'Descasque e lave a mandioca, ferva-a em água com sal até que esteja bem macia. Retire o centro fibroso e amasse-a quente até obter um purê liso.', qu: 'Yucata qallay hinaspa llump\'ay, kachi yakupi hichuykuy llamp\'u kama. Fibra chawpinta hurquy hinaspa kunka puré kama tanqay.'},
      {es: 'En un bol, mezcla la yuca majada con la miel de caña, mantequilla, huevo, harina y coco rallado (si usas). Mezcla bien hasta que todo esté integrado y puedas formar una masa firme pero moldeable.', en: 'In a bowl, mix the mashed yuca with cane honey, butter, egg, flour and grated coconut (if using). Mix well until everything is integrated and you can form a firm but moldable dough.', pt: 'Em uma tigela, misture a mandioca amassada com mel de cana, manteiga, ovo, farinha e coco ralado (se usar). Misture bem até que tudo esteja integrado e você possa formar uma massa firme mas moldável.', qu: 'Huk mikhunanapi, yuca tanqasqa kañapa miel, mantequilla, runtu, harina, coco k\'utusqa (llamk\'aspaqa) chaqruy. Sumaq chaqruy llapa huñusqa masa sinchi ichaqa moldeable kananpaq.'},
      {es: 'Con las manos ligeramente engrasadas, forma bolitas del tamaño de una nuez y adentro pon un trozo de queso.', en: 'With lightly greased hands, form walnut-sized balls and put a piece of cheese inside.', pt: 'Com as mãos levemente untadas, forme bolinhas do tamanho de uma noz e coloque um pedaço de queijo dentro.', qu: 'Pisi grasa makikunawan, nuez hinata bolitas ruray hinaspa ukhupi qisu t\'aqata churay.'},
      {es: 'Si deseas, puedes pasar las bolitas por coco rallado extra o espolvorear con canela.', en: 'If you wish, you can roll the balls in extra grated coconut or sprinkle with cinnamon.', pt: 'Se desejar, pode passar as bolinhas em coco ralado extra ou polvilhar com canela.', qu: 'Munaspaqa, bolitas yapasqa coco k\'utusqa ukhupi muyuchiy utaq canela ch\'allay.'},
      {es: 'Freír y servir: Deja enfriar a temperatura ambiente. Sirve como postre o merienda.', en: 'Fry and serve: Let cool to room temperature. Serve as dessert or snack.', pt: 'Fritar e servir: Deixe esfriar à temperatura ambiente. Sirva como sobremesa ou lanche.', qu: 'Fríy hinaspa puchkay: Wasi temperatura ukhupi chirisachiy. Postre utaq merienda hina puchkay.'}
    ],
    videoUrl: 'https://youtu.be/Hvf_zK5nNIc?si=waMpedqZZLg-fljr',
    videoCredit: 'Chef Darianny',
    department: 'pando'
  },
  {
    id: 'copoazu-jugo',
    name: {
      es: 'Copoazú - Jugo típico de Pando',
      en: 'Copoazú - Typical Pando Juice',
      pt: 'Copoazú - Suco típico de Pando',
      qu: 'Copoazú - Pandomanta típico jugo'
    },
    description: {
      es: 'Refrescante jugo tradicional amazónico hecho con la pulpa del copoazú, fruta típica de Pando',
      en: 'Refreshing traditional Amazonian juice made with copoazú pulp, a typical fruit from Pando',
      pt: 'Suco tradicional amazônico refrescante feito com polpa de copoazú, fruta típica de Pando',
      qu: 'Sumaq tradicional amazónico jugo copoazú aycha kaqwan rurasqa, Pando departamentomanta típico ruruy'
    },
    categoryId: 'Bebidas',
    defaultPortions: 10,
    image: '/images/Copoazú.jpg',
    ingredients: [
      { name: {es: 'Copoazú', en: 'Copoazú fruit', pt: 'Copoazú', qu: 'Copoazú ruruy'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Agua fría', en: 'Cold water', pt: 'Água fria', qu: 'Chiri yaku'}, amount: 2, unit: 'litros' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 10, unit: 'cucharadas' },
      { name: {es: 'Hielo', en: 'Ice', pt: 'Gelo', qu: 'Chuya'}, amount: 2, unit: 'kg' },
      { name: {es: 'Esencia de vainilla (opcional)', en: 'Vanilla essence (optional)', pt: 'Essência de baunilha (opcional)', qu: 'Vainilla esencia (opcional)'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Canela en polvo (opcional)', en: 'Cinnamon powder (optional)', pt: 'Canela em pó (opcional)', qu: 'Canela polvos (opcional)'}, amount: 1, unit: 'pizca' }
    ],
    steps: [
      {es: 'Abre el copoazú y extrae la pulpa blanca del copoazú en un recipiente limpio.', en: 'Open the copoazú and extract the white pulp of the copoazú into a clean container.', pt: 'Abra o copoazú e extraia a polpa branca do copoazú em um recipiente limpo.', qu: 'Copoazú kichay hinaspa yuraq aycha ch\'uya mikhunanapi hurquy.'},
      {es: 'Ralla o licúa la pulpa blanca del copoazú con un poco de su propia agua hasta que quede bien triturada.', en: 'Grate or blend the white pulp of the copoazú with a little of its own water until it is well crushed.', pt: 'Rale ou bata a polpa branca do copoazú com um pouco de sua própria água até que fique bem triturada.', qu: 'Copoazú yuraq aycha k\'utuy utaq licuy pisi kikin yakuwan sumaq k\'utusqa kama.'},
      {es: 'Cuela la mezcla en una jarra, añade el agua y el azúcar.', en: 'Strain the mixture into a pitcher, add the water and sugar.', pt: 'Coe a mistura em uma jarra, adicione a água e o açúcar.', qu: 'Chaqrusqa jarra ukhupi suyuy, yaku asukar yapay.'},
      {es: 'Agrega hielo y, si deseas, unas gotas de vainilla o una pizca de canela para dar un toque especial.', en: 'Add ice and, if you wish, a few drops of vanilla or a pinch of cinnamon to give a special touch.', pt: 'Adicione gelo e, se desejar, algumas gotas de baunilha ou uma pitada de canela para dar um toque especial.', qu: 'Chuya yapay hinaspa, munaspaqa, pisi vainilla utaq pisi canela especial toque qananpaq.'},
      {es: 'Sirve frío en vasos grandes.', en: 'Serve cold in large glasses.', pt: 'Sirva gelado em copos grandes.', qu: 'Chiri hatun vasos ukhupi puchkay.'}
    ],
    videoUrl: 'https://youtu.be/J20PiwCyP7Q?feature=shared',
    videoCredit: 'Ana Maria Rivas Serrudo',
    department: 'pando'
  },
  {
    id: 'sopa-puchero',
    name: {
      es: 'Sopa de Puchero',
      en: 'Puchero Soup',
      pt: 'Sopa de Puchero',
      qu: 'Puchero Chupi'
    },
    description: {
      es: 'Tradicional sopa chuquisaqueña con carne, chuño, garbanzos y arroz, servida con papa',
      en: 'Traditional soup from Chuquisaca with meat, chuño, chickpeas and rice, served with potato',
      pt: 'Sopa tradicional de Chuquisaca com carne, chuño, grão-de-bico e arroz, servida com batata',
      qu: 'Chuquisacamanta tradicional chupi aycha, chuño, garbanzo, arrozwan, papawan puchkasqa'
    },
    categoryId: 'Sopas',
    defaultPortions: 6,
    image: '/images/Sopa de Puchero.jpg',
    ingredients: [
      { name: {es: 'Carne de res o cordero', en: 'Beef or lamb meat', pt: 'Carne bovina ou cordeiro', qu: 'Wakra utaq llama aycha'}, amount: 1, unit: 'kg' },
      { name: {es: 'Chuño remojado y pelado', en: 'Soaked and peeled chuño', pt: 'Chuño embebido e descascado', qu: 'Chuño chullunka qallay'}, amount: 1, unit: 'taza' },
      { name: {es: 'Garbanzo remojado', en: 'Soaked chickpeas', pt: 'Grão-de-bico embebido', qu: 'Garbanzo chullunka'}, amount: 1, unit: 'taza' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 1, unit: 'taza' },
      { name: {es: 'Papa mediana', en: 'Medium potato', pt: 'Batata média', qu: 'Chawpi papa'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Cebolla verde', en: 'Green onion', pt: 'Cebola verde', qu: 'Q\'umir sankalla'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'al gusto' }
    ],
    steps: [
      {es: 'Hierve la carne en agua con sal hasta que esté tierna.', en: 'Boil the meat in salted water until tender.', pt: 'Ferva a carne em água com sal até ficar macia.', qu: 'Aycha kachi yakupi hichuy llamp\'u kama.'},
      {es: 'En otra olla, hierve el chuño con sal hasta que esté cocido.', en: 'In another pot, boil the chuño with salt until cooked.', pt: 'Em outra panela, ferva o chuño com sal até cozinhar.', qu: 'Wak qirupi, chuño kachi kaqwan hichuy qhichusqa kama.'},
      {es: 'Pica cebolla verde, apio y ajo, y añádelos a la olla del puchero con la carne.', en: 'Chop green onion, celery and garlic, and add them to the puchero pot with the meat.', pt: 'Pique cebola verde, aipo e alho, e adicione-os à panela do puchero com a carne.', qu: 'Q\'umir sankalla, apio, ayuq k\'utuy hinaspa puchero qiru aycha kaqman yapay.'},
      {es: 'Remoja el arroz en un colador por 15 minutos, luego hiérvelo aparte con sal.', en: 'Soak the rice in a strainer for 15 minutes, then boil it separately with salt.', pt: 'Deixe o arroz de molho em uma peneira por 15 minutos, depois ferva-o separadamente com sal.', qu: 'Arroz colador ukhupi chunka pichqa minuto chulluy, chaymanta sapalla kachi kaqwan hichuy.'},
      {es: 'En la olla del arroz, añade el garbanzo para que se cocine junto.', en: 'In the rice pot, add the chickpeas to cook together.', pt: 'Na panela do arroz, adicione o grão-de-bico para cozinhar junto.', qu: 'Arroz qirupi, garbanzo yapay kuska qhichunanpaq.'},
      {es: 'En otra olla, cocina la papa con sal hasta que esté suave.', en: 'In another pot, cook the potato with salt until soft.', pt: 'Em outra panela, cozinhe a batata com sal até ficar macia.', qu: 'Wak qirupi, papa kachi kaqwan qhichuy llamp\'u kama.'},
      {es: 'Al estar todo cocido, emplata: papa, chuño, arroz con garbanzo y el caldo del puchero con carne.', en: 'When everything is cooked, plate: potato, chuño, rice with chickpeas and the puchero broth with meat.', pt: 'Quando tudo estiver cozido, emprate: batata, chuño, arroz com grão-de-bico e o caldo do puchero com carne.', qu: 'Llapa qhichusqa kaptinqa, platopi churay: papa, chuño, arroz garbanzo kaqwan, puchero caldo aycha kaqwan.'}
    ],
    videoUrl: 'https://youtu.be/83wmja8ipQg?si=pbMheC_ju-No-HdI',
    videoCredit: 'Mi Ollita de Barro',
    department: 'chuquisaca'
  },
  {
    id: 'chorizo-chuquisaqueno',
    name: {
      es: 'Chorizo Chuquisaqueño',
      en: 'Chuquisaca Style Chorizo',
      pt: 'Chorizo Chuquisaqueño',
      qu: 'Chuquisaca Chorizo'
    },
    description: {
      es: 'Tradicional sándwich chuquisaqueño con chorizo frito y ensalada fresca en pan marraqueta',
      en: 'Traditional Chuquisaca sandwich with fried chorizo and fresh salad in marraqueta bread',
      pt: 'Sanduíche tradicional de Chuquisaca com chorizo frito e salada fresca em pão marraqueta',
      qu: 'Chuquisacamanta tradicional sandwich chorizo frito, musuq salada marraqueta t\'antawan'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Chorizo Chuquisaqueño.jpg',
    ingredients: [
      { name: {es: 'Chorizo', en: 'Chorizo sausage', pt: 'Chorizo', qu: 'Chorizo'}, amount: 1, unit: 'kilo' },
      { name: {es: 'Pan marraqueta o pan de batalla', en: 'Marraqueta or battle bread', pt: 'Pão marraqueta ou pão de batalha', qu: 'Marraqueta t\'anta utaq batalla t\'anta'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Lechuga', en: 'Lettuce', pt: 'Alface', qu: 'Lechuga'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Tomate', en: 'Tomato', pt: 'Tomate', qu: 'Tomate'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Locoto', en: 'Locoto pepper', pt: 'Pimenta locoto', qu: 'Luqutu'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aceite'}, amount: 16, unit: 'ml' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 10, unit: 'g' }
    ],
    steps: [
      {es: 'Fríe el chorizo en una sartén hasta que esté dorado y bien cocido.', en: 'Fry the chorizo in a pan until it is golden and well cooked.', pt: 'Frite o chorizo em uma frigideira até que esteja dourado e bem cozido.', qu: 'Chorizo sartén ukhupi fríy q\'ello hinaspa sumaq qhichusqa kama.'},
      {es: 'Prepara una ensalada con lechuga, tomate, cebolla, locoto, aceite y sal.', en: 'Prepare a salad with lettuce, tomato, onion, locoto, oil and salt.', pt: 'Prepare uma salada com alface, tomate, cebola, locoto, óleo e sal.', qu: 'Ensalada wakichiy lechuga, tomate, sankalla, luqutu, aceite, kachi kaqwan.'},
      {es: 'Abre el pan, coloca la ensalada y luego el chorizo encima.', en: 'Open the bread, place the salad and then the chorizo on top.', pt: 'Abra o pão, coloque a salada e depois o chorizo por cima.', qu: 'T\'anta kichay, ensalada churay chaymanta chorizo hawanpi churay.'},
      {es: 'Sirve caliente y ¡a disfrutar!', en: 'Serve hot and enjoy!', pt: 'Sirva quente e desfrute!', qu: 'Kunka puchkay hinaspa kusikuy!'}
    ],
    videoUrl: 'https://youtu.be/YZo8BDrZSjs?si=usgErW_AIHk-WxV_',
    videoCredit: 'Cocina Fácil Con Ruth',
    department: 'chuquisaca'
  },
  {
    id: 'mondongo-chuquisaqueno',
    name: {
      es: 'Mondongo Chuquisaqueño',
      en: 'Chuquisaca Style Tripe',
      pt: 'Mondongo Chuquisaqueño',
      qu: 'Chuquisaca Mondongo'
    },
    description: {
      es: 'Tradicional plato chuquisaqueño con carne y cuero de cerdo, mote sazonado y papas, servido con ají colorado',
      en: 'Traditional Chuquisaca dish with pork meat and skin, seasoned hominy and potatoes, served with red pepper sauce',
      pt: 'Prato tradicional de Chuquisaca com carne e couro de porco, milho cozido temperado e batatas, servido com pimenta vermelha',
      qu: 'Chuquisacamanta tradicional mikuy kuchi aycha, kuchi qarawan, mote sazonado, papawan, puka ají kaqwan'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Mondongo Chuquisaqueño.jpg',
    ingredients: [
      { name: {es: 'Carne de cerdo', en: 'Pork meat', pt: 'Carne de porco', qu: 'Kuchi aycha'}, amount: 1, unit: 'kg' },
      { name: {es: 'Cuero de cerdo', en: 'Pork skin', pt: 'Couro de porco', qu: 'Kuchi qara'}, amount: 500, unit: 'g' },
      { name: {es: 'Mote cocido', en: 'Cooked hominy', pt: 'Milho cozido', qu: 'Mote qhichusqa'}, amount: 500, unit: 'g' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Ají colorado molido', en: 'Ground red pepper', pt: 'Pimenta vermelha moída', qu: 'Puka ají k\'utusqa'}, amount: 40, unit: 'g' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 3, unit: 'dientes' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 1, unit: 'g' },
      { name: {es: 'Palillo', en: 'Turmeric', pt: 'Açafrão', qu: 'Palillo'}, amount: 1.5, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 12, unit: 'g' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aceite'}, amount: 19, unit: 'ml' },
      { name: {es: 'Hierbabuena', en: 'Mint', pt: 'Hortelã', qu: 'Hierbabuena'}, amount: 7, unit: 'hojitas' }
    ],
    steps: [
      {es: 'Cuece el mote con el cuero de cerdo hasta que estén suaves.', en: 'Cook the hominy with the pork skin until they are soft.', pt: 'Cozinhe o milho com o couro de porco até que estejam macios.', qu: 'Mote kuchi qara kaqwan qhichuy llamp\'u kama.'},
      {es: 'Fríe la carne de cerdo con sal y luego termínala en manteca hasta que esté dorada.', en: 'Fry the pork meat with salt and then finish it in lard until golden.', pt: 'Frite a carne de porco com sal e depois finalize na banha até dourar.', qu: 'Kuchi aycha kachi kaqwan fríy chaymanta manteca ukhupi q\'ello kama tukuy.'},
      {es: 'Prepara un sofrito con cebolla, sal y palillo, y añádelo al mote cocido.', en: 'Prepare a sofrito with onion, salt and turmeric, and add it to the cooked hominy.', pt: 'Prepare um refogado com cebola, sal e açafrão, e adicione ao milho cozido.', qu: 'Sofrito wakichiy sankalla, kachi, palillo kaqwan, mote qhichusqaman yapay.'},
      {es: 'Muele ají con ajo y fríelo con comino y caldo. Añade hierbabuena y la carne frita.', en: 'Grind chili with garlic and fry it with cumin and broth. Add mint and the fried meat.', pt: 'Moa a pimenta com alho e refogue com cominho e caldo. Adicione hortelã e a carne frita.', qu: 'Ají ayuq kaqwan k\'utuy hinaspa comino, caldo kaqwan fríy. Hierbabuena, aycha frito yapay.'},
      {es: 'Cocina las papas aparte con sal hasta que estén tiernas.', en: 'Cook the potatoes separately with salt until tender.', pt: 'Cozinhe as batatas separadamente com sal até ficarem macias.', qu: 'Papa sapalla kachi kaqwan qhichuy llamp\'u kama.'},
      {es: 'Emplata: sirve la carne con ají, mote sazonado y papas cocidas.', en: 'Plate: serve the meat with chili sauce, seasoned hominy and cooked potatoes.', pt: 'Emprate: sirva a carne com molho de pimenta, milho temperado e batatas cozidas.', qu: 'Platopi churay: aycha ají kaqwan, mote sazonado, papa qhichusqa kaqwan puchkay.'}
    ],
    videoUrl: 'https://youtu.be/feXhHJaGsr0?si=mxL_k5zml0kmxjGG',
    videoCredit: 'Recetas de Melito',
    department: 'chuquisaca'
  },
  {
    id: 'karapecho',
    name: {
      es: 'K\'arapecho',
      en: 'K\'arapecho',
      pt: 'K\'arapecho',
      qu: 'K\'arapecho'
    },
    description: {
      es: 'Tradicional plato chuquisaqueño de matambre seco y frito, acompañado de mote, papas y huevos',
      en: 'Traditional Chuquisaca dish of dried and fried beef flank, accompanied by hominy, potatoes and eggs',
      pt: 'Prato tradicional de Chuquisaca de fraldinha seca e frita, acompanhada de milho, batatas e ovos',
      qu: 'Chuquisacamanta tradicional mikuy ch\'aki matambre frito, mote, papa, runtu kaqwan'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/K\'arapecho.jpg',
    ingredients: [
      { name: {es: 'Matambre (falda de res o cerdo)', en: 'Flank steak (beef or pork)', pt: 'Fraldinha (bovina ou suína)', qu: 'Matambre (wakra utaq kuchi)'}, amount: 1, unit: 'kg' },
      { name: {es: 'Limón', en: 'Lemon', pt: 'Limão', qu: 'Limón'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Papa', en: 'Potato', pt: 'Batata', qu: 'Papa'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Mote cocido', en: 'Cooked hominy', pt: 'Milho cozido', qu: 'Mote qhichusqa'}, amount: 500, unit: 'g' },
      { name: {es: 'Queso (opcional)', en: 'Cheese (optional)', pt: 'Queijo (opcional)', qu: 'Qisu (opcional)'}, amount: 150, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 11, unit: 'g' }
    ],
    steps: [
      {es: 'Sazona el matambre con sal y jugo de limón. Deja secar al aire libre hasta que esté firme y bien marcado.', en: 'Season the flank steak with salt and lemon juice. Let it air dry until it is firm and well marked.', pt: 'Tempere a fraldinha with sal e suco de limão. Deixe secar ao ar livre até que esteja firme e bem marcada.', qu: 'Matambre kachi, limón yaku kaqwan condimentay. Wayra ukhupi ch\'akichiy sinchi, sumaq marcasqa kama.'},
      {es: 'Fríe la carne en sartén hasta que esté dorada y crujiente.', en: 'Fry the meat in a pan until it is golden and crispy.', pt: 'Frite a carne em uma frigideira até que esteja dourada e crocante.', qu: 'Aycha sartén ukhupi fríy q\'ello, crujiente kama.'},
      {es: 'Cuece por separado el mote en agua con sal, las papas peladas y los huevos hasta que estén cocidos.', en: 'Cook separately the hominy in salted water, the peeled potatoes and the eggs until they are cooked.', pt: 'Cozinhe separadamente o milho em água com sal, as batatas descascadas e os ovos até que estejam cozidos.', qu: 'Sapalla qhichuy mote kachi yakupi, papa qallasqa, runtu qhichusqa kama.'},
      {es: 'Pela los huevos cocidos y córtalos por la mitad.', en: 'Peel the cooked eggs and cut them in half.', pt: 'Descasque os ovos cozidos e corte-os pela metade.', qu: 'Runtu qhichusqa qallay hinaspa chawpimanta k\'utuy.'},
      {es: 'Emplata a gusto: sirve el matambre frito acompañado de mote, papas cocidas, huevos y queso si deseas.', en: 'Plate to taste: serve the fried flank steak accompanied by hominy, cooked potatoes, eggs and cheese if desired.', pt: 'Emprate a gosto: sirva a fraldinha frita acompanhada de milho, batatas cozidas, ovos e queijo se desejar.', qu: 'Munasqayki hina platopi churay: matambre frito mote, papa qhichusqa, runtu, qisu kaqwan (munaspaqa) puchkay.'}
    ],
    videoUrl: 'https://youtu.be/JiDJcFnPhS4?si=nwOgvfUomXjsDVPa',
    videoCredit: 'Sabores Bolivianos',
    department: 'chuquisaca'
  },
  {
    id: 'aji-cumanda',
    name: {
      es: 'Ají de cumanda',
      en: 'Cumanda Chili',
      pt: 'Ají de cumanda',
      qu: 'Cumandapa Ají'
    },
    description: {
      es: 'Tradicional plato chuquisaqueño con frijoles, carne y ají, acompañado de arroz y yuca cocida',
      en: 'Traditional Chuquisaca dish with beans, meat and chili, accompanied by rice and cooked yuca',
      pt: 'Prato tradicional de Chuquisaca com feijão, carne e pimenta, acompanhado de arroz e mandioca cozida',
      qu: 'Chuquisacamanta tradicional mikuy frijol, aycha, ají kaqwan, arroz, yuca qhichusqa kaqwan'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Ají de cumanda.jpg',
    ingredients: [
      { name: {es: 'Frijoles', en: 'Beans', pt: 'Feijão', qu: 'Frijol'}, amount: 1, unit: 'kg' },
      { name: {es: 'Ají', en: 'Chili pepper', pt: 'Pimenta', qu: 'Ají'}, amount: 10, unit: 'vainas' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Sankalla'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 4, unit: 'cabecitas' },
      { name: {es: 'Carne', en: 'Meat', pt: 'Carne', qu: 'Aycha'}, amount: 300, unit: 'g' },
      { name: {es: 'Yuca', en: 'Cassava', pt: 'Mandioca', qu: 'Yuca'}, amount: 1, unit: 'kg' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 400, unit: 'g' },
      { name: {es: 'Perejil', en: 'Parsley', pt: 'Salsa', qu: 'Perejil'}, amount: 10, unit: 'g' },
      { name: {es: 'Cebolla verde', en: 'Green onion', pt: 'Cebola verde', qu: 'Q\'umir sankalla'}, amount: 40, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 11, unit: 'g' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aceite'}, amount: 14, unit: 'ml' }
    ],
    steps: [
      {es: 'Fríe la cebolla y el ajo en aceite caliente. Añade la carne en trozos y cocina hasta que dore.', en: 'Fry the onion and garlic in hot oil. Add the meat in pieces and cook until golden.', pt: 'Frite a cebola e o alho em óleo quente. Adicione a carne em pedaços e cozinhe até dourar.', qu: 'Sankalla, ayuq kunka aceite ukhupi fríy. Aycha t\'aqakunata yapay q\'ello kama qhichuy.'},
      {es: 'Agrega el ají molido, perejil y cebolla verde. Cocina a fuego medio removiendo constantemente.', en: 'Add the ground chili, parsley and green onion. Cook over medium heat stirring constantly.', pt: 'Adicione a pimenta moída, salsa e cebola verde. Cozinhe em fogo médio mexendo constantemente.', qu: 'Ají k\'utusqa, perejil, q\'umir sankalla yapay. Chawpi nina ukhupi sapa kuti kuyuchispa qhichuy.'},
      {es: 'En otra olla, hierve los frijoles con agua hasta que estén suaves y bien cocidos.', en: 'In another pot, boil the beans with water until they are soft and well cooked.', pt: 'Em outra panela, ferva o feijão com água até que estejam macios e bem cozidos.', qu: 'Wak qirupi, frijol yakuwan hichuy llamp\'u, sumaq qhichusqa kama.'},
      {es: 'Agrega parte del agua de los frijoles al ahogado de ají con carne. Mezcla y deja cocinar por 10 minutos.', en: 'Add part of the bean water to the chili and meat stew. Mix and let cook for 10 minutes.', pt: 'Adicione parte da água do feijão ao refogado de pimenta com carne. Misture e deixe cozinhar por 10 minutos.', qu: 'Frijolpa yakun chawpi ají aycha ahogadoman yapay. Chaqruy hinaspa chunka minuto qhichiy.'},
      {es: 'En ollas separadas, hierve la yuca pelada hasta que esté suave y prepara el arroz blanco.', en: 'In separate pots, boil the peeled yuca until soft and prepare white rice.', pt: 'Em panelas separadas, ferva a mandioca descascada até ficar macia e prepare arroz branco.', qu: 'Sapalla qirukunapi, yuca qallasqa hichuy llamp\'u kama hinaspa yuraq arroz wakichiy.'},
      {es: 'Sirve todo junto: frijoles con carne y ají, acompañado de arroz blanco y yuca cocida.', en: 'Serve everything together: beans with meat and chili, accompanied by white rice and cooked yuca.', pt: 'Sirva tudo junto: feijão com carne e pimenta, acompanhado de arroz branco e mandioca cozida.', qu: 'Llapanta kuska puchkay: frijol aycha ají kaqwan, yuraq arroz, yuca qhichusqa kaqwan.'}
    ],
    videoUrl: 'https://youtu.be/C4e4gy_y6EQ?si=URSOQgO_vpo6xX2w',
    videoCredit: 'Sabores Bolivianos',
    department: 'chuquisaca'
  },
  {
    id: 'tawa-tawas',
    name: {
      es: 'Tawa Tawas',
      en: 'Tawa Tawas',
      pt: 'Tawa Tawas',
      qu: 'Tawa Tawas'
    },
    description: {
      es: 'Tradicionales dulces fritos potosinos, crujientes y dorados, servidos con miel de caña o azúcar impalpable',
      en: 'Traditional Potosi fried sweets, crispy and golden, served with cane honey or powdered sugar',
      pt: 'Doces fritos tradicionais de Potosí, crocantes e dourados, servidos com mel de cana ou açúcar de confeiteiro',
      qu: 'Potosí tradicional misk\'i frito, crujiente q\'ello, kañapa miel utaq asukar polvos kaqwan'
    },
    categoryId: 'Reposteria',
    defaultPortions: 10,
    image: '/images/Tawa Tawas.png',
    ingredients: [
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigo harina'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Manteca o margarina', en: 'Lard or margarine', pt: 'Banha ou margarina', qu: 'Manteca utaq margarina'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Ñuñu'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'pizca' },
      { name: {es: 'Aceite para freír', en: 'Oil for frying', pt: 'Óleo para fritar', qu: 'Frínanpaq aceite'}, amount: 700, unit: 'ml' },
      { name: {es: 'Miel de caña o azúcar impalpable', en: 'Cane honey or powdered sugar', pt: 'Mel de cana ou açúcar de confeiteiro', qu: 'Kañapa miel utaq asukar polvos'}, amount: 150, unit: 'ml' }
    ],
    steps: [
      {es: 'Mezcla todos los ingredientes secos y líquidos en un bol. Amasa hasta lograr una masa suave y homogénea.', en: 'Mix all dry and liquid ingredients in a bowl. Knead until you achieve a smooth and homogeneous dough.', pt: 'Misture todos os ingredientes secos e líquidos em uma tigela. Amasse até obter uma massa lisa e homogênea.', qu: 'Llapa ch\'aki, yakusapa ingredientes mikhunanapi chaqruy. Tanqay sumaq, khuska masa kananpaq.'},
      {es: 'Deja reposar la masa durante 30 minutos, tapada con un paño limpio.', en: 'Let the dough rest for 30 minutes, covered with a clean cloth.', pt: 'Deixe a massa descansar por 30 minutos, coberta com um pano limpo.', qu: 'Masa kimsa chunka minuto samachiy, ch\'uya awaywan tapasqa.'},
      {es: 'Estira la masa con un rodillo hasta que quede delgada. Corta en rombos o rectángulos del tamaño deseado.', en: 'Roll out the dough with a rolling pin until thin. Cut into rhombuses or rectangles of desired size.', pt: 'Estenda a massa com um rolo até ficar fina. Corte em losangos ou retângulos do tamanho desejado.', qu: 'Masa rodillo kaqwan mast\'ay llañu kama. Rombo utaq rectángulo munasqa sayayniyuq k\'utuy.'},
      {es: 'Fríe las piezas en aceite caliente hasta que estén doradas y crujientes. Escurre sobre papel absorbente.', en: 'Fry the pieces in hot oil until golden and crispy. Drain on absorbent paper.', pt: 'Frite os pedaços em óleo quente até ficarem dourados e crocantes. Escorra em papel absorvente.', qu: 'T\'aqakuna kunka aceite ukhupi fríy q\'ello, crujiente kama. Papel absorbente hawapi ch\'ulluy.'},
      {es: 'Sirve caliente acompañado de miel de caña o espolvorea con azúcar impalpable al gusto.', en: 'Serve hot accompanied by cane honey or sprinkle with powdered sugar to taste.', pt: 'Sirva quente acompanhado de mel de cana ou polvilhe com açúcar de confeiteiro a gosto.', qu: 'Kunka puchkay kañapa miel kaqwan utaq asukar polvos munasqayki hina ch\'allay.'}
    ],
    videoUrl: 'https://youtu.be/JYsxQ8AIuIw?si=Wg5_yYBffLslqASd',
    videoCredit: 'Cocina con Disha',
    department: 'potosi'
  },
  {
    id: 'rosquetes-sucrenses',
    name: {
      es: 'Rosquetes Sucrenses',
      en: 'Sucre Rosquetes',
      pt: 'Rosquetes Sucrenses',
      qu: 'Sucre Rosquetes'
    },
    description: {
      es: 'Tradicionales rosquetes de Sucre, dulces horneados con anís y glaseados con azúcar impalpable, típicos de la repostería chuquisaqueña',
      en: 'Traditional Sucre rosquetes, baked sweets with anise and glazed with powdered sugar, typical of Chuquisaca pastry',
      pt: 'Rosquetes tradicionais de Sucre, doces assados com anis e glaceados com açúcar de confeiteiro, típicos da confeitaria de Chuquisaca',
      qu: 'Sucrep tradicional rosquetes, anís kaqwan horneasqa misk\'i, asukar polvos kaqwan glaseado, Chuquisacamanta repostería'
    },
    categoryId: 'Reposteria',
    defaultPortions: 15,
    image: '/images/Rosquetes Sucrenses.jpg',
    ingredients: [
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 12, unit: 'unidades' },
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigo harina'}, amount: 1, unit: 'kg' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Anís en grano', en: 'Anise seeds', pt: 'Anis em grão', qu: 'Anís muhu'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Manteca o grasa vegetal', en: 'Lard or vegetable shortening', pt: 'Banha ou gordura vegetal', qu: 'Manteca utaq verdura grasa'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Polvo de hornear', en: 'Baking powder', pt: 'Fermento em pó', qu: 'Hornear polvos'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'cantidad necesaria' },
      { name: {es: 'Azúcar impalpable para glasear', en: 'Powdered sugar for glazing', pt: 'Açúcar de confeiteiro para glacear', qu: 'Asukar polvos glaseanapaq'}, amount: 1, unit: 'cantidad necesaria' }
    ],
    steps: [
      {es: 'Bate las claras a punto nieve, luego agrega las yemas una a una, batiendo constantemente hasta obtener una mezcla espumosa.', en: 'Beat the egg whites to stiff peaks, then add the yolks one by one, beating constantly until you get a foamy mixture.', pt: 'Bata as claras em neve, depois adicione as gemas uma a uma, batendo constantemente até obter uma mistura espumosa.', qu: 'Runtu yuraq batiy nieve hina, chaymanta q\'illu hukllata yapay, sapa kuti batispa espumoso chaqrusqa kama.'},
      {es: 'Incorpora poco a poco el azúcar y continúa batiendo hasta que la mezcla esté bien integrada y brillante.', en: 'Gradually incorporate the sugar and continue beating until the mixture is well integrated and shiny.', pt: 'Incorpore aos poucos o açúcar e continue batendo até que a mistura esteja bem integrada e brilhante.', qu: 'Pisillata asukar yapay hinaspa batiy chaqrusqa sumaq huñusqa, llimp\'i kama.'},
      {es: 'Agrega la manteca derretida y el anís molido o ligeramente triturado. Mezcla suavemente.', en: 'Add the melted lard and the ground or lightly crushed anise. Mix gently.', pt: 'Adicione a banha derretida e o anis moído ou levemente triturado. Misture suavemente.', qu: 'Manteca ch\'ullasqa, anís k\'utusqa utaq pisi tanqasqa yapay. Sumaqlla chaqruy.'},
      {es: 'Añade la harina cernida con el polvo de hornear y amasa hasta obtener una masa elástica y suave.', en: 'Add the sifted flour with baking powder and knead until you get an elastic and smooth dough.', pt: 'Adicione a farinha peneirada com o fermento em pó e amasse até obter uma massa elástica e lisa.', qu: 'Harina suyusqa hornear polvos kaqwan yapay hinaspa tanqay elástica sumaq masa kananpaq.'},
      {es: 'Forma rosquetes con la masa, hiérvelos en agua caliente hasta que floten en la superficie, luego escúrrelos bien.', en: 'Shape rosquetes with the dough, boil them in hot water until they float on the surface, then drain them well.', pt: 'Forme rosquetes com a massa, ferva-os em água quente até que flutuem na superfície, depois escorra-os bem.', qu: 'Masa kaqwan rosquetes ruray, kunka yakupi hichuy hawanpi puririykama, chaymanta sumaq ch\'ulluy.'},
      {es: 'Hornea a temperatura media hasta que estén ligeramente dorados y cocidos por dentro.', en: 'Bake at medium temperature until they are lightly golden and cooked inside.', pt: 'Asse em temperatura média até que estejam levemente dourados e cozidos por dentro.', qu: 'Chawpi temperatura ukhupi horneaspa pisi q\'ello, ukhupi qhichusqa kama.'},
      {es: 'Glasea con azúcar impalpable disuelta en agua caliente para hacer un baño blanco y deja secar completamente.', en: 'Glaze with powdered sugar dissolved in hot water to make a white coating and let dry completely.', pt: 'Glaceie com açúcar de confeiteiro dissolvido em água quente para fazer uma cobertura branca e deixe secar completamente.', qu: 'Asukar polvos kunka yakupi ch\'ullasqa kaqwan glasear yuraq baño ruranpaq hinaspa hunt\'a ch\'akichiy.'}
    ],
    videoUrl: 'https://youtu.be/G_1HNUtMb9Q?si=58M_dr9CR_OJ-67h',
    videoCredit: 'Sabores Bolivianos',
    department: 'chuquisaca'
  },
  {
    id: 'alfeniques-sucrenses',
    name: {
      es: 'Alfeñiques Sucrenses',
      en: 'Sucre Alfeñiques',
      pt: 'Alfeñiques Sucrenses',
      qu: 'Sucre Alfeñiques'
    },
    description: {
      es: 'Tradicionales dulces sucrenses de azúcar estirada, blancos y brillantes, típicos de la confitería colonial chuquisaqueña',
      en: 'Traditional Sucre sugar candies made from pulled sugar, white and shiny, typical of colonial Chuquisaca confectionery',
      pt: 'Doces tradicionais de Sucre feitos de açúcar esticado, brancos e brilhantes, típicos da confeitaria colonial de Chuquisaca',
      qu: 'Sucrep tradicional misk\'i asukar mast\'asqa kaqwan, yuraq llimp\'i, Chuquisacamanta colonial confitería'
    },
    categoryId: 'Reposteria',
    defaultPortions: 10,
    image: '/images/Alfeñiques Sucrenses.jpg',
    ingredients: [
      { name: {es: 'Azúcar blanca', en: 'White sugar', pt: 'Açúcar branco', qu: 'Yuraq asukar'}, amount: 500, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Jugo de limón', en: 'Lemon juice', pt: 'Suco de limão', qu: 'Limón yaku'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Colorante vegetal (opcional)', en: 'Vegetable coloring (optional)', pt: 'Corante vegetal (opcional)', qu: 'Verdura colorante (opcional)'}, amount: 0.4, unit: 'g' }
    ],
    steps: [
      {es: 'Coloca en una olla el azúcar, el agua y el jugo de limón. Mezcla bien todos los ingredientes.', en: 'Place the sugar, water and lemon juice in a pot. Mix all ingredients well.', pt: 'Coloque em uma panela o açúcar, a água e o suco de limão. Misture bem todos os ingredientes.', qu: 'Qirupi asukar, yaku, limón yaku churay. Llapa ingredientes sumaq chaqruy.'},
      {es: 'Hierve la mezcla hasta obtener un almíbar espeso a punto de bola dura (aproximadamente 120°C).', en: 'Boil the mixture until you get a thick syrup at hard ball stage (approximately 120°C).', pt: 'Ferva a mistura até obter uma calda espessa no ponto de bola dura (aproximadamente 120°C).', qu: 'Chaqrusqa hichuy hatun almíbar bola dura punto kama (120°C yaqa).'},
      {es: 'Vacía el almíbar sobre una superficie ligeramente aceitada y deja enfriar un poco hasta que puedas manipularlo.', en: 'Pour the syrup onto a lightly oiled surface and let it cool slightly until you can handle it.', pt: 'Despeje a calda sobre uma superfície levemente oleada e deixe esfriar um pouco até que você possa manuseá-la.', qu: 'Almíbar pisi aceite hawapi hich\'ay hinaspa pisi chirisachiy llamk\'ayta atikama.'},
      {es: 'Estira y amasa el caramelo repetidamente hasta que cambie de color transparente a blanco opaco y brillante.', en: 'Stretch and knead the caramel repeatedly until it changes from transparent to opaque white and shiny.', pt: 'Estique e amasse o caramelo repetidamente até que mude de transparente para branco opaco e brilhante.', qu: 'Caramelo mast\'ay hinaspa tanqay sapa kuti ch\'uya kaqmanta yuraq opaco llimp\'i kama tikrakama.'},
      {es: 'Forma bastones, figuras o corta en pequeños trozos según tu preferencia y deja endurecer completamente.', en: 'Shape into sticks, figures or cut into small pieces according to your preference and let harden completely.', pt: 'Forme bastões, figuras ou corte em pequenos pedaços conforme sua preferência e deixe endurecer completamente.', qu: 'Bastones, siq\'ikuna ruray utaq huch\'uy t\'aqakuna k\'utuy munasqayki hina hinaspa hunt\'a sinchiyachiy.'}
    ],
    videoUrl: 'https://youtu.be/jSCBdA7jl0I?si=KDxzqUIEJuT4KkNd',
    videoCredit: 'Aurorita',
    department: 'chuquisaca'
  },
  {
    id: 'dulce-mango',
    name: {
      es: 'Dulce de Mango',
      en: 'Mango Sweet',
      pt: 'Doce de Manga',
      qu: 'Mangopa Misk\'i'
    },
    description: {
      es: 'Delicioso dulce tradicional chuquisaqueño hecho con mango maduro, azúcar y pectina, de textura suave y sabor intenso',
      en: 'Delicious traditional Chuquisaca sweet made with ripe mango, sugar and pectin, with smooth texture and intense flavor',
      pt: 'Delicioso doce tradicional de Chuquisaca feito com manga madura, açúcar e pectina, de textura suave e sabor intenso',
      qu: 'Sumaq Chuquisacamanta tradicional misk\'i mango puqusqa, asukar, pectina kaqwan, llamp\'u, sinchi sabor'
    },
    categoryId: 'postres',
    defaultPortions: 12,
    image: '/images/Dulce de mango.jpeg',
    ingredients: [
      { name: {es: 'Mango maduro', en: 'Ripe mango', pt: 'Manga madura', qu: 'Mango puqusqa'}, amount: 1.4, unit: 'kg' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 700, unit: 'g' },
      { name: {es: 'Pectina (opcional)', en: 'Pectin (optional)', pt: 'Pectina (opcional)', qu: 'Pectina (opcional)'}, amount: 160, unit: 'g' }
    ],
    steps: [
      {es: 'Pela el mango maduro, retira la semilla y licúalo hasta obtener una pulpa suave. Cuela para eliminar fibras.', en: 'Peel the ripe mango, remove the seed and blend until you get a smooth pulp. Strain to remove fibers.', pt: 'Descasque a manga madura, retire a semente e bata até obter uma polpa lisa. Coe para eliminar fibras.', qu: 'Mango puqusqa qallay, muhu hurquy hinaspa licuy llamp\'u aycha kananpaq. Suyuy fibras hurqunanpaq.'},
      {es: 'Coloca la pulpa de mango en una olla junto con el azúcar y la pectina. Mezcla bien todos los ingredientes.', en: 'Place the mango pulp in a pot along with the sugar and pectin. Mix all ingredients well.', pt: 'Coloque a polpa de manga em uma panela junto com o açúcar e a pectina. Misture bem todos os ingredientes.', qu: 'Mango aycha qirupi churay asukar, pectina kaqwan. Llapa ingredientes sumaq chaqruy.'},
      {es: 'Cocina a fuego lento, removiendo constantemente, hasta que la mezcla espese y se desprenda del fondo de la olla.', en: 'Cook over low heat, stirring constantly, until the mixture thickens and comes away from the bottom of the pot.', pt: 'Cozinhe em fogo baixo, mexendo constantemente, até que a mistura engrosse e se desprenda do fundo da panela.', qu: 'Pisi ninapi qhichuy, sapa kuti kuyuchispa, chaqrusqa hatun qiru patanmanta lluqsikama.'},
      {es: 'Vierte el dulce caliente en moldes previamente preparados o en una bandeja forrada con papel encerado.', en: 'Pour the hot sweet into previously prepared molds or onto a tray lined with wax paper.', pt: 'Despeje o doce quente em formas previamente preparadas ou em uma bandeja forrada com papel encerado.', qu: 'Misk\'i kunka ñawpaqmanta wakichisqa moldes ukhupi utaq papel encerado kaqwan bandeja ukhupi hich\'ay.'},
      {es: 'Deja secar y enfriar por 12 horas hasta que tome consistencia firme y se pueda cortar en porciones.', en: 'Let dry and cool for 12 hours until it takes firm consistency and can be cut into portions.', pt: 'Deixe secar e esfriar por 12 horas até que tome consistência firme e possa ser cortado em porções.', qu: 'Chunka iskay hora ch\'akichiy hinaspa chirisachiy sinchi consistencia, rakinakuna k\'utuy atikunankama.'}
    ],
    videoUrl: 'https://youtu.be/KRb73gOK5TA?si=f4MzrVTAI2ljnNTq',
    videoCredit: 'Receta Cubana',
    department: 'chuquisaca'
  },
  {
    id: 'torta-auyama',
    name: {
      es: 'Torta de Auyama (Zapallo)',
      en: 'Pumpkin Cake',
      pt: 'Torta de Abóbora',
      qu: 'Auyamapa Torta (Zapallo)'
    },
    description: {
      es: 'Deliciosa torta chuquisaqueña hecha con auyama, suave y esponjosa, con sabor a canela y vainilla',
      en: 'Delicious Chuquisaca cake made with pumpkin, soft and fluffy, with cinnamon and vanilla flavor',
      pt: 'Deliciosa torta de Chuquisaca feita com abóbora, macia e fofa, com sabor de canela e baunilha',
      qu: 'Sumaq Chuquisacamanta torta auyama kaqwan rurasqa, llamp\'u, canela vainilla sabor'
    },
    categoryId: 'postres',
    defaultPortions: 10,
    image: '/images/Torta de Auyama.jpg',
    ingredients: [
      { name: {es: 'Auyama (zapallo)', en: 'Pumpkin', pt: 'Abóbora', qu: 'Auyama (zapallo)'}, amount: 1, unit: 'kg' },
      { name: {es: 'Mantequilla', en: 'Butter', pt: 'Manteiga', qu: 'Mantequilla'}, amount: 30, unit: 'g' },
      { name: {es: 'Harina leudante', en: 'Self-rising flour', pt: 'Farinha com fermento', qu: 'Harina leudante'}, amount: 180, unit: 'g' },
      { name: {es: 'Leche condensada', en: 'Condensed milk', pt: 'Leite condensado', qu: 'Ñuñu condensada'}, amount: 390, unit: 'g' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 75, unit: 'g' },
      { name: {es: 'Esencia de vainilla', en: 'Vanilla essence', pt: 'Essência de baunilha', qu: 'Vainilla esencia'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Canela (opcional)', en: 'Cinnamon (optional)', pt: 'Canela (opcional)', qu: 'Canela (opcional)'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 15, unit: 'g' }
    ],
    steps: [
      {es: 'Cocina la auyama en agua hasta que esté completamente blanda. Escurre y haz un puré suave sin grumos.', en: 'Cook the pumpkin in water until completely soft. Drain and make a smooth purée without lumps.', pt: 'Cozinhe a abóbora em água até ficar completamente macia. Escorra e faça um purê liso sem caroços.', qu: 'Auyama yakupi qhichuy hunt\'a llamp\'u kama. Ch\'ulluy hinaspa sumaq puré ruray mana t\'urukunayuq.'},
      {es: 'Agrega la mantequilla al puré de auyama caliente e integra muy bien hasta que se derrita completamente.', en: 'Add the butter to the hot pumpkin purée and integrate very well until it melts completely.', pt: 'Adicione a manteiga ao purê de abóbora quente e integre muito bem até derreter completamente.', qu: 'Mantequilla kunka auyama puré kaqman yapay hinaspa sumaq chaqruy hunt\'a ch\'ullakama.'},
      {es: 'Incorpora la leche condensada, huevos, azúcar, esencia de vainilla, canela y sal. Mezcla bien hasta obtener una preparación homogénea.', en: 'Add the condensed milk, eggs, sugar, vanilla essence, cinnamon and salt. Mix well until you get a homogeneous preparation.', pt: 'Incorpore o leite condensado, ovos, açúcar, essência de baunilha, canela e sal. Misture bem até obter um preparo homogêneo.', qu: 'Ñuñu condensada, runtu, asukar, vainilla esencia, canela, kachi yapay. Sumaq chaqruy khuska wakichiy kananpaq.'},
      {es: 'Añade la harina tamizada poco a poco, mezclando suavemente para evitar que se forme gluten y la torta quede dura.', en: 'Add the sifted flour little by little, mixing gently to prevent gluten formation and keep the cake tender.', pt: 'Adicione a farinha peneirada aos poucos, misturando suavemente para evitar a formação de glúten e manter o bolo macio.', qu: 'Harina suyusqa pisillata yapay, sumaqlla chaqruy gluten mana rurakananpaq, torta llamp\'u kananpaq.'},
      {es: 'Vierte la mezcla en un molde previamente engrasado y enharinado. Hornea a 180°C durante 45-60 minutos o hasta que al insertar un palillo salga limpio.', en: 'Pour the mixture into a previously greased and floured mold. Bake at 180°C for 45-60 minutes or until a toothpick inserted comes out clean.', pt: 'Despeje a mistura em uma forma previamente untada e enfarinhada. Asse a 180°C por 45-60 minutos ou até que um palito inserido saia limpo.', qu: 'Chaqrusqa ñawpaqmanta grasa harina kaqwan molde ukhupi hich\'ay. 180°C ukhupi pichqa chunka-suqta chunka minuto horneaspa, palillo ch\'uya lluqsiykama.'},
      {es: 'Deja enfriar completamente antes de desmoldar. Sirve como postre acompañado de crema o helado si deseas.', en: 'Let cool completely before unmolding. Serve as dessert accompanied by cream or ice cream if desired.', pt: 'Deixe esfriar completamente antes de desenformar. Sirva como sobremesa acompanhada de creme ou sorvete se desejar.', qu: 'Hunt\'a chirisachiy moldemanta hurqay ñawpaq. Postre hina puchkay crema utaq helado kaqwan munaspaqa.'}
    ],
    videoUrl: 'https://youtu.be/WaIYcm7VeLA?si=55O9xuP8XqtRwjhu',
    videoCredit: 'Natacha Rico',
    department: 'chuquisaca'
  },
  {
    id: 'sopa-mani-chuquisaquena',
    name: {
      es: 'Sopa de Maní Chuquisaqueña',
      en: 'Chuquisaca Peanut Soup',
      pt: 'Sopa de Amendoim Chuquisaqueña',
      qu: 'Chuquisacamanta Manípa Chupi'
    },
    description: {
      es: 'Tradicional sopa chuquisaqueña con pollo, maní molido y verduras, servida con papas fritas y ahogado de cebolla',
      en: 'Traditional Chuquisaca soup with chicken, ground peanuts and vegetables, served with fried potatoes and onion stew',
      pt: 'Sopa tradicional de Chuquisaca com frango, amendoim moído e legumes, servida com batatas fritas e refogado de cebola',
      qu: 'Chuquisacamanta tradicional chupi wallpa, maní k\'utusqa, verduras kaqwan, papa frito, sankalla ahogado kaqwan'
    },
    categoryId: 'Sopas',
    defaultPortions: 6,
    image: '/images/Sopa de Maní Chuquisaqueña.jpg',
    ingredients: [
      { name: {es: 'Pollo (6 presas)', en: 'Chicken (6 pieces)', pt: 'Frango (6 pedaços)', qu: 'Wallpa (suqta t\'aqa)'}, amount: 1.2, unit: 'kg' },
      { name: {es: 'Fideo', en: 'Noodles', pt: 'Macarrão', qu: 'Fideo'}, amount: 250, unit: 'g' },
      { name: {es: 'Cebolla grande', en: 'Large onion', pt: 'Cebola grande', qu: 'Hatun sankalla'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Tomate mediano', en: 'Medium tomato', pt: 'Tomate médio', qu: 'Chawpi tomate'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Apio', en: 'Celery', pt: 'Aipo', qu: 'Apio'}, amount: 1, unit: 'tallo grande' },
      { name: {es: 'Perejil picado', en: 'Chopped parsley', pt: 'Salsa picada', qu: 'Perejil k\'utusqa'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Palillo (cúrcuma)', en: 'Turmeric', pt: 'Açafrão', qu: 'Palillo (cúrcuma)'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Papa mediana', en: 'Medium potato', pt: 'Batata média', qu: 'Chawpi papa'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Zanahoria mediana', en: 'Medium carrot', pt: 'Cenoura média', qu: 'Chawpi aqha'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Morrón (pimiento)', en: 'Bell pepper', pt: 'Pimentão', qu: 'Morrón (pimiento)'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 2, unit: 'dientes' },
      { name: {es: 'Maní tostado y molido', en: 'Toasted and ground peanuts', pt: 'Amendoim torrado e moído', qu: 'Maní tostado k\'utusqa'}, amount: 0.5, unit: 'taza' }
    ],
    steps: [
      {es: 'En una olla grande, coloca suficiente agua. Cuando hierva, añade el pollo cortado en presas y cocina hasta que esté tierno.', en: 'In a large pot, place enough water. When it boils, add the chicken cut into pieces and cook until tender.', pt: 'Em uma panela grande, coloque água suficiente. Quando ferver, adicione o frango cortado em pedaços e cozinhe até ficar macio.', qu: 'Hatun qirupi, aypana yaku churay. Hichaykuptinqa, wallpa t\'aqasqa yapay llamp\'u kama qhichuy.'},
      {es: 'Agrega la cebolla entera, zanahoria picada en cubos, apio entero, perejil, dientes de ajo y morrón, previamente lavados y pelados.', en: 'Add the whole onion, carrot diced, whole celery, parsley, garlic cloves and bell pepper, previously washed and peeled.', pt: 'Adicione a cebola inteira, cenoura cortada em cubos, aipo inteiro, salsa, dentes de alho e pimentão, previamente lavados e descascados.', qu: 'Sankalla hunt\'a, aqha cubos k\'utusqa, apio hunt\'a, perejil, ayuq, morrón yapay, ñawpaqmanta llump\'asqa qallasqa.'},
      {es: 'Aparte, coloca el maní en agua caliente para facilitar el pelado. Luego, licúalo con un poco de agua hasta obtener una crema espesa y agrégala a la olla.', en: 'Separately, place the peanuts in hot water to facilitate peeling. Then blend it with a little water until you get a thick cream and add it to the pot.', pt: 'Separadamente, coloque o amendoim em água quente para facilitar o descascamento. Depois bata com um pouco de água até obter um creme espesso e adicione à panela.', qu: 'Sapalla, maní kunka yakupi churay qallananpaq. Chaymanta pisi yakuwan licuy hatun crema kama hinaspa qiruman yapay.'},
      {es: 'En un sartén, coloca cebolla picada con un poco de agua y palillo. Cocina hasta que el agua se evapore, luego añade sal, tomate picado y perejil. Cocina hasta obtener un ahogado espeso.', en: 'In a pan, place chopped onion with a little water and turmeric. Cook until the water evaporates, then add salt, chopped tomato and parsley. Cook until you get a thick stew.', pt: 'Em uma frigideira, coloque cebola picada com um pouco de água e açafrão. Cozinhe até a água evaporar, depois adicione sal, tomate picado e salsa. Cozinhe até obter um refogado espesso.', qu: 'Sartén ukhupi, sankalla k\'utusqa pisi yaku palillo kaqwan churay. Yaku ch\'inkaykama qhichuy, chaymanta kachi, tomate k\'utusqa, perejil yapay. Hatun ahogado kama qhichuy.'},
      {es: 'Corta las papas en bastones y fríelas en aceite caliente hasta que estén doradas y crujientes.', en: 'Cut the potatoes into sticks and fry them in hot oil until golden and crispy.', pt: 'Corte as batatas em bastões e frite-as em óleo quente até ficarem douradas e crocantes.', qu: 'Papa bastones k\'utuy hinaspa kunka aceite ukhupi fríy q\'ello crujiente kama.'},
      {es: 'Añade los fideos a la sopa y cocina hasta que estén al dente.', en: 'Add the noodles to the soup and cook until al dente.', pt: 'Adicione o macarrão à sopa e cozinhe até ficar al dente.', qu: 'Fideo chupi kaqman yapay hinaspa al dente kama qhichuy.'},
      {es: 'Sirve la sopa bien caliente en platos hondos. Coloca encima las papas fritas y el ahogado de cebolla. Lista para degustar.', en: 'Serve the soup very hot in deep plates. Place the fried potatoes and onion stew on top. Ready to enjoy.', pt: 'Sirva a sopa bem quente em pratos fundos. Coloque por cima as batatas fritas e o refogado de cebola. Pronta para degustar.', qu: 'Chupi kunka kunka ukhu platokunapi puchkay. Papa frito, sankalla ahogado hawanpi churay. Kusikuypaq listo.'}
    ],
    videoUrl: 'https://youtu.be/nY8gawo1s_o?si=mbhSho_cTp0Vw4n8',
    videoCredit: 'Come Callado',
    department: 'chuquisaca'
  },
  {
    id: 'majadito-charque',
    name: {
      es: 'Majadito de Charque',
      en: 'Charque Majadito',
      pt: 'Majadito de Charque',
      qu: 'Charquepa Majadito'
    },
    description: {
      es: 'Tradicional plato cruceño con arroz, charque desmenuzado, huevo frito y plátano maduro, lleno de sabor y tradición',
      en: 'Traditional Santa Cruz dish with rice, shredded charque, fried egg and ripe plantain, full of flavor and tradition',
      pt: 'Prato tradicional de Santa Cruz com arroz, charque desfiado, ovo frito e banana madura, cheio de sabor e tradição',
      qu: 'Santa Cruzmanta tradicional mikuy arroz, charque t\'aqasqa, runtu frito, platano puqusqa kaqwan, sabor tradición hunt\'a'
    },
    categoryId: 'Segundos',
    defaultPortions: 5,
    image: '/images/MAJADITO DE CHARQUE.jpg',
    ingredients: [
      { name: {es: 'Charque (carne seca de res)', en: 'Charque (dried beef)', pt: 'Charque (carne seca de boi)', qu: 'Charque (wakra ch\'aki aycha)'}, amount: 500, unit: 'g' },
      { name: {es: 'Arroz graneado', en: 'Long grain rice', pt: 'Arroz de grãos longos', qu: 'Arroz graneado'}, amount: 2, unit: 'tazas' },
      { name: {es: 'Cebolla blanca grande', en: 'Large white onion', pt: 'Cebola branca grande', qu: 'Hatun yuraq sankalla'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Tomate maduro mediano', en: 'Medium ripe tomato', pt: 'Tomate maduro médio', qu: 'Chawpi tomate puqusqa'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Pimentón rojo (opcional)', en: 'Red bell pepper (optional)', pt: 'Pimentão vermelho (opcional)', qu: 'Puka pimentón (opcional)'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Ajo', en: 'Garlic', pt: 'Alho', qu: 'Ayuq'}, amount: 3, unit: 'dientes' },
      { name: {es: 'Aceite vegetal', en: 'Vegetable oil', pt: 'Óleo vegetal', qu: 'Verdura aceite'}, amount: 4, unit: 'cucharadas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 40, unit: 'g' },
      { name: {es: 'Orégano seco', en: 'Dried oregano', pt: 'Orégano seco', qu: 'Ch\'aki orégano'}, amount: 20, unit: 'g' },
      { name: {es: 'Colorante o achiote (opcional)', en: 'Food coloring or annatto (optional)', pt: 'Corante ou urucum (opcional)', qu: 'Colorante utaq achiote (opcional)'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Plátano maduro', en: 'Ripe plantain', pt: 'Banana madura', qu: 'Platano puqusqa'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Agua o caldo', en: 'Water or broth', pt: 'Água ou caldo', qu: 'Yaku utaq caldo'}, amount: 4, unit: 'tazas' }
    ],
    steps: [
      {es: 'Prepara el charque: Hiérvelo en agua hasta que esté suave (unos 40 minutos). Escurre, desmenúzalo y fríelo ligeramente si deseas más sabor.', en: 'Prepare the charque: Boil it in water until soft (about 40 minutes). Drain, shred it and fry lightly if you want more flavor.', pt: 'Prepare o charque: Ferva em água até ficar macio (cerca de 40 minutos). Escorra, desfie e frite levemente se quiser mais sabor.', qu: 'Charque wakichiy: Yakupi hichuy llamp\'u kama (pichqa chunka minuto yaqa). Ch\'ulluy, t\'aqay hinaspa aswan sabor munaspaqa pisillata fríy.'},
      {es: 'Haz el sofrito: En una olla grande, calienta el aceite. Sofríe la cebolla y ajo hasta dorar. Agrega tomate, pimentón, sal, comino, orégano y colorante. Cocina hasta que el tomate se reduzca.', en: 'Make the sofrito: In a large pot, heat the oil. Sauté onion and garlic until golden. Add tomato, bell pepper, salt, cumin, oregano and coloring. Cook until tomato reduces.', pt: 'Faça o refogado: Em uma panela grande, aqueça o óleo. Refogue cebola e alho até dourar. Adicione tomate, pimentão, sal, cominho, orégano e corante. Cozinhe até o tomate reduzir.', qu: 'Sofrito ruray: Hatun qirupi aceite qhichuy. Sankalla ayuq sofríy q\'ello kama. Tomate, pimentón, kachi, comino, orégano, colorante yapay. Tomate pisiyakama qhichuy.'},
      {es: 'Incorpora el charque: Añade el charque desmenuzado al sofrito. Mezcla bien por unos minutos para que se impregne del sabor.', en: 'Add the charque: Add the shredded charque to the sofrito. Mix well for a few minutes so it absorbs the flavor.', pt: 'Incorpore o charque: Adicione o charque desfiado ao refogado. Misture bem por alguns minutos para que absorva o sabor.', qu: 'Charque yapay: Charque t\'aqasqa sofrito kaqman yapay. Pisi minuto sumaq chaqruy sabor ch\'unqananpaq.'},
      {es: 'Agrega el arroz y el líquido: Añade el arroz lavado. Vierte el agua o caldo caliente (4 tazas). Ajusta sal. Cocina a fuego medio-alto hasta que se evapore el líquido.', en: 'Add rice and liquid: Add washed rice. Pour hot water or broth (4 cups). Adjust salt. Cook over medium-high heat until liquid evaporates.', pt: 'Adicione arroz e líquido: Adicione arroz lavado. Despeje água ou caldo quente (4 xícaras). Ajuste sal. Cozinhe em fogo médio-alto até o líquido evaporar.', qu: 'Arroz yakuta yapay: Arroz llump\'asqa yapay. Kunka yaku utaq caldo (tawa taza) hich\'ay. Kachi allichay. Chawpi-hatun ninapi qhichuy yaku ch\'inkaykama.'},
      {es: 'Termina la cocción: Luego tapa y cuece a fuego bajo hasta que el arroz esté suave y suelto, removiendo ocasionalmente.', en: 'Finish cooking: Then cover and cook over low heat until rice is soft and loose, stirring occasionally.', pt: 'Termine o cozimento: Depois tampe e cozinhe em fogo baixo até o arroz ficar macio e solto, mexendo ocasionalmente.', qu: 'Qhichuy tukuy: Chaymanta tapay hinaspa pisi ninapi qhichuy arroz llamp\'u suelto kama, ratullapi kuyuchispa.'},
      {es: 'Fríe huevos y plátano: Fríe los huevos (uno por persona). Corta el plátano en tajadas y fríe hasta que estén doradas.', en: 'Fry eggs and plantain: Fry the eggs (one per person). Cut plantain into slices and fry until golden.', pt: 'Frite ovos e banana: Frite os ovos (um por pessoa). Corte a banana em fatias e frite até dourar.', qu: 'Runtu platano fríy: Runtu fríy (hukllata runaman). Platano tajadas k\'utuy hinaspa q\'ello kama fríy.'},
      {es: 'Sirve: Coloca una porción de majadito en cada plato. Acompaña con un huevo frito y tajadas de plátano frito. Opcional: agrega rodaja de limón o ensalada.', en: 'Serve: Place a portion of majadito on each plate. Accompany with a fried egg and fried plantain slices. Optional: add lemon slice or salad.', pt: 'Sirva: Coloque uma porção de majadito em cada prato. Acompanhe com um ovo frito e fatias de banana frita. Opcional: adicione fatia de limão ou salada.', qu: 'Puchkay: Majadito rakin sapa platopi churay. Runtu frito, platano frito tajadas kaqwan puchkay. Opcional: limón k\'uchu utaq ensalada yapay.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=cSmSxuWFzc0',
    videoCredit: 'Cocina rápido con Ruth',
    department: 'santa_cruz'
  },
  {
    id: 'cunape',
    name: {
      es: 'Cuñape',
      en: 'Cuñape',
      pt: 'Cuñape',
      qu: 'Cuñape'
    },
    description: {
      es: 'Tradicional pan de queso cruceño hecho con harina de yuca, esponjoso y dorado, perfecto para el desayuno o merienda',
      en: 'Traditional Santa Cruz cheese bread made with cassava flour, fluffy and golden, perfect for breakfast or snack',
      pt: 'Pão de queijo tradicional de Santa Cruz feito com farinha de mandioca, fofo e dourado, perfeito para café da manhã ou lanche',
      qu: 'Santa Cruzmanta tradicional qisu t\'anta yuca harina kaqwan rurasqa, esponjoso q\'ello, desayuno utaq merienda kaqpaq sumaq'
    },
    categoryId: 'Reposteria',
    defaultPortions: 10,
    image: '/images/Cuñape.jpg',
    ingredients: [
      { name: {es: 'Harina de yuca', en: 'Cassava flour', pt: 'Farinha de mandioca', qu: 'Yuca harina'}, amount: 250, unit: 'g' },
      { name: {es: 'Queso tierno (vaca)', en: 'Fresh cheese (cow)', pt: 'Queijo fresco (vaca)', qu: 'Qisu tierno (waka)'}, amount: 250, unit: 'g' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Ñuñu'}, amount: 120, unit: 'ml' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 30, unit: 'g' },
      { name: {es: 'Mantequilla', en: 'Butter', pt: 'Manteiga', qu: 'Mantequilla'}, amount: 15, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 0.5, unit: 'g' },
      { name: {es: 'Polvo de hornear', en: 'Baking powder', pt: 'Fermento em pó', qu: 'Hornear polvos'}, amount: 10, unit: 'g' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 1, unit: 'unidad' }
    ],
    steps: [
      {es: 'Mezcla el almidón de yuca con el queso desmenuzado. Ve agregando los huevos batidos y mezcla con una cuchara de palo hasta integrar todos los ingredientes.', en: 'Mix the cassava starch with the crumbled cheese. Gradually add the beaten eggs and mix with a wooden spoon until all ingredients are integrated.', pt: 'Misture o amido de mandioca com o queijo esfarelado. Vá adicionando os ovos batidos e misture com uma colher de pau até integrar todos os ingredientes.', qu: 'Yuca almidón qisu t\'aqasqa kaqwan chaqruy. Runtu batisqa pisillata yapay hinaspa palo cuchara kaqwan chaqruy llapa ingredientes huñusqa kama.'},
      {es: 'Agrega el azúcar, mantequilla, sal y polvo de hornear. Trabaja con las manos la masa, teniendo en cuenta que no debe ser muy húmeda. Usa la leche solo si es necesario.', en: 'Add sugar, butter, salt and baking powder. Work the dough with your hands, keeping in mind it should not be too wet. Use milk only if necessary.', pt: 'Adicione açúcar, manteiga, sal e fermento em pó. Trabalhe a massa com as mãos, lembrando que não deve ficar muito úmida. Use leite apenas se necessário.', qu: 'Asukar, mantequilla, kachi, hornear polvos yapay. Makikunawan masa llamk\'ay, mana nisqa chuya kananpaq. Ñuñu necesario kaptinlla llamk\'ay.'},
      {es: 'Forma pequeñas bolitas con la masa y dales forma de cuñape (como pequeños panes redondos).', en: 'Form small balls with the dough and shape them into cuñapes (like small round breads).', pt: 'Forme pequenas bolinhas com a massa e dê formato de cuñape (como pequenos pães redondos).', qu: 'Masa kaqwan huch\'uy bolitas ruray hinaspa cuñape siq\'iman churay (huch\'uy muyuriq t\'anta hina).'},
      {es: 'Coloca los cuñapes en un molde previamente engrasado y enharinado, dejando unos 3 cm de distancia entre uno y otro para que puedan crecer.', en: 'Place the cuñapes in a previously greased and floured mold, leaving about 3 cm distance between each one so they can grow.', pt: 'Coloque os cuñapes em uma forma previamente untada e enfarinhada, deixando cerca de 3 cm de distância entre um e outro para que possam crescer.', qu: 'Cuñapes ñawpaqmanta grasa harina kaqwan molde ukhupi churay, kimsa cm karu hukwan wak kaqwan wiñananpaq.'},
      {es: 'Hornea a temperatura alta por unos treinta minutos, o hasta que estén dorados y esponjosos por fuera.', en: 'Bake at high temperature for about thirty minutes, or until they are golden and fluffy on the outside.', pt: 'Asse em temperatura alta por cerca de trinta minutos, ou até que estejam dourados e fofos por fora.', qu: 'Hatun temperatura ukhupi kimsa chunka minuto horneaspa, hawanpi q\'ello esponjoso kama.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=tdil8MDbKi8',
    videoCredit: 'DULCES CON BELIN',
    department: 'santa_cruz'
  },
  {
    id: 'rosquitas-arroz',
    name: {
      es: 'Rosquitas de Arroz',
      en: 'Rice Donuts',
      pt: 'Rosquinhas de Arroz',
      qu: 'Arrozpa Rosquitas'
    },
    description: {
      es: 'Tradicionales rosquitas cruceñas hechas con harina de arroz y yuca, con queso rallado, perfectas para el desayuno o merienda',
      en: 'Traditional Santa Cruz donuts made with rice flour and yuca, with grated cheese, perfect for breakfast or snack',
      pt: 'Rosquinhas tradicionais de Santa Cruz feitas com farinha de arroz e mandioca, com queijo ralado, perfeitas para café da manhã ou lanche',
      qu: 'Santa Cruzmanta tradicional rosquitas arroz harina yuca kaqwan rurasqa, qisu k\'utusqa kaqwan, desayuno utaq merienda kaqpaq sumaq'
    },
    categoryId: 'Reposteria',
    defaultPortions: 10,
    image: '/images/Rosquitas de arroz.jpg',
    ingredients: [
      { name: {es: 'Harina de arroz', en: 'Rice flour', pt: 'Farinha de arroz', qu: 'Arroz harina'}, amount: 500, unit: 'g' },
      { name: {es: 'Yuca cocida', en: 'Cooked cassava', pt: 'Mandioca cozida', qu: 'Yuca qhichusqa'}, amount: 500, unit: 'g' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 30, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 5, unit: 'g' },
      { name: {es: 'Mantequilla', en: 'Butter', pt: 'Manteiga', qu: 'Mantequilla'}, amount: 100, unit: 'g' },
      { name: {es: 'Queso rallado', en: 'Grated cheese', pt: 'Queijo ralado', qu: 'Qisu k\'utusqa'}, amount: 500, unit: 'g' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Ñuñu'}, amount: 200, unit: 'ml' }
    ],
    steps: [
      {es: 'Haz un puré con la yuca cocida, ayúdate con las manos para obtener una textura suave y sin grumos.', en: 'Make a purée with the cooked yuca, use your hands to get a smooth texture without lumps.', pt: 'Faça um purê com a mandioca cozida, use as mãos para obter uma textura lisa e sem caroços.', qu: 'Yuca qhichusqa kaqwan puré ruray, makikunawan yanapakuy sumaq mana t\'urukunayuq textura kananpaq.'},
      {es: 'Añade la mantequilla al puré de yuca y mezcla bien hasta que se integre completamente.', en: 'Add the butter to the yuca purée and mix well until completely integrated.', pt: 'Adicione a manteiga ao purê de mandioca e misture bem até integrar completamente.', qu: 'Mantequilla yuca puré kaqman yapay hinaspa sumaq chaqruy hunt\'a huñusqa kama.'},
      {es: 'Coloca el azúcar y la sal, luego agrega la harina de arroz por partes, mezclando bien entre cada adición.', en: 'Add the sugar and salt, then add the rice flour in parts, mixing well between each addition.', pt: 'Coloque o açúcar e o sal, depois adicione a farinha de arroz em partes, misturando bem entre cada adição.', qu: 'Asukar kachi churay, chaymanta arroz harina rakinpi yapay, sapa yapaypi sumaq chaqruy.'},
      {es: 'Añade la leche gradualmente y sigue mezclando hasta obtener una masa homogénea.', en: 'Add the milk gradually and continue mixing until you get a homogeneous dough.', pt: 'Adicione o leite gradualmente e continue misturando até obter uma massa homogênea.', qu: 'Ñuñu pisillata yapay hinaspa chaqruy khuska masa kananpaq.'},
      {es: 'Añade el queso rallado e integra todos los ingredientes hasta formar una masa uniforme. Deja reposar unos minutos.', en: 'Add the grated cheese and integrate all ingredients until forming a uniform dough. Let rest for a few minutes.', pt: 'Adicione o queijo ralado e integre todos os ingredientes até formar uma massa uniforme. Deixe descansar alguns minutos.', qu: 'Qisu k\'utusqa yapay hinaspa llapa ingredientes huñuy khuska masa kananpaq. Pisi minuto samachiy.'},
      {es: 'Forma 10 bolillos con la masa, luego dale forma de rosca a cada uno, haciendo un agujero en el centro.', en: 'Form 10 rolls with the dough, then shape each one into a donut, making a hole in the center.', pt: 'Forme 10 pãezinhos com a massa, depois dê formato de rosquinha a cada um, fazendo um buraco no centro.', qu: 'Chunka bolillos masa kaqwan ruray, chaymanta sapa hukta rosca siq\'iman churay, chawpinpi t\'uqu ruraspa.'},
      {es: 'Hornea a 170°C durante 20 minutos o hasta que estén doradas y cocidas por dentro. Listo para disfrutar unas ricas roscas de arroz.', en: 'Bake at 170°C for 20 minutes or until golden and cooked inside. Ready to enjoy some delicious rice donuts.', pt: 'Asse a 170°C por 20 minutos ou até que estejam douradas e cozidas por dentro. Prontas para desfrutar de deliciosas rosquinhas de arroz.', qu: '170°C ukhupi iskay chunka minuto horneaspa q\'ello ukhupi qhichusqa kama. Sumaq arroz roscas kusikuypaq listo.'}
    ],
    videoUrl: 'https://youtu.be/Hgd6JF9hlvM',
    videoCredit: 'Cocinandotelo',
    department: 'santa_cruz'
  },
  {
    id: 'sonso-yuca',
    name: {
      es: 'Sonso de Yuca',
      en: 'Yuca Sonso',
      pt: 'Sonso de Mandioca',
      qu: 'Yucapa Sonso'
    },
    description: {
      es: 'Tradicional aperitivo cruceño hecho con yuca y queso, asado a la parrilla en palitos, crujiente por fuera y suave por dentro',
      en: 'Traditional Santa Cruz appetizer made with yuca and cheese, grilled on sticks, crispy outside and soft inside',
      pt: 'Aperitivo tradicional de Santa Cruz feito com mandioca e queijo, grelhado em palitos, crocante por fora e macio por dentro',
      qu: 'Santa Cruzmanta tradicional aperitivo yuca qisu kaqwan rurasqa, palitos ukhupi parrillapi asado, hawanpi crujiente ukhupi llamp\'u'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Sonso de yuca.jpg',
    ingredients: [
      { name: {es: 'Yuca', en: 'Cassava', pt: 'Mandioca', qu: 'Yuca'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Queso', en: 'Cheese', pt: 'Queijo', qu: 'Qisu'}, amount: 500, unit: 'g' },
      { name: {es: 'Mantequilla', en: 'Butter', pt: 'Manteiga', qu: 'Mantequilla'}, amount: 15, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 5, unit: 'g' },
      { name: {es: 'Palitos de madera', en: 'Wooden sticks', pt: 'Palitos de madeira', qu: 'Qiru palitos'}, amount: 6, unit: 'unidades' }
    ],
    steps: [
      {es: 'Prepara la yuca: Retira la cáscara de la yuca haciendo un corte y despegando la piel. Lava cuidadosamente para eliminar impurezas.', en: 'Prepare the yuca: Remove the yuca peel by making a cut and peeling off the skin. Wash carefully to remove impurities.', pt: 'Prepare a mandioca: Retire a casca da mandioca fazendo um corte e descascando a pele. Lave cuidadosamente para remover impurezas.', qu: 'Yuca wakichiy: Yuca qara hurquy k\'uchispa qara lluqsichispa. Sumaqlla llump\'ay mana allin kaqkunata hurqunanpaq.'},
      {es: 'Lava y cuece: Corta la yuca en trozos pequeños y ponla a cocer en agua con un poco de sal hasta que esté completamente blanda.', en: 'Wash and cook: Cut the yuca into small pieces and cook in water with a little salt until completely soft.', pt: 'Lave e cozinhe: Corte a mandioca em pedaços pequenos e cozinhe em água com um pouco de sal até ficar completamente macia.', qu: 'Llump\'ay hinaspa qhichuy: Yuca huch\'uy t\'aqakunapi k\'utuy hinaspa pisi kachi yakupi qhichuy hunt\'a llamp\'u kama.'},
      {es: 'Ralla el queso: Mientras la yuca se cocina, ralla el queso cuartito o el queso que tengas disponible.', en: 'Grate the cheese: While the yuca cooks, grate the cheese you have available.', pt: 'Rale o queijo: Enquanto a mandioca cozinha, rale o queijo que você tem disponível.', qu: 'Qisu k\'utuy: Yuca qhichukusqanpi, qisu k\'utuy imayna qisu kaqpas.'},
      {es: 'Mezcla ingredientes: Una vez cocida, escurre la yuca y deja enfriar un poco. Aplástala bien, agrega mantequilla y queso rallado. Combina hasta obtener una masa homogénea.', en: 'Mix ingredients: Once cooked, drain the yuca and let cool slightly. Mash it well, add butter and grated cheese. Combine until you get a homogeneous dough.', pt: 'Misture ingredientes: Uma vez cozida, escorra a mandioca e deixe esfriar um pouco. Amasse bem, adicione manteiga e queijo ralado. Combine até obter uma massa homogênea.', qu: 'Ingredientes chaqruy: Qhichusqa kaptinqa, yuca ch\'ulluy hinaspa pisi chirisachiy. Sumaq tanqay, mantequilla qisu k\'utusqa yapay. Chaqruy khuska masa kananpaq.'},
      {es: 'Forma los sonsos: Con la masa preparada, toma porciones y forma pequeñas bolitas. Ensártalas en los palitos de madera, creando las típicas porciones de sonso.', en: 'Form the sonsos: With the prepared dough, take portions and form small balls. Thread them on wooden sticks, creating the typical sonso portions.', pt: 'Forme os sonsos: Com a massa preparada, pegue porções e forme pequenas bolinhas. Enfie-as nos palitos de madeira, criando as porções típicas de sonso.', qu: 'Sonsos ruray: Masa wakichisqa kaqwan, rakinkunata hurquy hinaspa huch\'uy bolitas ruray. Qiru palitos ukhupi sarkay, típico sonso rakinkunata ruraspa.'},
      {es: 'Cocina a la parrilla: Prepara el carbón y colócalo en una parrilla. Una vez caliente, coloca los sonsos sobre el carbón, dándoles vuelta para que se doren uniformemente sin quemarse.', en: 'Grill: Prepare the charcoal and place it on a grill. Once hot, place the sonsos over the charcoal, turning them so they brown evenly without burning.', pt: 'Grelhe: Prepare o carvão e coloque em uma grelha. Uma vez quente, coloque os sonsos sobre o carvão, virando-os para que dourem uniformemente sem queimar.', qu: 'Parrillapi qhichuy: Carbón wakichiy hinaspa parrilla ukhupi churay. Kunka kaptinqa, sonsos carbón hawapi churay, muyuchiy khuska q\'ello mana ruphachinapaq.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=BV9yhrIo-Ik&t=3s',
    videoCredit: 'Delicias de Chachi',
    department: 'santa_cruz'
  },
  {
    id: 'arepa-camba',
    name: {
      es: 'Arepa Camba',
      en: 'Camba Arepa',
      pt: 'Arepa Camba',
      qu: 'Camba Arepa'
    },
    description: {
      es: 'Tradicional arepa cruceña hecha con harina de maíz y queso, dorada y crujiente, perfecta para acompañar café o mate',
      en: 'Traditional Santa Cruz arepa made with corn flour and cheese, golden and crispy, perfect to accompany coffee or mate',
      pt: 'Arepa tradicional de Santa Cruz feita com farinha de milho e queijo, dourada e crocante, perfeita para acompanhar café ou mate',
      qu: 'Santa Cruzmanta tradicional arepa sara harina qisu kaqwan rurasqa, q\'ello crujiente, café utaq mate kaqwan sumaq'
    },
    categoryId: 'Reposteria',
    defaultPortions: 6,
    image: '/images/are.JPG',
    ingredients: [
      { name: {es: 'Harina de maíz precocida', en: 'Pre-cooked corn flour', pt: 'Farinha de milho pré-cozida', qu: 'Sara harina ñawpaq qhichusqa'}, amount: 250, unit: 'g' },
      { name: {es: 'Queso rallado', en: 'Grated cheese', pt: 'Queijo ralado', qu: 'Qisu k\'utusqa'}, amount: 250, unit: 'g' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Ñuñu'}, amount: 300, unit: 'ml' },
      { name: {es: 'Mantequilla', en: 'Butter', pt: 'Manteiga', qu: 'Mantequilla'}, amount: 35, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 3, unit: 'g' }
    ],
    steps: [
      {es: 'Mezcla los ingredientes secos y húmedos en un bol: Combina la harina, el queso, la leche y la mantequilla en un recipiente amplio. Integra hasta obtener una masa uniforme.', en: 'Mix the dry and wet ingredients in a bowl: Combine flour, cheese, milk and butter in a large container. Integrate until you get a uniform dough.', pt: 'Misture os ingredientes secos e úmidos em uma tigela: Combine farinha, queijo, leite e manteiga em um recipiente grande. Integre até obter uma massa uniforme.', qu: 'Ch\'aki chuya ingredientes mikhunanapi chaqruy: Harina, qisu, ñuñu, mantequilla hatun mikhunanapi huñuy. Chaqruy khuska masa kananpaq.'},
      {es: 'Amasa con las manos: Trabaja la masa para que quede suave y manejable. Si está muy firme, agrega un poco más de leche; si está pegajosa, añade harina de maíz.', en: 'Knead with your hands: Work the dough so it becomes soft and manageable. If too firm, add a little more milk; if sticky, add corn flour.', pt: 'Amasse com as mãos: Trabalhe a massa para que fique macia e manejável. Se estiver muito firme, adicione um pouco mais de leite; se estiver grudenta, adicione farinha de milho.', qu: 'Makikunawan tanqay: Masa llamk\'ay llamp\'u llamk\'anapaq kananpaq. Sinchi kaptinqa, aswan ñuñu yapay; k\'askaq kaptinqa, sara harina yapay.'},
      {es: 'Forma las arepas: Divide la masa en bolitas y luego aplánalas para formar discos del grosor deseado (unos 1 cm), cuidando que no se agrieten.', en: 'Shape the arepas: Divide the dough into balls and then flatten them to form discs of desired thickness (about 1 cm), taking care they don\'t crack.', pt: 'Forme as arepas: Divida a massa em bolinhas e depois achate-as para formar discos da espessura desejada (cerca de 1 cm), cuidando para que não rachem.', qu: 'Arepas ruray: Masa bolitas rakinapi t\'aqay chaymanta tanqay disco munasqa rakhu kananpaq (huk cm yaqa), mana p\'akikananpaq cuiday.'},
      {es: 'Cocínalas a fuego medio: Calienta una sartén o plancha, unta una pizca de mantequilla o aceite y cocina cada arepa unos 3–4 minutos por lado, hasta que estén doradas y tostaditas.', en: 'Cook over medium heat: Heat a pan or griddle, spread a pinch of butter or oil and cook each arepa about 3–4 minutes per side, until golden and toasted.', pt: 'Cozinhe em fogo médio: Aqueça uma frigideira ou chapa, passe uma pitada de manteiga ou óleo e cozinhe cada arepa cerca de 3–4 minutos de cada lado, até ficarem douradas e torradinhas.', qu: 'Chawpi ninapi qhichuy: Sartén utaq plancha qhichuy, pisi mantequilla utaq aceite ch\'allay hinaspa sapa arepa kimsa-tawa minuto sapa ladopi qhichuy, q\'ello tostaditas kama.'},
      {es: 'Sirve calientes: Retíralas y sírvelas de inmediato, idealmente acompañadas de café, mate o solas como un bocadito crujiente.', en: 'Serve hot: Remove them and serve immediately, ideally accompanied by coffee, mate or alone as a crispy snack.', pt: 'Sirva quentes: Retire-as e sirva imediatamente, idealmente acompanhadas de café, mate ou sozinhas como um petisco crocante.', qu: 'Kunka puchkay: Hurquy hinaspa chaylla puchkay, café, mate kaqwan utaq sapallan crujiente bocadito hina.'}
    ],
    videoUrl: 'https://youtu.be/3wjzjWDf4Fo?si=w9dcRAPkDHWBvZ06',
    videoCredit: 'Cocinandotelo',
    department: 'santa_cruz'
  },
  {
    id: 'torta-queso-crucena',
    name: {
      es: 'Torta de Queso Cruceña',
      en: 'Santa Cruz Cheese Cake',
      pt: 'Torta de Queijo Cruceña',
      qu: 'Santa Cruz Qisu Torta'
    },
    description: {
      es: 'Deliciosa torta cruceña con abundante queso rallado, esponjosa y dorada, típica de la repostería del oriente boliviano',
      en: 'Delicious Santa Cruz cake with abundant grated cheese, fluffy and golden, typical of eastern Bolivian pastry',
      pt: 'Deliciosa torta de Santa Cruz com abundante queijo ralado, fofa e dourada, típica da confeitaria do oriente boliviano',
      qu: 'Sumaq Santa Cruz torta achka qisu k\'utusqa kaqwan, esponjoso q\'ello, Bolivia oriente repostería kaqmanta'
    },
    categoryId: 'postres',
    defaultPortions: 8,
    image: '/images/Torta de Queso Cruceña.jpg',
    ingredients: [
      { name: {es: 'Queso rallado (criollo o semiduro)', en: 'Grated cheese (creole or semi-hard)', pt: 'Queijo ralado (crioulo ou semi-duro)', qu: 'Qisu k\'utusqa (criollo utaq chawpi sinchi)'}, amount: 300, unit: 'g' },
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigo harina'}, amount: 300, unit: 'g' },
      { name: {es: 'Azúcar blanca', en: 'White sugar', pt: 'Açúcar branco', qu: 'Yuraq asukar'}, amount: 200, unit: 'g' },
      { name: {es: 'Huevo grande', en: 'Large egg', pt: 'Ovo grande', qu: 'Hatun runtu'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Leche entera', en: 'Whole milk', pt: 'Leite integral', qu: 'Hunt\'a ñuñu'}, amount: 200, unit: 'ml' },
      { name: {es: 'Mantequilla derretida', en: 'Melted butter', pt: 'Manteiga derretida', qu: 'Mantequilla ch\'ullasqa'}, amount: 100, unit: 'g' },
      { name: {es: 'Polvo de hornear', en: 'Baking powder', pt: 'Fermento em pó', qu: 'Hornear polvos'}, amount: 10, unit: 'g' },
      { name: {es: 'Esencia de vainilla', en: 'Vanilla essence', pt: 'Essência de baunilha', qu: 'Vainilla esencia'}, amount: 5, unit: 'ml' }
    ],
    steps: [
      {es: 'Bate los huevos con el azúcar en un bol grande hasta que la mezcla esté espumosa, clara y haya aumentado su volumen.', en: 'Beat the eggs with sugar in a large bowl until the mixture is foamy, light and has increased in volume.', pt: 'Bata os ovos com açúcar em uma tigela grande até que a mistura esteja espumosa, clara e tenha aumentado de volume.', qu: 'Runtu asukar kaqwan hatun mikhunanapi batiy espumoso, ch\'uya, hatun volumen kama.'},
      {es: 'Añade la mantequilla derretida (deja que se enfríe un poco), el queso rallado, la leche y la esencia de vainilla. Mezcla todo muy bien hasta obtener una preparación homogénea.', en: 'Add the melted butter (let it cool slightly), grated cheese, milk and vanilla essence. Mix everything very well until you get a homogeneous preparation.', pt: 'Adicione a manteiga derretida (deixe esfriar um pouco), queijo ralado, leite e essência de baunilha. Misture tudo muito bem até obter um preparo homogêneo.', qu: 'Mantequilla ch\'ullasqa (pisi chirisachiy), qisu k\'utusqa, ñuñu, vainilla esencia yapay. Llapanta sumaq chaqruy khuska wakichiy kananpaq.'},
      {es: 'Incorpora poco a poco la harina y el polvo de hornear previamente tamizados. Mezcla con movimientos envolventes, suaves y cuidadosos para no perder el aire incorporado.', en: 'Gradually incorporate the previously sifted flour and baking powder. Mix with enveloping, gentle and careful movements to not lose the incorporated air.', pt: 'Incorpore aos poucos a farinha e o fermento em pó previamente peneirados. Misture com movimentos envolventes, suaves e cuidadosos para não perder o ar incorporado.', qu: 'Pisillata harina hornear polvos ñawpaqmanta suyusqa yapay. Envolvente, sumaq, cuidadoso kuyuykunawan chaqruy wayra mana chinkachispa.'},
      {es: 'Vierte la masa en un molde previamente engrasado y enharinado. Lleva al horno precalentado a 180°C. Hornea durante aproximadamente 45 minutos, o hasta que al insertar un palillo salga limpio.', en: 'Pour the batter into a previously greased and floured mold. Put in preheated oven at 180°C. Bake for approximately 45 minutes, or until a toothpick inserted comes out clean.', pt: 'Despeje a massa em uma forma previamente untada e enfarinhada. Leve ao forno pré-aquecido a 180°C. Asse por aproximadamente 45 minutos, ou até que um palito inserido saia limpo.', qu: 'Masa ñawpaqmanta grasa harina kaqwan molde ukhupi hich\'ay. 180°C ñawpaqmanta qhichisqa horno ukhupi apay. Pichqa chunka minuto yaqa horneaspa, palillo ch\'uya lluqsiykama.'},
      {es: 'Retira del horno y deja enfriar a temperatura ambiente dentro del molde. Luego, desmolda con cuidado y deja enfriar completamente. Opcional: decora con coco rallado, azúcar impalpable o glaseado.', en: 'Remove from oven and let cool to room temperature inside the mold. Then, carefully unmold and let cool completely. Optional: decorate with grated coconut, powdered sugar or glaze.', pt: 'Retire do forno e deixe esfriar à temperatura ambiente dentro da forma. Depois, desenforme com cuidado e deixe esfriar completamente. Opcional: decore com coco ralado, açúcar de confeiteiro ou glacê.', qu: 'Hornomanta hurquy hinaspa wasi temperatura ukhupi molde ukhupi chirisachiy. Chaymanta, cuidadowan moldemanta hurquy hinaspa hunt\'a chirisachiy. Opcional: coco k\'utusqa, asukar polvos utaq glaseado kaqwan sumachay.'}
    ],
    videoUrl: 'https://youtu.be/PmQZblXtOMI?si=VyHyy7MJe0WpP8kV',
    videoCredit: 'Sabor Cruceño',
    department: 'santa_cruz'
  },
  {
    id: 'bizcochos-maiz-cruceno',
    name: {
      es: 'Bizcochos de Maíz Cruceño',
      en: 'Santa Cruz Corn Biscuits',
      pt: 'Biscoitos de Milho Cruceño',
      qu: 'Santa Cruz Sara Bizcochos'
    },
    description: {
      es: 'Tradicionales bizcochos cruceños hechos con maíz cocido y molido, sin harina de trigo, con una textura única y sabor auténtico del oriente boliviano',
      en: 'Traditional Santa Cruz biscuits made with cooked and ground corn, without wheat flour, with a unique texture and authentic flavor from eastern Bolivia',
      pt: 'Biscoitos tradicionais de Santa Cruz feitos com milho cozido e moído, sem farinha de trigo, com textura única e sabor autêntico do oriente boliviano',
      qu: 'Santa Cruz tradicion bizcochos sara yanuska kutusqa kaqwan ruwasqa, trigo harina mana, sapalla textura Bolivia oriente auténtico sabor kaqwan'
    },
    categoryId: 'repostería',
    defaultPortions: 7,
    image: '/images/Bizcochos de Maíz.jpg',
    ingredients: [
      { name: {es: 'Maíz cocido y molido (maíz blanco)', en: 'Cooked and ground corn (white corn)', pt: 'Milho cozido e moído (milho branco)', qu: 'Sara yanuska kutusqa (yuraq sara)'}, amount: 500, unit: 'g' },
      { name: {es: 'Manteca o mantequilla', en: 'Lard or butter', pt: 'Banha ou manteiga', qu: 'Manteca utaq mantequilla'}, amount: 200, unit: 'g' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 200, unit: 'g' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Ñuñu'}, amount: 100, unit: 'ml' },
      { name: {es: 'Queso rallado (opcional)', en: 'Grated cheese (optional)', pt: 'Queijo ralado (opcional)', qu: 'Qisu k\'utusqa (opcional)'}, amount: 100, unit: 'g' },
      { name: {es: 'Polvo de hornear', en: 'Baking powder', pt: 'Fermento em pó', qu: 'Hornear polvos'}, amount: 5, unit: 'g' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 0.5, unit: 'g' }
    ],
    steps: [
      {es: 'Bate la manteca con el azúcar en un bol grande hasta que la mezcla esté suave, cremosa y de color más claro.', en: 'Beat the lard with sugar in a large bowl until the mixture is smooth, creamy and lighter in color.', pt: 'Bata a banha com açúcar em uma tigela grande até que a mistura esteja macia, cremosa e de cor mais clara.', qu: 'Manteca asukar kaqwan hatun mikhunanapi batiy llamp\'u, cremoso, aswan ch\'uya llimp\'i kama.'},
      {es: 'Agrega los huevos de uno en uno, batiendo bien después de cada incorporación para que se integren completamente.', en: 'Add the eggs one by one, beating well after each addition so they are completely integrated.', pt: 'Adicione os ovos um a um, batendo bem após cada incorporação para que se integrem completamente.', qu: 'Runtu huklla hukllata yapay, sapa yapaypa qhipanpi sumaq batispa hunt\'a chaqrukunanpaq.'},
      {es: 'Incorpora el maíz cocido y molido junto con la leche, mezclando con movimientos envolventes hasta que se integren por completo.', en: 'Incorporate the cooked and ground corn along with the milk, mixing with enveloping movements until completely integrated.', pt: 'Incorpore o milho cozido e moído junto com o leite, misturando com movimentos envolventes até que se integrem completamente.', qu: 'Sara yanuska kutusqa ñuñu kaqwan yapay, envolvente kuyuykunawan chaqruy hunt\'a chaqrukunanpaq.'},
      {es: 'Añade el polvo de hornear y mezcla nuevamente hasta obtener una masa homogénea y sin grumos. No batas en exceso para evitar que la mezcla pierda aire.', en: 'Add the baking powder and mix again until you get a homogeneous and lump-free dough. Don\'t overmix to prevent the mixture from losing air.', pt: 'Adicione o fermento em pó e misture novamente até obter uma massa homogênea e sem grumos. Não bata em excesso para evitar que a mistura perca ar.', qu: 'Hornear polvos yapay hinaspa wakmanta chaqruy khuska masa mana t\'uru kananpaq. Ama llumpayta batiychu wayra chinkachispa.'},
      {es: 'Toma porciones de la masa y forma rosquitas pequeñas, dándoles forma de anillo o "O". Si la masa es muy blanda, puedes usar una manga con boquilla ancha o formar montoncitos con un hueco en el centro.', en: 'Take portions of the dough and form small rings, giving them the shape of a ring or "O". If the dough is too soft, you can use a piping bag with a wide tip or form small mounds with a hole in the center.', pt: 'Pegue porções da massa e forme rosquinhas pequenas, dando-lhes formato de anel ou "O". Se a massa estiver muito mole, pode usar um saco de confeitar com bico largo ou formar montinhos com um buraco no centro.', qu: 'Masa rakinakunata hurquy hinaspa uchuy rosquitas ruray, anillo utaq "O" rikchay. Masa llumpayta llamp\'u kaptinqa, hatun simiyuq manga llamk\'ayta atikunki utaq chawpinpi k\'uchu kaqwan montoncitos ruray.'},
      {es: 'Coloca las rosquitas sobre una bandeja engrasada o cubierta con papel manteca, dejando un poco de espacio entre cada una.', en: 'Place the rings on a greased tray or covered with parchment paper, leaving some space between each one.', pt: 'Coloque as rosquinhas sobre uma bandeja untada ou coberta com papel manteiga, deixando um pouco de espaço entre cada uma.', qu: 'Rosquitas grasa kaqwan utaq papel manteca kaqwan katana bandeja patapi churay, sapakama chawpinpi pisi k\'iti saqispa.'},
      {es: 'Hornea en horno precalentado a 180°C durante 25–30 minutos, o hasta que estén doradas en la base y ligeramente doradas en la superficie.', en: 'Bake in preheated oven at 180°C for 25–30 minutes, or until golden on the bottom and lightly golden on the surface.', pt: 'Asse em forno pré-aquecido a 180°C por 25–30 minutos, ou até ficarem douradas na base e levemente douradas na superfície.', qu: '180°C ñawpaqmanta qhichisqa horno ukhupi 25–30 minuto horneaspa, uraypi q\'ello hawanpipas pisi q\'ello kama.'},
      {es: 'Deja enfriar sobre una rejilla antes de servir.', en: 'Let cool on a rack before serving.', pt: 'Deixe esfriar sobre uma grade antes de servir.', qu: 'Rejilla patapi chirisachiy ñawpaq puchkaymanta.'}
    ],
    videoUrl: 'https://youtu.be/r8_bTd95Qzo?si=6pfKV-B2dgaspY02',
    videoCredit: 'Sabor Cruceño',
    department: 'santa_cruz'
  },
  {
    id: 'dulce-lacayote',
    name: {
      es: 'Dulce de Lacayote',
      en: 'Lacayote Sweet Preserve',
      pt: 'Doce de Lacayote',
      qu: 'Lacayote Misk\'i'
    },
    description: {
      es: 'Tradicional dulce cruceño hecho con zapallo cayote, cocido lentamente con azúcar y especias hasta lograr una textura dorada y sedosa',
      en: 'Traditional Santa Cruz sweet made with cayote squash, slowly cooked with sugar and spices until achieving a golden and silky texture',
      pt: 'Doce tradicional de Santa Cruz feito com abóbora cayote, cozido lentamente com açúcar e especiarias até obter uma textura dourada e sedosa',
      qu: 'Santa Cruz tradicion misk\'i lacayote zapallowan ruwasqa, asukar especias kaqwan pisilla yanuspa q\'ello llamp\'u kananpaq'
    },
    categoryId: 'postres',
    defaultPortions: 8,
    image: '/images/Dulce de Cayote.jpg',
    ingredients: [
      { name: {es: 'Zapallo cayote pelado y en trozos', en: 'Peeled cayote squash in pieces', pt: 'Abóbora cayote descascada e em pedaços', qu: 'Lacayote zapallo qarqusqa t\'aqasqa'}, amount: 1000, unit: 'g' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 400, unit: 'g' },
      { name: {es: 'Rama de canela', en: 'Cinnamon stick', pt: 'Pau de canela', qu: 'Canela sach\'a'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Clavo de olor', en: 'Cloves', pt: 'Cravo-da-índia', qu: 'Clavo de olor'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Jugo de limón', en: 'Lemon juice', pt: 'Suco de limão', qu: 'Limón yakun'}, amount: 30, unit: 'ml' }
    ],
    steps: [
      {es: 'Hierve el cayote hasta que esté suave (aproximadamente 30 minutos), escurre y deshilacha.', en: 'Boil the cayote until soft (approximately 30 minutes), drain and shred.', pt: 'Ferva o cayote até ficar macio (aproximadamente 30 minutos), escorra e desfie.', qu: 'Lacayote llamp\'u kananpaq yanuy (yaqa kimsa chunka minuto), ch\'aquiy hinaspa t\'aqay.'},
      {es: 'En una olla mezcla el zapallo con azúcar, canela, clavos y limón.', en: 'In a pot mix the squash with sugar, cinnamon, cloves and lemon.', pt: 'Em uma panela misture a abóbora com açúcar, canela, cravo e limão.', qu: 'Mankapi zapallo asukar, canela, clavo, limón kaqwan chaqruy.'},
      {es: 'Cocina a fuego medio, revolviendo hasta que espese y adquiera un color dorado (30–40 minutos).', en: 'Cook over medium heat, stirring until it thickens and acquires a golden color (30–40 minutes).', pt: 'Cozinhe em fogo médio, mexendo até engrossar e adquirir uma cor dourada (30–40 minutos).', qu: 'Chawpi ninapi yanuy, kuyuchispa rakhu q\'ello llimp\'i kananpaq (kimsa chunka-tawa chunka minuto).'},
      {es: 'Retira las especias, deja enfriar y sirve.', en: 'Remove the spices, let cool and serve.', pt: 'Retire as especiarias, deixe esfriar e sirva.', qu: 'Especias hurquy, chirisachiy hinaspa puchkay.'}
    ],
    videoUrl: 'https://youtu.be/k_hyRc9rXpI?si=tn6rNVUzL-1vgHp1',
    videoCredit: 'Soy Celíaco, No Extraterrestre',
    department: 'santa_cruz'
  },
  {
    id: 'leche-asada-crucena',
    name: {
      es: 'Leche Asada Cruceña',
      en: 'Santa Cruz Baked Milk Custard',
      pt: 'Leite Assado Cruceño',
      qu: 'Santa Cruz Ñuñu Kanasqa'
    },
    description: {
      es: 'Clásico postre cruceño similar al flan, con textura cremosa y suave, bañado en caramelo dorado y horneado al baño maría',
      en: 'Classic Santa Cruz dessert similar to flan, with creamy and smooth texture, bathed in golden caramel and baked in a water bath',
      pt: 'Sobremesa clássica de Santa Cruz similar ao pudim, com textura cremosa e suave, banhada em caramelo dourado e assada em banho-maria',
      qu: 'Santa Cruz clásico postre flan hina, cremoso llamp\'u textura, q\'ello caramelo kaqwan armakusqa yaku baño ukhupi kanasqa'
    },
    categoryId: 'postres',
    defaultPortions: 8,
    image: '/images/Leche Asada Cruceñ.png',
    ingredients: [
      { name: {es: 'Leche entera', en: 'Whole milk', pt: 'Leite integral', qu: 'Hunt\'a ñuñu'}, amount: 1000, unit: 'ml' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 300, unit: 'g' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Esencia de vainilla', en: 'Vanilla essence', pt: 'Essência de baunilha', qu: 'Vainilla esencia'}, amount: 5, unit: 'ml' }
    ],
    steps: [
      {es: 'Prepara caramelo con 100 g de azúcar y vierte en el molde.', en: 'Prepare caramel with 100 g of sugar and pour into the mold.', pt: 'Prepare caramelo com 100 g de açúcar e despeje na forma.', qu: '100 g asukar kaqwan caramelo wakichiy hinaspa molde ukhupi hich\'ay.'},
      {es: 'Bate huevos, 200 g azúcar y vainilla.', en: 'Beat eggs, 200 g sugar and vanilla.', pt: 'Bata ovos, 200 g açúcar e baunilha.', qu: 'Runtu, 200 g asukar, vainilla batiy.'},
      {es: 'Añade la leche tibia lentamente, batiendo suavemente.', en: 'Add the warm milk slowly, beating gently.', pt: 'Adicione o leite morno lentamente, batendo suavemente.', qu: 'Q\'uñi ñuñu pisillata yapay, sumaqlla batispa.'},
      {es: 'Vierte en el molde caramelizado.', en: 'Pour into the caramelized mold.', pt: 'Despeje na forma caramelizada.', qu: 'Caramelo kaqwan molde ukhupi hich\'ay.'},
      {es: 'Hornea a 180°C al baño maría por 45–60 minutos.', en: 'Bake at 180°C in a water bath for 45–60 minutes.', pt: 'Asse a 180°C em banho-maria por 45–60 minutos.', qu: '180°C yaku baño ukhupi 45–60 minuto kanay.'},
      {es: 'Enfría y desmolda.', en: 'Cool and unmold.', pt: 'Esfrie e desenforme.', qu: 'Chirisachiy hinaspa moldemanta hurquy.'}
    ],
    videoUrl: 'https://youtu.be/2AJwt-PwBbc?si=hmUSQdK4NvnHf0gB',
    videoCredit: 'Sabores Bolivianos',
    department: 'santa_cruz'
  },
  {
    id: 'charquekan-orureno',
    name: {
      es: 'Charquekan Orureño',
      en: 'Oruro Style Charquekan',
      pt: 'Charquekan de Oruro',
      qu: 'Oruro Charquekan'
    },
    description: {
      es: 'Plato tradicional orureño con charque de llama deshidratado, acompañado de papas, mote, huevos y queso, preparado con técnica ancestral andina',
      en: 'Traditional Oruro dish with dehydrated llama charque, accompanied by potatoes, corn mote, eggs and cheese, prepared with ancestral Andean technique',
      pt: 'Prato tradicional de Oruro com charque de lhama desidratado, acompanhado de batatas, mote de milho, ovos e queijo, preparado com técnica ancestral andina',
      qu: 'Oruro tradicion mikuy ch\'arki llama ch\'akisqa kaqwan, papa, sara muti, runtu, qisu kaqwan, ñawpa Andes técnica kaqwan wakichisqa'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Charquekan orureño.jpg',
    ingredients: [
      { name: {es: 'Charque de llama o res', en: 'Llama or beef charque', pt: 'Charque de lhama ou boi', qu: 'Llama utaq vaca ch\'arki'}, amount: 500, unit: 'g' },
      { name: {es: 'Papas imilla medianas', en: 'Medium imilla potatoes', pt: 'Batatas imilla médias', qu: 'Chawpi imilla papa'}, amount: 1, unit: 'kg' },
      { name: {es: 'Mote de maíz cocido', en: 'Cooked corn mote', pt: 'Mote de milho cozido', qu: 'Sara muti yanusqa'}, amount: 2, unit: 'tazas' },
      { name: {es: 'Huevo', en: 'Egg', pt: 'Ovo', qu: 'Runtu'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Queso criollo o fresco', en: 'Creole or fresh cheese', pt: 'Queijo crioulo ou fresco', qu: 'Criollo utaq musuq qisu'}, amount: 250, unit: 'g' },
      { name: {es: 'Aceite para freír', en: 'Oil for frying', pt: 'Óleo para fritar', qu: 'Freír aceite'}, amount: 1, unit: 'litro' },
      { name: {es: 'Sal gruesa', en: 'Coarse salt', pt: 'Sal grosso', qu: 'Hatun kachi'}, amount: 1, unit: 'cucharada' }
    ],
    steps: [
      {es: 'Desalar el charque: Dejar remojar la carne cubriéndola con agua fría toda la noche. Al día siguiente aclarar, hervir 15–20 minutos, escurrir y desmenuzar o golpear con batán para obtener fibras finas.', en: 'Desalt the charque: Let the meat soak covered with cold water overnight. The next day rinse, boil 15–20 minutes, drain and shred or beat with a mortar to obtain fine fibers.', pt: 'Dessalgar o charque: Deixe a carne de molho coberta com água fria durante toda a noite. No dia seguinte enxágue, ferva 15–20 minutos, escorra e desfie ou bata com pilão para obter fibras finas.', qu: 'Ch\'arki kachi hurquy: Aycha tuta hunt\'a chiri yaku ukhupi ch\'uyanchay. Qhipaq p\'unchay maylliy, 15–20 minuto t\'impuy, ch\'aquiy hinaspa batán kaqwan takay llañu fibra kananpaq.'},
      {es: 'Cocer el mote, papas y huevos: En ollas separadas hervir mote con agua y sal; hervir papas enteras con cáscara; hervir huevos 10 minutos hasta que estén duros.', en: 'Cook the mote, potatoes and eggs: In separate pots boil mote with water and salt; boil whole potatoes with skin; boil eggs 10 minutes until hard.', pt: 'Cozinhe o mote, batatas e ovos: Em panelas separadas ferva o mote com água e sal; ferva batatas inteiras com casca; ferva ovos 10 minutos até ficarem duros.', qu: 'Sara muti, papa, runtu yanuy: Sapalla mankakunapi sara muti yaku kachi kaqwan t\'impuy; papa hunt\'a qaraqan t\'impuy; runtu chunka minuto sinchi kananpaq t\'impuy.'},
      {es: 'Guisar el charque: En sartén con aceite freír cebolla picada fina junto con habas, ajo, pimienta y ají rojo hasta transparentar. Agregar charque desmenuzado y un poco de agua. Cocinar hasta que seque (20–25 minutos).', en: 'Stew the charque: In a pan with oil fry finely chopped onion with beans, garlic, pepper and red chili until transparent. Add shredded charque and a little water. Cook until dry (20–25 minutes).', pt: 'Refogar o charque: Em uma frigideira com óleo frite cebola picada finamente com feijão, alho, pimenta e pimenta vermelha até ficarem transparentes. Adicione charque desfiado e um pouco de água. Cozinhe até secar (20–25 minutos).', qu: 'Ch\'arki guisay: Sartén aceite kaqwan cebolla uchuy kuchusqa, haba, ajos, pimienta, puka uchu ch\'uya kananpaq freír. Ch\'arki t\'aqasqa pisi yaku yapay. Ch\'aki kananpaq yanuy (20–25 minuto).'},
      {es: 'Freír el charque: Retirar más agua y freír el charque hasta que quede crujiente y oscuro.', en: 'Fry the charque: Remove more water and fry the charque until it becomes crispy and dark.', pt: 'Frite o charque: Retire mais água e frite o charque até ficar crocante e escuro.', qu: 'Ch\'arki freír: Aswan yaku hurquy hinaspa ch\'arki crujiente yana kananpaq freír.'},
      {es: 'Preparar la sarza: Mezclar cebolla pluma y tomate picado; aderezar con aceite, sal y limón (opcional).', en: 'Prepare the sarza: Mix julienned onion and chopped tomato; season with oil, salt and lemon (optional).', pt: 'Prepare a sarza: Misture cebola em fatias finas e tomate picado; tempere com óleo, sal e limão (opcional).', qu: 'Sarza wakichiy: Cebolla pluma, tomate kuchusqa chaqruy; aceite, kachi, limón kaqwan (opcional) condimentay.'},
      {es: 'Montaje del plato: Base con mote, papas cocidas y huevos. Encima charque frito. Decorar con queso y sarza (cebolla y tomate). Acompañar con llajua, limón o locotos.', en: 'Plate assembly: Base with mote, cooked potatoes and eggs. On top fried charque. Decorate with cheese and sarza (onion and tomato). Accompany with llajua, lemon or locotos.', pt: 'Montagem do prato: Base com mote, batatas cozidas e ovos. Por cima charque frito. Decore com queijo e sarza (cebola e tomate). Acompanhe com llajua, limão ou locotos.', qu: 'Plato churay: Sara muti, papa yanusqa, runtu patapi. Hawanpi ch\'arki frito. Qisu, sarza (cebolla, tomate) kaqwan sumachay. Llajua, limón, locoto kaqwan.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=ezJ0zDVzyHA',
    videoCredit: 'Julia Kani',
    department: 'oruro'
  },
  {
    id: 'rostro-asado-oruro',
    name: {
      es: 'Rostro Asado',
      en: 'Roasted Sheep Head',
      pt: 'Cabeça de Carneiro Assada',
      qu: 'Uya Kanasqa'
    },
    description: {
      es: 'Plato tradicional orureño de cabeza de cordero asada al horno, preparación ancestral que se consume tradicionalmente en horas nocturnas, con técnica única de cocción lenta',
      en: 'Traditional Oruro dish of oven-roasted sheep head, ancestral preparation traditionally consumed at night hours, with unique slow cooking technique',
      pt: 'Prato tradicional de Oruro de cabeça de carneiro assada no forno, preparação ancestral tradicionalmente consumida em horas noturnas, com técnica única de cocção lenta',
      qu: 'Oruro tradicion mikuy llama uya horno ukhupi kanasqa, ñawpa wakichiy tuta horakunapi mikunapaq, sapalla pisilla yanuy técnica kaqwan'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Rostro Asado.jpg',
    ingredients: [
      { name: {es: 'Cabeza de cordero entera (con piel)', en: 'Whole sheep head (with skin)', pt: 'Cabeça de carneiro inteira (com pele)', qu: 'Hunt\'a llama uya (qaraqan)'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Papa imilla', en: 'Imilla potatoes', pt: 'Batata imilla', qu: 'Imilla papa'}, amount: 200, unit: 'g' },
      { name: {es: 'Habas', en: 'Broad beans', pt: 'Favas', qu: 'Haba'}, amount: 100, unit: 'g' },
      { name: {es: 'Cebolla morada pequeña finamente picada', en: 'Small purple onion finely chopped', pt: 'Cebola roxa pequena finamente picada', qu: 'Uchuy kulli cebolla uchuy kuchusqa'}, amount: 0.5, unit: 'unidad' },
      { name: {es: 'Ramas de huacatay (o quirquiña)', en: 'Huacatay branches (or quirquiña)', pt: 'Ramos de huacatay (ou quirquiña)', qu: 'Huacatay sach\'akuna (utaq quirquiña)'}, amount: 2, unit: 'ramas' },
      { name: {es: 'Limón', en: 'Lemon', pt: 'Limão', qu: 'Limón'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Locotos rojos o verdes (para la llajwa)', en: 'Red or green hot peppers (for llajwa)', pt: 'Pimentas vermelhas ou verdes (para llajwa)', qu: 'Puka utaq q\'umir locoto (llajwa kananpaq)'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Tomate mediano (para la llajwa)', en: 'Medium tomato (for llajwa)', pt: 'Tomate médio (para llajwa)', qu: 'Chawpi tomate (llajwa kananpaq)'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Sal gruesa', en: 'Coarse salt', pt: 'Sal grosso', qu: 'Hatun kachi'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Sal fina', en: 'Fine salt', pt: 'Sal fino', qu: 'Llañu kachi'}, amount: 1, unit: 'cucharadita' }
    ],
    steps: [
      {es: 'Limpieza: Usa un cepillo (incluso de dientes) para limpiar bien la boca, lengua y partes interiores y exteriores de la cabeza, incluso la lana. Enjuaga con agua fría o hervida para eliminar impurezas.', en: 'Cleaning: Use a brush (even a toothbrush) to thoroughly clean the mouth, tongue and interior and exterior parts of the head, including the wool. Rinse with cold or boiled water to remove impurities.', pt: 'Limpeza: Use uma escova (até de dentes) para limpar bem a boca, língua e partes interiores e exteriores da cabeça, incluindo a lã. Enxágue com água fria ou fervida para eliminar impurezas.', qu: 'Ch\'uyanchay: Cepillo (kiru cepillo pas) llamk\'aspa simi, qallu, ukhu hawanpa uya partekunata, millma kaqwanpas sumaq ch\'uyanchay. Chiri utaq t\'impusqa yaku kaqwan maylliy qhellichaykunata hurqunapaq.'},
      {es: 'Salado: Sazona generosamente toda la cabeza con sal; puedes también dejarla en salmuera unas horas para mayor sabor.', en: 'Salting: Season the entire head generously with salt; you can also leave it in brine for a few hours for more flavor.', pt: 'Salgamento: Tempere toda a cabeça generosamente com sal; você também pode deixá-la na salmoura por algumas horas para mais sabor.', qu: 'Kachiy: Hunt\'a uya achka kachi kaqwan condimentay; aswan sabor kananpaq pisi horakunata salmuera ukhupi saqaytapas atikunki.'},
      {es: 'Cocción: Coloca la cabeza en una fuente con agua y sal, dentro del horno precalentado a 200–220°C. Mantén el nivel de agua (añadiendo según sea necesario) para evitar que se seque. Hornea por aproximadamente 3–4 horas (o hasta que la carne se desprenda y la lana se seque).', en: 'Cooking: Place the head in a dish with water and salt, inside the oven preheated to 200–220°C. Maintain the water level (adding as needed) to prevent drying. Bake for approximately 3–4 hours (or until the meat comes off and the wool dries).', pt: 'Cocção: Coloque a cabeça em uma assadeira com água e sal, dentro do forno pré-aquecido a 200–220°C. Mantenha o nível da água (adicionando conforme necessário) para evitar que seque. Asse por aproximadamente 3–4 horas (ou até a carne se desprender e a lã secar).', qu: 'Yanuy: Uya yaku kachi kaqwan fuente ukhupi churay, 200–220°C ñawpaqmanta qhichisqa horno ukhupi. Yaku nivel waqaychay (necesario kaqta yapaspa) ch\'akikananpaq hark\'anapaq. Yaqa 3–4 hora kanay (aycha lluqsikama millma ch\'akikama utaq).'},
      {es: 'Despellejar: Una vez cocida, la lana y cuero se desprenden casi como un guante. Retíralos con cuidado.', en: 'Skinning: Once cooked, the wool and leather come off almost like a glove. Remove them carefully.', pt: 'Esfolar: Uma vez cozida, a lã e o couro se desprendem quase como uma luva. Retire-os com cuidado.', qu: 'Qarquy: Yanusqa kaqtin, millma qara yaqa guante hina lluqsin. Cuidadowan hurquy.'},
      {es: 'Acompañamientos: Sirve la cabeza entera o partida, acompañada de arroz graneado, papas sancochadas o chuño, ensalada ligera (lechuga, tomate) o pan, y llajwa picante.', en: 'Accompaniments: Serve the whole or split head, accompanied by grain rice, boiled potatoes or chuño, light salad (lettuce, tomato) or bread, and spicy llajwa.', pt: 'Acompanhamentos: Sirva a cabeça inteira ou partida, acompanhada de arroz grão, batatas cozidas ou chuño, salada leve (alface, tomate) ou pão, e llajwa picante.', qu: 'Acompañamientos: Hunt\'a utaq rakisqa uya puchkay, arroz graneado, papa yanusqa utaq chuño, ligero ensalada (lechuga, tomate) utaq tanta, hayaq llajwa kaqwanpas.'},
      {es: 'Consumo tradicional: Se suele comer "con la mano", partiendo caras o saboreando ocular y lengua, a menudo en horas nocturnas o madrugadas.', en: 'Traditional consumption: Usually eaten "by hand", breaking faces or savoring eyes and tongue, often during night hours or early morning.', pt: 'Consumo tradicional: Geralmente comido "com a mão", partindo faces ou saboreando olhos e língua, frequentemente durante horas noturnas ou madrugada.', qu: 'Tradicion mikuy: "Makiwan" mikunapaq, uyakuna rakispa utaq ñawi qallu saboreay, sapa kuti tuta utaq paqarin horakunapi.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=J0ugQIC7dj8',
    videoCredit: 'Grover Quinteros',
    department: 'oruro'
  },
  {
    id: 'brazuelo-cordero-oruro',
    name: {
      es: 'Brazuelo de Cordero',
      en: 'Lamb Shoulder',
      pt: 'Paleta de Cordeiro',
      qu: 'Llama Maki'
    },
    description: {
      es: 'Plato tradicional orureño de brazuelo de cordero tierno, cocido lentamente y dorado, acompañado de arroz amarillo, papas y sarza criolla',
      en: 'Traditional Oruro dish of tender lamb shoulder, slowly cooked and golden, accompanied by yellow rice, potatoes and creole sarza',
      pt: 'Prato tradicional de Oruro de paleta de cordeiro macia, cozida lentamente e dourada, acompanhada de arroz amarelo, batatas e sarza criolla',
      qu: 'Oruro tradicion mikuy llama maki llamp\'u, pisilla yanusqa q\'ellosqa, q\'ello arroz, papa, sarza criolla kaqwan'
    },
    categoryId: 'Segundos',
    defaultPortions: 4,
    image: '/images/Brazuelo de cordero.jpg',
    ingredients: [
      { name: {es: 'Brazuelo de cordero', en: 'Lamb shoulder', pt: 'Paleta de cordeiro', qu: 'Llama maki'}, amount: 1.5, unit: 'kg' },
      { name: {es: 'Sal gruesa', en: 'Coarse salt', pt: 'Sal grosso', qu: 'Hatun kachi'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Pimienta negra molida', en: 'Ground black pepper', pt: 'Pimenta preta moída', qu: 'Yana pimienta kutusqa'}, amount: 0.5, unit: 'cucharada' },
      { name: {es: 'Aceite vegetal', en: 'Vegetable oil', pt: 'Óleo vegetal', qu: 'Yura aceite'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Cebollas medianas picadas en brunoise', en: 'Medium onions diced brunoise', pt: 'Cebolas médias picadas em brunoise', qu: 'Chawpi cebolla brunoise kuchusqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Dientes de ajo picados', en: 'Minced garlic cloves', pt: 'Dentes de alho picados', qu: 'Ajos kiru kuchusqa'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Zanahorias cortadas en rodajas', en: 'Carrots cut in slices', pt: 'Cenouras cortadas em fatias', qu: 'Zanahoria rodajas kuchusqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Rama de apio picada', en: 'Chopped celery stalk', pt: 'Talo de aipo picado', qu: 'Apio sach\'a kuchusqa'}, amount: 1, unit: 'rama' },
      { name: {es: 'Tomates pelados picados (lata)', en: 'Diced peeled tomatoes (can)', pt: 'Tomates descascados picados (lata)', qu: 'Tomate qarqusqa kuchusqa (lata)'}, amount: 400, unit: 'g' },
      { name: {es: 'Caldo de carne', en: 'Beef broth', pt: 'Caldo de carne', qu: 'Aycha caldo'}, amount: 2, unit: 'tazas' },
      { name: {es: 'Vino tinto (opcional)', en: 'Red wine (optional)', pt: 'Vinho tinto (opcional)', qu: 'Puka vino (opcional)'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Hoja de laurel', en: 'Bay leaf', pt: 'Folha de louro', qu: 'Laurel raphiñi'}, amount: 1, unit: 'hoja' },
      { name: {es: 'Rama de romero', en: 'Rosemary sprig', pt: 'Ramo de alecrim', qu: 'Romero sach\'a'}, amount: 1, unit: 'rama' }
    ],
    steps: [
      {es: 'Cocer el brazuelo: Coloca los brazuelos en una olla (a presión o tradicional) con agua, sal y la mitad de los condimentos: cebolla, ajo, perejil, apio, pimienta y comino. Cocina 30–90 minutos hasta que estén tiernos.', en: 'Cook the shoulder: Place the shoulders in a pot (pressure or traditional) with water, salt and half the seasonings: onion, garlic, parsley, celery, pepper and cumin. Cook 30–90 minutes until tender.', pt: 'Cozinhe a paleta: Coloque as paletas em uma panela (pressão ou tradicional) com água, sal e metade dos temperos: cebola, alho, salsa, aipo, pimenta e cominho. Cozinhe 30–90 minutos até ficarem macias.', qu: 'Maki yanuy: Maki mankapi (presión utaq tradicion) yaku, kachi, chawpi condimentos kaqwan churay: cebolla, ajos, perejil, apio, pimienta, comino. 30–90 minuto llamp\'u kananpaq yanuy.'},
      {es: 'Reposar y aderezar: Retira y sazona con el resto de condimentos y ají amarillo, si se desea. Deja reposar mínimo 2 horas (algunos dejan más tiempo).', en: 'Rest and season: Remove and season with the remaining seasonings and yellow chili, if desired. Let rest minimum 2 hours (some leave longer).', pt: 'Descansar e temperar: Retire e tempere com o restante dos temperos e pimenta amarela, se desejar. Deixe descansar no mínimo 2 horas (alguns deixam mais tempo).', qu: 'Samariy condimentay: Hurquy hinaspa qhipa condimentos q\'ello uchu kaqwanpas condimentay munanki kaptinqa. Pisi iskay hora samarichiy (wakinqa aswan saqanku).'},
      {es: 'Dorar: Unta aceite en una fuente para horno o sartén y dora el brazuelo por ambos lados hasta formar una capa dorada.', en: 'Brown: Brush oil on a baking dish or pan and brown the shoulder on both sides until a golden layer forms.', pt: 'Dourar: Unte óleo em uma assadeira ou frigideira e doure a paleta dos dois lados até formar uma camada dourada.', qu: 'Q\'ellochay: Aceite horno fuente utaq sartén ukhupi ch\'allay hinaspa maki iskay lado q\'ello capa rurakama q\'ellochay.'},
      {es: 'Cocer papas y arroz: Hierve papas en agua con sal. Para el arroz amarillo: saltea arroz crudo sin aceite, añade ajo, cebolla y palillo/azafrán, luego cocina en agua caliente.', en: 'Cook potatoes and rice: Boil potatoes in salted water. For yellow rice: sauté raw rice without oil, add garlic, onion and turmeric/saffron, then cook in hot water.', pt: 'Cozinhe batatas e arroz: Ferva batatas em água salgada. Para o arroz amarelo: refogue arroz cru sem óleo, adicione alho, cebola e açafrão, depois cozinhe em água quente.', qu: 'Papa arroz yanuy: Papa yaku kachi kaqwan t\'impuy. Q\'ello arroz kananpaq: arroz crudo aceite mana saltear, ajos, cebolla, palillo yapay, chaymanta kuñaq yaku ukhupi yanuy.'},
      {es: 'Preparar la sarza: Mezcla cebolla pluma con tomate, sal y aceite.', en: 'Prepare the sarza: Mix julienned onion with tomato, salt and oil.', pt: 'Prepare a sarza: Misture cebola em fatias finas com tomate, sal e óleo.', qu: 'Sarza wakichiy: Cebolla pluma tomate, kachi, aceite kaqwan chaqruy.'},
      {es: 'Montaje: Sirve el brazuelo con arroz, papas, sarza y ensalada. Algunas versiones incluyen chuño rebozado.', en: 'Assembly: Serve the shoulder with rice, potatoes, sarza and salad. Some versions include battered chuño.', pt: 'Montagem: Sirva a paleta com arroz, batatas, sarza e salada. Algumas versões incluem chuño empanado.', qu: 'Churay: Maki arroz, papa, sarza, ensalada kaqwan puchkay. Wakin ruwaykunapi chuño rebozado kaqtapas.'}
    ],
    videoUrl: 'https://youtu.be/dHXlvCGT0D4',
    videoCredit: 'Cocina Fácil Con Ruth',
    department: 'oruro'
  },
  {
    id: 'timpu-orureno',
    name: {
      es: 'Timpu Orureño',
      en: 'Oruro Style Timpu',
      pt: 'Timpu de Oruro',
      qu: 'Oruro Timpu'
    },
    description: {
      es: 'Plato tradicional orureño con múltiples carnes (cordero, res, pollo), papas, chuño, verduras y arroz khaja, acompañado de ahogado especiado',
      en: 'Traditional Oruro dish with multiple meats (lamb, beef, chicken), potatoes, chuño, vegetables and khaja rice, accompanied by spiced sauce',
      pt: 'Prato tradicional de Oruro com múltiplas carnes (cordeiro, boi, frango), batatas, chuño, vegetais e arroz khaja, acompanhado de molho temperado',
      qu: 'Oruro tradicion mikuy achka aycha (llama, vaca, wallpa), papa, chuño, verduras, khaja arroz, ahogado especiado kaqwan'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Timpu.jpg',
    ingredients: [
      { name: {es: 'Cordero tierno (chuletas)', en: 'Tender lamb (chops)', pt: 'Cordeiro macio (costeletas)', qu: 'Llamp\'u llama (chuletas)'}, amount: 500, unit: 'g' },
      { name: {es: 'Carne de res (pecho o falda)', en: 'Beef (brisket or flank)', pt: 'Carne bovina (peito ou fraldinha)', qu: 'Vaca aycha (ñuñu utaq urku)'}, amount: 500, unit: 'g' },
      { name: {es: 'Pollo', en: 'Chicken', pt: 'Frango', qu: 'Wallpa'}, amount: 500, unit: 'g' },
      { name: {es: 'Papas peladas y enteras', en: 'Peeled whole potatoes', pt: 'Batatas descascadas e inteiras', qu: 'Papa qarqusqa hunt\'a'}, amount: 1, unit: 'kg' },
      { name: {es: 'Chuño remojado y cocido', en: 'Soaked and cooked chuño', pt: 'Chuño embebido e cozido', qu: 'Chuño ch\'uyasqa yanusqa'}, amount: 500, unit: 'g' },
      { name: {es: 'Morcilla', en: 'Blood sausage', pt: 'Morcilha', qu: 'Yawar chorizo'}, amount: 200, unit: 'g' },
      { name: {es: 'Habas', en: 'Broad beans', pt: 'Favas', qu: 'Haba'}, amount: 200, unit: 'g' },
      { name: {es: 'Repollo mediano', en: 'Medium cabbage', pt: 'Repolho médio', qu: 'Chawpi repollo'}, amount: 0.5, unit: 'unidad' },
      { name: {es: 'Cebolla mediana', en: 'Medium onion', pt: 'Cebola média', qu: 'Chawpi cebolla'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Dientes de ajo', en: 'Garlic cloves', pt: 'Dentes de alho', qu: 'Ajos kiru'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Ají panca (pasta de ají rojo)', en: 'Panca chili (red chili paste)', pt: 'Pimenta panca (pasta de pimenta vermelha)', qu: 'Ají panca (puka uchu pasta)'}, amount: 100, unit: 'g' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Sal fina', en: 'Fine salt', pt: 'Sal fino', qu: 'Llañu kachi'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Aceite vegetal', en: 'Vegetable oil', pt: 'Óleo vegetal', qu: 'Yura aceite'}, amount: 0.5, unit: 'taza' }
    ],
    steps: [
      {es: 'Cocer el cordero y verduras base: En olla usual o a presión, coloca el cordero troceado, agua, sal, cebolla y zanahorias. Cocina hasta que la carne esté tierna (aproximadamente 1 hora).', en: 'Cook the lamb and base vegetables: In a regular or pressure pot, place the chopped lamb, water, salt, onion and carrots. Cook until the meat is tender (approximately 1 hour).', pt: 'Cozinhe o cordeiro e vegetais base: Em uma panela comum ou de pressão, coloque o cordeiro em pedaços, água, sal, cebola e cenouras. Cozinhe até a carne ficar macia (aproximadamente 1 hora).', qu: 'Llama verduras base yanuy: Comun utaq presión mankanapi llama t\'aqasqa, yaku, kachi, cebolla, zanahoria churay. Aycha llamp\'u kananpaq yanuy (yaqa huk hora).'},
      {es: 'Agregar papa, chuño y repollo: Añade chuño limpio y remojado. Luego, cuando la carne esté casi lista, incorpora las papas y el repollo. Cocina hasta que todo esté blando.', en: 'Add potato, chuño and cabbage: Add clean and soaked chuño. Then, when the meat is almost ready, add the potatoes and cabbage. Cook until everything is soft.', pt: 'Adicione batata, chuño e repolho: Adicione chuño limpo e embebido. Depois, quando a carne estiver quase pronta, adicione as batatas e o repolho. Cozinhe até tudo ficar macio.', qu: 'Papa, chuño, repollo yapay: Ch\'uya ch\'uyasqa chuño yapay. Chaymanta, aycha yaqa wakichisqa kaqtin, papa repollo yapay. Llapan llamp\'u kananpaq yanuy.'},
      {es: 'Preparar el arroz (khaja): Hierve arroz sin lavar, escúrrelo y enjuágalo. Luego cocina con agua, cebolla, ajo, aceite y sal hasta que los granos estén sueltos.', en: 'Prepare the rice (khaja): Boil unwashed rice, drain and rinse it. Then cook with water, onion, garlic, oil and salt until the grains are loose.', pt: 'Prepare o arroz (khaja): Ferva arroz sem lavar, escorra e enxágue. Depois cozinhe com água, cebola, alho, óleo e sal até os grãos ficarem soltos.', qu: 'Arroz (khaja) wakichiy: Arroz mana mayllasqa t\'impuy, ch\'aquiy maylliy. Chaymanta yaku, cebolla, ajos, aceite, kachi kaqwan yanuy muyu kani kananpaq.'},
      {es: 'Elaborar el ahogado: Sofríe cebolla en pluma. Añade la mezcla molida de ají amarillo, ajo, comino y pimienta. Incorpora caldo del guiso y cocina 15 minutos.', en: 'Make the sauce: Sauté julienned onion. Add the ground mixture of yellow chili, garlic, cumin and pepper. Add broth from the stew and cook 15 minutes.', pt: 'Elabore o refogado: Refogue cebola em fatias finas. Adicione a mistura moída de pimenta amarela, alho, cominho e pimenta. Adicione caldo do ensopado e cozinhe 15 minutos.', qu: 'Ahogado ruray: Cebolla pluma saltear. Q\'ello uchu, ajos, comino, pimienta kutusqa chaqrusqa yapay. Guiso caldota yapay hinaspa 15 minuto yanuy.'},
      {es: 'Presentación: Sirve un trozo de cordero firme sobre chuño, papa, repollo y arroz. Baña con el ahogado. Finalmente, ofrece el caldo aparte, con su toque de sazonadores.', en: 'Presentation: Serve a firm piece of lamb over chuño, potato, cabbage and rice. Bathe with the sauce. Finally, offer the broth separately, with its touch of seasonings.', pt: 'Apresentação: Sirva um pedaço firme de cordeiro sobre chuño, batata, repolho e arroz. Regue com o refogado. Finalmente, ofereça o caldo separadamente, com seu toque de temperos.', qu: 'Puchkay: Huk llama aycha sinchi chuño, papa, repollo, arroz patapi puchkay. Ahogado kaqwan armay. Tukuypi, caldo sapallanpi quy, condimentos kaqwan.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=2Bum6rxuwSk',
    videoCredit: 'Julia Kani',
    department: 'oruro'
  },
  {
    id: 'caldo-cardan-oruro',
    name: {
      es: 'Caldo de Cardán',
      en: 'Cardan Broth',
      pt: 'Caldo de Cardán',
      qu: 'Cardán Caldo'
    },
    description: {
      es: 'Caldo tradicional orureño preparado con testículos de toro (cardanes) y múltiples carnes, cocido lentamente durante horas para obtener un caldo nutritivo y energético',
      en: 'Traditional Oruro broth prepared with bull testicles (cardanes) and multiple meats, slowly cooked for hours to obtain a nutritious and energetic broth',
      pt: 'Caldo tradicional de Oruro preparado com testículos de touro (cardanes) e múltiplas carnes, cozido lentamente por horas para obter um caldo nutritivo e energético',
      qu: 'Oruro tradicion caldo toro testículo (cardanes) achka aycha kaqwan, achka hora pisilla yanusqa nutritivo kallpayuq caldo kananpaq'
    },
    categoryId: 'Sopas',
    defaultPortions: 6,
    image: '/images/Caldo de Cardán.jpg',
    ingredients: [
      { name: {es: 'Testículos de toro (cardanes) cortados en trozos', en: 'Bull testicles (cardanes) cut in pieces', pt: 'Testículos de touro (cardanes) cortados em pedaços', qu: 'Toro testículo (cardanes) t\'aqasqa'}, amount: 500, unit: 'g' },
      { name: {es: 'Carne de pecho de res', en: 'Beef brisket', pt: 'Peito de boi', qu: 'Vaca ñuñu aycha'}, amount: 500, unit: 'g' },
      { name: {es: 'Rabadilla de pollo', en: 'Chicken rump', pt: 'Rabadilha de frango', qu: 'Wallpa chupa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Papas medianas peladas y enteras', en: 'Medium peeled whole potatoes', pt: 'Batatas médias descascadas e inteiras', qu: 'Chawpi papa qarqusqa hunt\'a'}, amount: 3, unit: 'unidades' },
      { name: {es: 'Zanahorias cortadas en rodajas', en: 'Carrots cut in slices', pt: 'Cenouras cortadas em fatias', qu: 'Zanahoria rodajas kuchusqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Arvejas', en: 'Peas', pt: 'Ervilhas', qu: 'Arveja'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Cebolla morada picada finamente', en: 'Purple onion finely chopped', pt: 'Cebola roxa picada finamente', qu: 'Kulli cebolla uchuy kuchusqa'}, amount: 0.5, unit: 'unidad' },
      { name: {es: 'Dientes de ajo picados o molidos', en: 'Garlic cloves chopped or ground', pt: 'Dentes de alho picados ou moídos', qu: 'Ajos kiru kuchusqa utaq kutusqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Aceite', en: 'Oil', pt: 'Óleo', qu: 'Aceite'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 2, unit: 'litros' }
    ],
    steps: [
      {es: 'Preparación inicial: Lava y trocea la pata, nervio y miembro de toro.', en: 'Initial preparation: Wash and chop the leg, nerve and bull member.', pt: 'Preparação inicial: Lave e corte a pata, nervo e membro de touro.', qu: 'Ñawpaq wakichiy: Toro chaki, nervio, miembro maylliy t\'aqay.'},
      {es: 'Cocción larga: En una olla grande, hierve la pata, nervio, miembro de toro, zanahoria, nabo y apio durante 10–12 horas, cubiertos de agua, removiendo de vez en cuando.', en: 'Long cooking: In a large pot, boil the leg, nerve, bull member, carrot, turnip and celery for 10–12 hours, covered with water, stirring occasionally.', pt: 'Cocção longa: Em uma panela grande, ferva a pata, nervo, membro de touro, cenoura, nabo e aipo por 10–12 horas, cobertos com água, mexendo ocasionalmente.', qu: 'Unay yanuy: Hatun mankapi toro chaki, nervio, miembro, zanahoria, nabo, apio 10–12 hora t\'impuy, yaku katawan, kutikuti kuyuchispa.'},
      {es: 'Agregar carnes y arroz: Una hora antes de servir, incorpora pollo, cordero, arroz (lavado) y papas enteras o cortadas. Cocina aproximadamente 20 minutos más.', en: 'Add meats and rice: One hour before serving, add chicken, lamb, rice (washed) and whole or cut potatoes. Cook approximately 20 more minutes.', pt: 'Adicione carnes e arroz: Uma hora antes de servir, adicione frango, cordeiro, arroz (lavado) e batatas inteiras ou cortadas. Cozinhe aproximadamente 20 minutos a mais.', qu: 'Aycha arroz yapay: Huk hora ñawpaq puchkaymanta, wallpa, llama, arroz (mayllasqa), papa hunt\'a utaq kuchusqa yapay. Yaqa 20 minuto aswan yanuy.'},
      {es: 'Huevos duros: Cuece los huevos en otra olla por aproximadamente 15 minutos, luego pélalos y reserva.', en: 'Hard eggs: Cook the eggs in another pot for approximately 15 minutes, then peel and reserve.', pt: 'Ovos duros: Cozinhe os ovos em outra panela por aproximadamente 15 minutos, depois descasque e reserve.', qu: 'Sinchi runtu: Huk mankapi runtu yaqa 15 minuto yanuy, chaymanta qarquy waqaychay.'},
      {es: 'Freír las carnes: Saca las carnes (res, pollo, charque/cordero) y dóralas brevemente en sartén para sellar sabor.', en: 'Fry the meats: Remove the meats (beef, chicken, charque/lamb) and brown them briefly in a pan to seal flavor.', pt: 'Frite as carnes: Retire as carnes (boi, frango, charque/cordeiro) e doure-as brevemente em uma frigideira para selar o sabor.', qu: 'Aycha freír: Aycha (vaca, wallpa, ch\'arki/llama) hurquy hinaspa sartén ukhupi pisi q\'ellochay sabor wichq\'anapaq.'},
      {es: 'Montaje del plato: Sirve en plato hondo: caldo bien caliente, una porción de cada carne, 1–2 papas, arroz y huevo duro. Espolvorea cebollín y acompaña con llajwa.', en: 'Plate assembly: Serve in deep plate: very hot broth, one portion of each meat, 1–2 potatoes, rice and hard egg. Sprinkle scallion and accompany with llajwa.', pt: 'Montagem do prato: Sirva em prato fundo: caldo bem quente, uma porção de cada carne, 1–2 batatas, arroz e ovo duro. Polvilhe cebolinha e acompanhe com llajwa.', qu: 'Plato churay: Ukhu platopi puchkay: kuñaq caldo, sapa aycha huk rakin, 1–2 papa, arroz, sinchi runtu. Cebollín ch\'allay hinaspa llajwa kaqwan.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=PvUovcnC9rk',
    videoCredit: 'Cocinando con Mamá Celsa',
    department: 'oruro'
  },
  {
    id: 'pastel-choclo-oruro',
    name: {
      es: 'Pastel de Choclo',
      en: 'Corn Pie',
      pt: 'Torta de Milho',
      qu: 'Sara Pastel'
    },
    description: {
      es: 'Tradicional pastel orureño con base de pino (carne molida especiada), cubierto con pastelera de choclo cremosa y horneado hasta dorar, acompañado de aceitunas y huevos',
      en: 'Traditional Oruro pie with spiced ground meat base (pino), covered with creamy corn custard and baked until golden, accompanied by olives and eggs',
      pt: 'Torta tradicional de Oruro com base de carne moída temperada (pino), coberta com creme de milho cremoso e assada até dourar, acompanhada de azeitonas e ovos',
      qu: 'Oruro tradicion pastel pino (aycha molida condimentada) patapi, sara cremoso katawan hinaspa kanasqa q\'ello kananpaq, aceituna runtu kaqwan'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Pastel de choclo.jpg',
    ingredients: [
      { name: {es: 'Carne molida (res, pollo o cerdo)', en: 'Ground meat (beef, chicken or pork)', pt: 'Carne moída (boi, frango ou porco)', qu: 'Aycha molida (vaca, wallpa utaq kuchi)'}, amount: 1, unit: 'kg' },
      { name: {es: 'Cebollas grandes picadas en cubos pequeños', en: 'Large onions diced small', pt: 'Cebolas grandes picadas em cubos pequenos', qu: 'Hatun cebolla uchuy cubos kuchusqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Dientes de ajo picados finamente', en: 'Garlic cloves finely chopped', pt: 'Dentes de alho picados finamente', qu: 'Ajos kiru uchuylla kuchusqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Caldo de carne', en: 'Meat broth', pt: 'Caldo de carne', qu: 'Aycha caldo'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Ají de color (pimentón en polvo)', en: 'Color chili (paprika powder)', pt: 'Pimenta colorau (páprica em pó)', qu: 'Llimp\'i uchu (pimentón polvos)'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Comino en polvo', en: 'Cumin powder', pt: 'Cominho em pó', qu: 'Comino polvos'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 3, unit: 'cucharaditas' },
      { name: {es: 'Pimienta negra molida', en: 'Ground black pepper', pt: 'Pimenta preta moída', qu: 'Yana pimienta kutusqa'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Aceite para freír', en: 'Oil for frying', pt: 'Óleo para fritar', qu: 'Freír aceite'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Choclo (maíz) desgranado', en: 'Shelled corn kernels', pt: 'Grãos de milho debulhados', qu: 'Sara muyu hurqusqa'}, amount: 1, unit: 'kg' },
      { name: {es: 'Leche', en: 'Milk', pt: 'Leite', qu: 'Ñuñu'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Mantequilla', en: 'Butter', pt: 'Manteiga', qu: 'Mantequilla'}, amount: 2, unit: 'cucharadas' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 3, unit: 'cucharadas' },
      { name: {es: 'Hojas de albahaca fresca (opcional)', en: 'Fresh basil leaves (optional)', pt: 'Folhas de manjericão fresco (opcional)', qu: 'Albahaca musuq raphikuna (opcional)'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Aceitunas negras sin carozo', en: 'Pitted black olives', pt: 'Azeitonas pretas sem caroço', qu: 'Yana aceituna mana muhu'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Huevos duros cortados en rodajas', en: 'Hard eggs cut in slices', pt: 'Ovos duros cortados em fatias', qu: 'Sinchi runtu rodajas kuchusqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Pasas (opcional)', en: 'Raisins (optional)', pt: 'Passas (opcional)', qu: 'Pasa (opcional)'}, amount: 0.25, unit: 'taza' },
      { name: {es: 'Presas de pollo cocido y desmenuzado (opcional)', en: 'Cooked and shredded chicken pieces (optional)', pt: 'Pedaços de frango cozido e desfiado (opcional)', qu: 'Wallpa yanusqa t\'aqasqa (opcional)'}, amount: 2, unit: 'presas' }
    ],
    steps: [
      {es: 'Prepara el pino: En una olla grande a fuego medio, calienta el aceite y sofríe la cebolla por unos 10 minutos hasta que esté transparente. Agrega el ajo, el ají de color y el comino, y cocina por un minuto más. Incorpora la carne molida y cocina hasta que esté dorada. Vierte el caldo de carne, añade sal y pimienta. Cocina a fuego bajo por al menos 20 minutos.', en: 'Prepare the pino: In a large pot over medium heat, heat oil and sauté onion for about 10 minutes until transparent. Add garlic, color chili and cumin, and cook for one more minute. Add ground meat and cook until golden. Pour meat broth, add salt and pepper. Cook over low heat for at least 20 minutes.', pt: 'Prepare o pino: Em uma panela grande em fogo médio, aqueça o óleo e refogue a cebola por cerca de 10 minutos até ficar transparente. Adicione alho, colorau e cominho, e cozinhe por mais um minuto. Adicione a carne moída e cozinhe até dourar. Despeje o caldo de carne, adicione sal e pimenta. Cozinhe em fogo baixo por pelo menos 20 minutos.', qu: 'Pino wakichiy: Hatun mankapi chawpi ninapi aceite qhichiy hinaspa cebolla 10 minuto ch\'uya kananpaq saltear. Ajos, llimp\'i uchu, comino yapay, huk minuto aswan yanuy. Aycha molida yapay q\'ello kananpaq yanuy. Aycha caldo hich\'ay, kachi pimienta yapay. Pisi ninapi pisi 20 minuto yanuy.'},
      {es: 'Prepara la pastelera de choclo: Licúa el choclo desgranado con la leche hasta obtener una pasta suave. En una olla, derrite la mantequilla y vierte la mezcla de choclo. Cocina a fuego bajo, revolviendo constantemente, hasta que espese. Agrega sal, el azúcar y la albahaca picada.', en: 'Prepare the corn custard: Blend the shelled corn with milk until you get a smooth paste. In a pot, melt butter and pour the corn mixture. Cook over low heat, stirring constantly, until it thickens. Add salt, sugar and chopped basil.', pt: 'Prepare o creme de milho: Bata os grãos de milho com leite até obter uma pasta lisa. Em uma panela, derreta a manteiga e despeje a mistura de milho. Cozinhe em fogo baixo, mexendo constantemente, até engrossar. Adicione sal, açúcar e manjericão picado.', qu: 'Sara pastelera wakichiy: Sara muyu ñuñu kaqwan licuay llamp\'u pasta kananpaq. Mankapi mantequilla ch\'ullachiy hinaspa sara chaqrusqa hich\'ay. Pisi ninapi yanuy, sapa kuti kuyuchispa, rakhu kananpaq. Kachi, asukar, albahaca kuchusqa yapay.'},
      {es: 'Arma el pastel: En una fuente o en moldes individuales, coloca una capa de pino. Encima, distribuye las aceitunas, las rodajas de huevo duro, las pasas y el pollo (si lo usas). Cubre todo con la pastelera de choclo.', en: 'Assemble the pie: In a baking dish or individual molds, place a layer of pino. On top, distribute the olives, hard egg slices, raisins and chicken (if using). Cover everything with the corn custard.', pt: 'Monte a torta: Em uma assadeira ou formas individuais, coloque uma camada de pino. Por cima, distribua as azeitonas, fatias de ovo duro, passas e frango (se usar). Cubra tudo com o creme de milho.', qu: 'Pastel churay: Fuente utaq sapalla moldekunapi pino huk capa churay. Hawanpi aceituna, sinchi runtu rodajas, pasa, wallpa (llamk\'anki kaptinqa) rakinachiy. Llapanta sara pastelera kaqwan katay.'},
      {es: 'Hornea: Espolvorea azúcar sobre la superficie de la pastelera para que se dore. Precalienta el horno a 200°C y hornea por 20 a 30 minutos, o hasta que la superficie esté dorada y burbujeante.', en: 'Bake: Sprinkle sugar over the custard surface so it browns. Preheat oven to 200°C and bake for 20 to 30 minutes, or until surface is golden and bubbly.', pt: 'Asse: Polvilhe açúcar sobre a superfície do creme para que doure. Pré-aqueça o forno a 200°C e asse por 20 a 30 minutos, ou até a superfície ficar dourada e borbulhante.', qu: 'Kanay: Asukar pastelera patapi ch\'allay q\'ello kananpaq. Horno 200°C ñawpaqmanta qhichiy hinaspa 20-30 minuto kanay, hawana q\'ello burbuja kama.'},
      {es: 'Sirve: Saca del horno y deja reposar por unos minutos antes de servir.', en: 'Serve: Remove from oven and let rest for a few minutes before serving.', pt: 'Sirva: Retire do forno e deixe descansar por alguns minutos antes de servir.', qu: 'Puchkay: Hornomanta hurquy hinaspa pisi minutokunata samarichiy ñawpaq puchkaymanta.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=2opNES6JMQs',
    videoCredit: 'Abelca',
    department: 'oruro'
  },
  {
    id: 'pastel-queso-orureno',
    name: {
      es: 'Pastel de Queso Orureño',
      en: 'Oruro Cheese Pastry',
      pt: 'Pastel de Queijo de Oruro',
      qu: 'Oruro Qisu Pastel'
    },
    description: {
      es: 'Tradicional pastel frito orureño con masa casera fina y relleno de queso criollo, espolvoreado con azúcar en polvo al servir',
      en: 'Traditional Oruro fried pastry with fine homemade dough and creole cheese filling, dusted with powdered sugar when served',
      pt: 'Pastel frito tradicional de Oruro com massa caseira fina e recheio de queijo crioulo, polvilhado com açúcar em pó ao servir',
      qu: 'Oruro tradicion pastel frito llañu wasi masa qisu criollo hunt\'asqa kaqwan, puchkaypi asukar polvos ch\'allasqa'
    },
    categoryId: 'Reposteria',
    defaultPortions: 10,
    image: '/images/Pastel de queso.jpg',
    ingredients: [
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigo harina'}, amount: 4, unit: 'tazas' },
      { name: {es: 'Manteca vegetal o de cerdo', en: 'Vegetable or pork lard', pt: 'Banha vegetal ou de porco', qu: 'Yura utaq kuchi manteca'}, amount: 3, unit: 'cucharadas' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 3, unit: 'cucharadas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Agua hirviendo', en: 'Boiling water', pt: 'Água fervente', qu: 'T\'impuq yaku'}, amount: 1.5, unit: 'tazas' },
      { name: {es: 'Queso criollo o mozzarella en lonjas gruesas', en: 'Creole or mozzarella cheese in thick slices', pt: 'Queijo crioulo ou mussarela em fatias grossas', qu: 'Qisu criollo utaq mozzarella rakhu lonjas'}, amount: 500, unit: 'g' },
      { name: {es: 'Aceite abundante para freír', en: 'Abundant oil for frying', pt: 'Óleo abundante para fritar', qu: 'Achka aceite freír kananpaq'}, amount: 1, unit: 'cantidad necesaria' }
    ],
    steps: [
      {es: 'Formar la masa: Sobre una superficie limpia, coloca la harina en forma de volcán. Agrega el azúcar, la sal y la manteca. Vierte poco a poco el agua hirviendo, mezclando con cuchara de palo hasta obtener masa homogénea.', en: 'Form the dough: On a clean surface, place flour in volcano shape. Add sugar, salt and lard. Pour boiling water little by little, mixing with wooden spoon until obtaining homogeneous dough.', pt: 'Forme a massa: Sobre uma superfície limpa, coloque a farinha em forma de vulcão. Adicione açúcar, sal e banha. Despeje água fervente aos poucos, misturando com colher de pau até obter massa homogênea.', qu: 'Masa ruray: Ch\'uya patapi harina volcán rikchaypi churay. Asukar, kachi, manteca yapay. T\'impuq yaku pisillata hich\'ay, yura cuchara kaqwan chaqruy khuska masa kananpaq.'},
      {es: 'Reposo y estirado: Forma bolitas medianas con la masa y cúbrelas con film o bolsa plástica, deja reposar 20 minutos. Estira cada bolita en forma ovalada y fina (casi transparente).', en: 'Rest and stretching: Form medium balls with the dough and cover with film or plastic bag, let rest 20 minutes. Stretch each ball in oval and fine shape (almost transparent).', pt: 'Descanso e estiramento: Forme bolinhas médias com a massa e cubra com filme ou saco plástico, deixe descansar 20 minutos. Estique cada bolinha em forma oval e fina (quase transparente).', qu: 'Samariy tanqay: Masa kaqwan chawpi bolitas ruray hinaspa film utaq plástico bolsa kaqwan katay, 20 minuto samarichiy. Sapa bolita ovalada llañu (yaqa ch\'uya) tanqay.'},
      {es: 'Rellenar y cerrar: Coloca lonjas de queso fresco en el centro de cada círculo. Humedece los bordes con agua, dobla y repulga bien para sellar.', en: 'Fill and close: Place fresh cheese slices in the center of each circle. Moisten edges with water, fold and crimp well to seal.', pt: 'Rechear e fechar: Coloque fatias de queijo fresco no centro de cada círculo. Umedeça as bordas com água, dobre e repuxe bem para selar.', qu: 'Hunt\'achiy wichq\'ay: Musuq qisu lonjas sapa círculo chawpinpi churay. Kantu yaku kaqwan jump\'ichiy, kutkuy repulgar sumaq wichq\'anapaq.'},
      {es: 'Freír: Calienta el aceite en sartén honda. Fríe los pasteles uno por uno hasta dorar ambos lados.', en: 'Fry: Heat oil in deep pan. Fry the pastries one by one until golden on both sides.', pt: 'Fritar: Aqueça o óleo em frigideira funda. Frite os pastéis um por um até dourar dos dois lados.', qu: 'Freír: Aceite ukhu sartén ukhupi qhichiy. Pastel huklla hukllata iskay lado q\'ello kama freír.'},
      {es: 'Presentación: Retira y coloca sobre papel absorbente. Espolvorea con azúcar en polvo antes de servir.', en: 'Presentation: Remove and place on absorbent paper. Dust with powdered sugar before serving.', pt: 'Apresentação: Retire e coloque sobre papel absorvente. Polvilhe com açúcar em pó antes de servir.', qu: 'Puchkay: Hurquy hinaspa ch\'uñuq papel patapi churay. Asukar polvos ch\'allay ñawpaq puchkaymanta.'}
    ],
    videoUrl: 'https://youtu.be/WBA9iacUe-8',
    videoCredit: 'Juana cocina',
    department: 'oruro'
  },
  {
    id: 'kispina-oruro',
    name: {
      es: 'Kispiña',
      en: 'Kispina',
      pt: 'Kispiña',
      qu: 'Kispiña'
    },
    description: {
      es: 'Pan ancestral orureño hecho con harina de quinua tostada, cocido al vapor sobre paja húmeda, con técnica precolombina que conserva tradiciones milenarias del altiplano',
      en: 'Ancestral Oruro bread made with toasted quinoa flour, steamed over wet straw, with pre-Columbian technique that preserves millenary traditions of the highlands',
      pt: 'Pão ancestral de Oruro feito com farinha de quinoa torrada, cozido no vapor sobre palha úmida, com técnica pré-colombiana que preserva tradições milenares do altiplano',
      qu: 'Oruro ñawpa tanta quinua harina kanasqa kaqwan ruwasqa, jump\'isqa ichu patapi waykusqa, ñawpaq Colombo técnica waranqa wata tradiciones waqaychasqa'
    },
    categoryId: 'Reposteria',
    defaultPortions: 40,
    image: '/images/Kispiña.jpg',
    ingredients: [
      { name: {es: 'Harina de quinua tostada', en: 'Toasted quinoa flour', pt: 'Farinha de quinoa torrada', qu: 'Quinua harina kanasqa'}, amount: 4, unit: 'tazas' },
      { name: {es: 'Agua hirviendo', en: 'Boiling water', pt: 'Água fervente', qu: 'T\'impuq yaku'}, amount: 1.5, unit: 'tazas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Cal (opcional, método ancestral)', en: 'Lime (optional, ancestral method)', pt: 'Cal (opcional, método ancestral)', qu: 'Cal (opcional, ñawpa método)'}, amount: 0.25, unit: 'cucharadita' }
    ],
    steps: [
      {es: 'Preparar el agua: En una olla calienta 1 litro de agua con el aceite y la sal hasta que hierva.', en: 'Prepare the water: In a pot heat 1 liter of water with oil and salt until it boils.', pt: 'Prepare a água: Em uma panela aqueça 1 litro de água com óleo e sal até ferver.', qu: 'Yaku wakichiy: Mankapi huk litro yaku aceite kachi kaqwan t\'impukama qhichiy.'},
      {es: 'Formar la masa: En un recipiente, vierte la harina de quinua y añade el agua caliente poco a poco, mezclando con cuchara o mano hasta obtener una pasta moldeable.', en: 'Form the dough: In a container, pour the quinoa flour and add hot water little by little, mixing with spoon or hand until obtaining a moldable paste.', pt: 'Forme a massa: Em um recipiente, despeje a farinha de quinoa e adicione água quente aos poucos, misturando com colher ou mão até obter uma pasta moldável.', qu: 'Masa ruray: Mikhunanapi quinua harina hich\'ay hinaspa kuñaq yaku pisillata yapay, cuchara utaq makiwan chaqruy moldeable pasta kananpaq.'},
      {es: 'Moldear las kispiñas: Humedece las manos con el agua sobrante. Toma porciones de masa y aplástalas formando discos pequeños, aplicando presión con los dedos para darles esa hendidura característica.', en: 'Mold the kispiñas: Moisten hands with remaining water. Take portions of dough and flatten them forming small discs, applying pressure with fingers to give them that characteristic indentation.', pt: 'Molde as kispiñas: Umedeça as mãos com a água restante. Pegue porções de massa e achate-as formando discos pequenos, aplicando pressão com os dedos para dar-lhes essa indentação característica.', qu: 'Kispiña ruray: Maki qhipaq yaku kaqwan jump\'ichiy. Masa rakinakunata hurquy hinaspa tanqay uchuy disco ruraspa, rukana kaqwan ñit\'iy sapalla hendidura kananpaq.'},
      {es: 'Vaporizar: Prepara la olla para vapor colocando paja húmeda en la base. Coloca las kispiñas encima y cocina al vapor tapado durante 30–40 minutos, hasta que cambien a un tono más oscuro.', en: 'Steam: Prepare the pot for steaming by placing wet straw at the base. Place the kispiñas on top and steam covered for 30–40 minutes, until they change to a darker tone.', pt: 'Vaporize: Prepare a panela para vapor colocando palha úmida na base. Coloque as kispiñas em cima e cozinhe no vapor tampado por 30–40 minutos, até mudarem para um tom mais escuro.', qu: 'Waykuy: Manka waykuypaq wakichiy jump\'isqa ichu uraypi churaspa. Kispiña hawanpi churay hinaspa katasqa 30–40 minuto waykuy, aswan yana llimp\'i tikrakama.'},
      {es: 'Servir: Retira con cuidado y sirve caliente o a temperatura ambiente. Tradicionalmente se acompaña con queso fresco.', en: 'Serve: Remove carefully and serve hot or at room temperature. Traditionally accompanied with fresh cheese.', pt: 'Sirva: Retire com cuidado e sirva quente ou à temperatura ambiente. Tradicionalmente acompanhado com queijo fresco.', qu: 'Puchkay: Cuidadowan hurquy hinaspa kuñaq utaq wasi temperatura kaqwan puchkay. Tradicionalmente musuq qisu kaqwan.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=mzON5PVa7t4',
    videoCredit: 'Jose Heredia',
    department: 'oruro'
  },
  {
    id: 'bunuelos-orurenos',
    name: {
      es: 'Buñuelos Orureños',
      en: 'Oruro Fritters',
      pt: 'Bolinhos de Oruro',
      qu: 'Oruro Buñuelos'
    },
    description: {
      es: 'Tradicionales buñuelos orureños con masa fermentada y levadura, fritos hasta dorar y bañados en miel de caña o almíbar de chancaca, perfectos para celebraciones',
      en: 'Traditional Oruro fritters with fermented dough and yeast, fried until golden and bathed in cane honey or chancaca syrup, perfect for celebrations',
      pt: 'Bolinhos tradicionais de Oruro com massa fermentada e fermento, fritos até dourar e banhados em mel de cana ou calda de chancaca, perfeitos para celebrações',
      qu: 'Oruro tradicion buñuelos fermentado masa levadura kaqwan, q\'ello kama frito hinaspa caña miel utaq chancaca almíbar kaqwan armakusqa, raymikuna kananpaq'
    },
    categoryId: 'Reposteria',
    defaultPortions: 16,
    image: '/images/Buñuelos orureños.jpg',
    ingredients: [
      { name: {es: 'Agua hirviendo (con anís opcional)', en: 'Boiling water (with optional anise)', pt: 'Água fervente (com anis opcional)', qu: 'T\'impuq yaku (anís opcional kaqwan)'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Harina de trigo', en: 'Wheat flour', pt: 'Farinha de trigo', qu: 'Trigo harina'}, amount: 2.25, unit: 'tazas' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Levadura seca', en: 'Dry yeast', pt: 'Fermento seco', qu: 'Ch\'aki levadura'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Aceite para freír', en: 'Oil for frying', pt: 'Óleo para fritar', qu: 'Freír aceite'}, amount: 1, unit: 'cantidad necesaria' },
      { name: {es: 'Miel de caña o almíbar para acompañar', en: 'Cane honey or syrup to accompany', pt: 'Mel de cana ou calda para acompanhar', qu: 'Caña miel utaq almíbar kananpaq'}, amount: 1, unit: 'cantidad necesaria' }
    ],
    steps: [
      {es: 'Hidrata la levadura en agua tibia con azúcar, deja que fermente.', en: 'Hydrate the yeast in warm water with sugar, let it ferment.', pt: 'Hidrate o fermento em água morna com açúcar, deixe fermentar.', qu: 'Levadura q\'uñi yaku asukar kaqwan jump\'ichiy, fermentananpaq saqay.'},
      {es: 'Mezcla harina, azúcar, levadura, agua de anís, huevos; amasa hasta obtener masa pegajosa.', en: 'Mix flour, sugar, yeast, anise water, eggs; knead until obtaining sticky dough.', pt: 'Misture farinha, açúcar, fermento, água de anis, ovos; amasse até obter massa pegajosa.', qu: 'Harina, asukar, levadura, anís yaku, runtu chaqruy; k\'askaq masa kananpaq tanqay.'},
      {es: 'Deja reposar 30 minutos para que crezca.', en: 'Let rest 30 minutes to rise.', pt: 'Deixe descansar 30 minutos para crescer.', qu: 'Kimsa chunka minuto samarichiy wiñananpaq.'},
      {es: 'Con las manos engrasadas, forma esferas o argollas.', en: 'With greased hands, form spheres or rings.', pt: 'Com as mãos untadas, forme esferas ou argolas.', qu: 'Grasa maki kaqwan, esfera utaq argolla ruray.'},
      {es: 'Fríe en aceite caliente hasta dorar por ambos lados.', en: 'Fry in hot oil until golden on both sides.', pt: 'Frite em óleo quente até dourar dos dois lados.', qu: 'Kuñaq aceite ukhupi iskay lado q\'ello kama freír.'},
      {es: 'Escurre y baña con miel de caña o almíbar de chancaca.', en: 'Drain and bathe with cane honey or chancaca syrup.', pt: 'Escorra e banhe com mel de cana ou calda de chancaca.', qu: 'Ch\'aquiy hinaspa caña miel utaq chancaca almíbar kaqwan armay.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=unXJzSSwICg',
    videoCredit: 'Natalí sosa',
    department: 'oruro'
  },
  {
    id: 'api-orureño',
    name: {
      es: 'Api orureño',
      en: 'Oruro Api',
      pt: 'Api de Oruro',
      qu: 'Oruro Api'
    },
    description: {
      es: 'Bebida caliente tradicional de Oruro, elaborada con maíz morado o amarillo molido, especias aromáticas y azúcar. Reconfortante y nutritiva, perfecta para las mañanas frías del altiplano.',
      en: 'Traditional hot drink from Oruro, made with ground purple or yellow corn, aromatic spices and sugar. Comforting and nutritious, perfect for cold mornings in the highlands.',
      pt: 'Bebida quente tradicional de Oruro, feita com milho roxo ou amarelo moído, especiarias aromáticas e açúcar. Reconfortante e nutritiva, perfeita para manhãs frias do altiplano.',
      qu: 'Oruro llaqtamanta q\'uñi upyana, kulli utaq q\'illu sara murusqa, especias sumaq asnayuq, asukar kaqwan. Kallpachaq, kawsaypaq, chiri tutamanta paqarinkunapaq allin.'
    },
    categoryId: 'Bebidas',
    defaultPortions: 4,
    image: '/images/Api.jpeg',
    ingredients: [
      { name: {es: 'Maíz morado o amarillo molido', en: 'Ground purple or yellow corn', pt: 'Milho roxo ou amarelo moído', qu: 'Sara kulli utaq q\'illu murusqa'}, amount: 200, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'litro' },
      { name: {es: 'Ramitas de canela', en: 'Cinnamon sticks', pt: 'Paus de canela', qu: 'Canela k\'aspi'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Clavos de olor', en: 'Cloves', pt: 'Cravos-da-índia', qu: 'Clavo'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 100, unit: 'g' }
    ],
    steps: [
      {
        es: 'En una olla mediana, poner el litro de agua y añadir las ramitas de canela y los clavos de olor. Llevar a ebullición a fuego medio-alto.',
        en: 'In a medium pot, put the liter of water and add the cinnamon sticks and cloves. Bring to a boil over medium-high heat.',
        pt: 'Em uma panela média, coloque o litro de água e adicione os paus de canela e os cravos. Leve para ferver em fogo médio-alto.',
        qu: 'Chawpi qiru ukhupi, litru yaku churay, canela k\'aspi, clavo yapaykuy. Chawpi-hatun ninapi t\'impuchiy.'
      },
      {
        es: 'Una vez que el agua esté hirviendo, reducir el fuego a medio-bajo. Comenzar a añadir el maíz molido poco a poco, en forma de lluvia, mientras remueves constantemente con una cuchara de madera para evitar que se formen grumos.',
        en: 'Once the water is boiling, reduce heat to medium-low. Start adding the ground corn little by little, like rain, while stirring constantly with a wooden spoon to prevent lumps from forming.',
        pt: 'Quando a água estiver fervendo, reduza o fogo para médio-baixo. Comece a adicionar o milho moído aos poucos, como chuva, enquanto mexe constantemente com uma colher de pau para evitar que se formem grumos.',
        qu: 'Yaku t\'impuchkaspa, ninata chawpi-uray kama pisiyachiy. Sara murusqata pisi pisi, para hina, churakamuy, sapan kuti madera kucharawan kuyuchkaspa, mana phatakunampaq.'
      },
      {
        es: 'Continuar cocinando a fuego medio-bajo, removiendo frecuentemente, hasta que la mezcla comience a espesar ligeramente. Esto tomará aproximadamente 10-15 minutos. El api debe tener una consistencia cremosa pero líquida.',
        en: 'Continue cooking over medium-low heat, stirring frequently, until the mixture begins to thicken slightly. This will take about 10-15 minutes. The api should have a creamy but liquid consistency.',
        pt: 'Continue cozinhando em fogo médio-baixo, mexendo frequentemente, até que a mistura comece a engrossar levemente. Isso levará cerca de 10-15 minutos. O api deve ter uma consistência cremosa mas líquida.',
        qu: 'Chawpi-uray ninapi wayk\'ukamuy, sapa kuti kuyuchkaspa, mezcla pisi llump\'uyakama. Kay 10-15 minuto hap\'inqa. Api llamp\'u hinaspa yakuyuq kanan tiyan.'
      },
      {
        es: 'Una vez que el api haya espesado a tu gusto, agregar el azúcar y mezclar bien hasta que se disuelva completamente. Probar y ajustar el dulzor según tu preferencia.',
        en: 'Once the api has thickened to your liking, add the sugar and mix well until completely dissolved. Taste and adjust sweetness to your preference.',
        pt: 'Quando o api engrossar ao seu gosto, adicione o açúcar e misture bem até dissolver completamente. Prove e ajuste o doce à sua preferência.',
        qu: 'Api munasqayki hina llump\'uykukama, asukarta yapaykuy, sumaq tinkuy tukuy chinkaykama. Pruebay, misk\'ita munasqaykimanhina allichay.'
      },
      {
        es: 'Retirar del fuego y servir inmediatamente en tazas o jarros mientras está bien caliente. El api orureño se disfruta especialmente en las mañanas frías, a menudo acompañado de buñuelos, empanadas o pasteles.',
        en: 'Remove from heat and serve immediately in cups or mugs while very hot. Oruro api is especially enjoyed on cold mornings, often accompanied by fritters, empanadas or pastries.',
        pt: 'Retire do fogo e sirva imediatamente em xícaras ou canecas enquanto está bem quente. O api de Oruro é especialmente apreciado nas manhãs frias, frequentemente acompanhado de sonhos, empanadas ou bolos.',
        qu: 'Ninamanta hurquy, taza utaq jarros ukhupi ancha q\'uñi kachkaspa apaykuy. Oruro api chiri tutamanta paqarinkunapi ancha kusisqa upiykun, sapa kuti buñuelos, empanadas utaq pasteles kaqwan.'
      }
    ],
    videoUrl: 'https://youtu.be/q4XkkAlSNM8',
    department: 'oruro'
  },
  {
    id: 'kalapurka-potosina',
    name: {
      es: 'Kalapurka Potosina',
      en: 'Potosi Kalapurka',
      pt: 'Kalapurka de Potosí',
      qu: 'Potosí Kalapurka'
    },
    description: {
      es: 'Plato tradicional potosino con técnica ancestral única de cocción con piedras volcánicas al rojo vivo, preparado con charque, papas y harinas de maíz blanco y negro',
      en: 'Traditional Potosi dish with unique ancestral technique of cooking with red-hot volcanic stones, prepared with charque, potatoes and white and black corn flours',
      pt: 'Prato tradicional de Potosí com técnica ancestral única de cozimento com pedras vulcânicas em brasa, preparado com charque, batatas e farinhas de milho branco e preto',
      qu: 'Potosí tradicion mikuy sapalla ñawpa técnica volcánico rumi ruphay kaqwan yanuy, ch\'arki, papa, yuraq yana sara harina kaqwan wakichisqa'
    },
    categoryId: 'Segundos',
    defaultPortions: 8,
    image: '/images/Kalapurka Potosina.jpg',
    ingredients: [
      { name: {es: 'Carne o charque de res', en: 'Beef or beef charque', pt: 'Carne ou charque de boi', qu: 'Vaca aycha utaq ch\'arki'}, amount: 1, unit: 'kg' },
      { name: {es: 'Papas holandesa', en: 'Dutch potatoes', pt: 'Batatas holandesas', qu: 'Holandesa papa'}, amount: 8, unit: 'unidades' },
      { name: {es: 'Harina de maíz blanco', en: 'White corn flour', pt: 'Farinha de milho branco', qu: 'Yuraq sara harina'}, amount: 0.25, unit: 'libra' },
      { name: {es: 'Harina maíz negro (willkaparu)', en: 'Black corn flour (willkaparu)', pt: 'Farinha de milho preto (willkaparu)', qu: 'Yana sara harina (willkaparu)'}, amount: 0.5, unit: 'libra' },
      { name: {es: 'Ají colorado molido', en: 'Ground red chili', pt: 'Pimenta vermelha moída', qu: 'Puka uchu kutusqa'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Cebolla picada finamente', en: 'Finely chopped onion', pt: 'Cebola picada finamente', qu: 'Cebolla uchuylla kuchusqa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Ajo molido fino', en: 'Finely ground garlic', pt: 'Alho moído fino', qu: 'Ajos uchuylla kutusqa'}, amount: 1, unit: 'diente' },
      { name: {es: 'Orégano', en: 'Oregano', pt: 'Orégano', qu: 'Orégano'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Pimienta al gusto', en: 'Pepper to taste', pt: 'Pimenta a gosto', qu: 'Pimienta munaypi'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Piedras volcánicas medianas', en: 'Medium volcanic stones', pt: 'Pedras vulcânicas médias', qu: 'Chawpi volcánico rumi'}, amount: 2, unit: 'unidades' }
    ],
    steps: [
      {es: 'Calentar las piedras volcánicas en brasa a fuego vivo. Si lo hace en casa puede hacerlo sobre la rejilla en la hornilla, al mismo tiempo que se empieza a cocinar.', en: 'Heat the volcanic stones on embers over high heat. If doing at home, you can do it on the grill on the stove, at the same time you start cooking.', pt: 'Aqueça as pedras vulcânicas em brasas em fogo alto. Se fizer em casa, pode fazê-lo sobre a grelha no fogão, ao mesmo tempo que começa a cozinhar.', qu: 'Volcánico rumi brasapi hatun ninapi qhichiy. Wasipi ruwaspa hornilla rejilla patapi ruwayta atikunki, yanuy qallarispa kaqwan huklla pachapi.'},
      {es: 'Para acelerar puede colocar en una olla a presión hacer cocer el charque por 20 minutos, luego aplastar en un batán o un mortero y deshilar la carne y dejar en reserva tanto el agua como el charque.', en: 'To speed up, you can place in a pressure cooker to cook the charque for 20 minutes, then crush in a mortar and shred the meat and reserve both the water and the charque.', pt: 'Para acelerar, pode colocar em uma panela de pressão para cozinhar o charque por 20 minutos, depois esmagar em um pilão e desfiar a carne e reservar tanto a água quanto o charque.', qu: 'Utqhachinapaq, presión mankapi ch\'arki 20 minuto yanuyta atikunki, chaymanta batán utaq mortero ukhupi takay hinaspa aycha t\'aqay, yaku ch\'arki iskaynintataq waqaychay.'},
      {es: 'En una sartén con aceite, sofríe el ajo y la cebolla, agregar el ají colorado, sal, comino y pimienta, y cocinar hasta que se seque junto al charque.', en: 'In a pan with oil, sauté the garlic and onion, add the red chili, salt, cumin and pepper, and cook until dry along with the charque.', pt: 'Em uma frigideira com óleo, refogue o alho e a cebola, adicione a pimenta vermelha, sal, cominho e pimenta, e cozinhe até secar junto com o charque.', qu: 'Sartén aceite kaqwan ajos cebolla saltear, puka uchu, kachi, comino, pimienta yapay, ch\'arki kaqwan ch\'aki kananpaq yanuy.'},
      {es: 'Agregar las papas en una olla caliente y cocinarlas.', en: 'Add the potatoes in a hot pot and cook them.', pt: 'Adicione as batatas em uma panela quente e cozinhe-as.', qu: 'Papa kuñaq mankapi yapay hinaspa yanuy.'},
      {es: 'En un recipiente disolver con agua o caldo del charque y mezclar las harinas de maíz con sal, batir enérgicamente para que no formen grumos, verter este preparado a la olla cuando hayan cocido las papas.', en: 'In a container dissolve with water or charque broth and mix the corn flours with salt, beat vigorously so they don\'t form lumps, pour this preparation into the pot when the potatoes have cooked.', pt: 'Em um recipiente dissolva com água ou caldo de charque e misture as farinhas de milho com sal, bata vigorosamente para que não formem grumos, despeje este preparo na panela quando as batatas estiverem cozidas.', qu: 'Mikhunanapi yaku utaq ch\'arki caldo kaqwan ch\'ullachiy hinaspa sara harina kachi kaqwan chaqruy, sinchita batiy mana t\'uru ruwakunanpaq, kay wakichisqa papa yanusqa kaqtin mankapi hich\'ay.'},
      {es: 'Una vez que todo esté mezclado, apagar la hornilla y terminar de cocinar con las piedras volcánicas, para ello se debe tomar con una tenaza las piedras calentadas al rojo vivo e introducirlas en la olla.', en: 'Once everything is mixed, turn off the stove and finish cooking with the volcanic stones, for this you must take with tongs the stones heated red-hot and introduce them into the pot.', pt: 'Uma vez que tudo esteja misturado, desligue o fogão e termine de cozinhar com as pedras vulcânicas, para isso deve pegar com uma pinça as pedras aquecidas em brasa e introduzi-las na panela.', qu: 'Llapan chaqrusqa kaqtin, hornilla wañuchiy hinaspa volcánico rumi kaqwan yanuy tukuy, chaypaq tenaza kaqwan ruphay rumi hurquyspa mankapi churay.'},
      {es: 'Estas rocas, al momento de hacer contacto con el agua fría, empezarán a hervir, remover hasta que se termine de cocer.', en: 'These rocks, when making contact with cold water, will start to boil, stir until cooking is finished.', pt: 'Essas rochas, ao fazer contato com a água fria, começarão a ferver, mexa até que termine de cozinhar.', qu: 'Kay rumi chiri yaku kaqwan tupachikuqtin t\'impuy qallarinqa, yanuy tukuykama kuyuchiy.'},
      {es: 'Servir y degustar de este delicioso plato!', en: 'Serve and enjoy this delicious dish!', pt: 'Sirva e aproveite este prato delicioso!', qu: 'Kay sumaq mikuy puchkay hinaspa mikhuy!'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=wal0SMekWOw',
    videoCredit: 'Dsenig xtreme Publicidad',
    department: 'potosi'
  },
  {
    id: 'sopa-quinua-potosina',
    name: {
      es: 'Sopa de Quinua',
      en: 'Quinoa Soup',
      pt: 'Sopa de Quinoa',
      qu: 'Kinwa T\'impu'
    },
    description: {
      es: 'Sopa nutritiva y tradicional potosina con quinua andina, costillas de res, verduras frescas y papas imillas, preparada con técnica ancestral de remojo nocturno',
      en: 'Nutritious and traditional Potosi soup with Andean quinoa, beef ribs, fresh vegetables and imilla potatoes, prepared with ancestral overnight soaking technique',
      pt: 'Sopa nutritiva e tradicional de Potosí com quinoa andina, costelas de boi, vegetais frescos e batatas imillas, preparada com técnica ancestral de molho noturno',
      qu: 'Potosí tradicion nutritivo t\'impu kinwa andina kaqwan, vaca tullu, musuq verdura, imilla papa kaqwan, tuta ch\'uyanchay ñawpa técnica kaqwan wakichisqa'
    },
    categoryId: 'Sopas',
    defaultPortions: 6,
    image: '/images/Sopa de Quinua.jpg',
    ingredients: [
      { name: {es: 'Costillas de carne de vaca', en: 'Beef ribs', pt: 'Costelas de boi', qu: 'Vaca aycha tullu'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Papas imillas', en: 'Imilla potatoes', pt: 'Batatas imillas', qu: 'Imilla papa'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Quinua (remojar noche antes)', en: 'Quinoa (soak night before)', pt: 'Quinoa (deixar de molho na noite anterior)', qu: 'Kinwa (tuta ñawpaq ch\'uyanchay)'}, amount: 1, unit: 'taza' },
      { name: {es: 'Arvejas', en: 'Peas', pt: 'Ervilhas', qu: 'Alveja'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Habas', en: 'Fava beans', pt: 'Favas', qu: 'Haba'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Cebolla', en: 'Onion', pt: 'Cebola', qu: 'Cebolla'}, amount: 1, unit: 'cabeza' },
      { name: {es: 'Zanahorias', en: 'Carrots', pt: 'Cenouras', qu: 'Zanahoria'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Orégano', en: 'Oregano', pt: 'Orégano', qu: 'Orégano'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Perejil', en: 'Parsley', pt: 'Salsa', qu: 'Perejil'}, amount: 2, unit: 'ramitas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' }
    ],
    steps: [
      {es: 'Una noche antes lavar bien la quinua y dejarlo remojar para que salga su sabor amargo.', en: 'One night before, wash the quinoa well and let it soak to remove its bitter taste.', pt: 'Uma noite antes, lave bem a quinoa e deixe de molho para que saia o sabor amargo.', qu: 'Huk tuta ñawpaq kinwa sumaqta maylliy hinaspa k\'iri sabor lluqsinanpaq ch\'uyanchay.'},
      {es: 'Comienza a picar las verduras junto a la carne.', en: 'Start chopping the vegetables along with the meat.', pt: 'Comece a picar os vegetais junto com a carne.', qu: 'Verdura aycha kaqwan kuchuy qallariy.'},
      {es: 'Poner en una olla poner agua y cuando ya esté hirviendo agregar la carne de vaca.', en: 'Put water in a pot and when it is boiling add the beef.', pt: 'Coloque água em uma panela e quando estiver fervendo adicione a carne bovina.', qu: 'Mankapi yaku churay hinaspa t\'impuqtin vaca aycha yapay.'},
      {es: 'Pasado unos 5 min. aproximadamente agregar la quinua.', en: 'After about 5 minutes, add the quinoa.', pt: 'Depois de cerca de 5 minutos, adicione a quinoa.', qu: 'Pichqa minuto pasaspa kinwa yapay.'},
      {es: 'La carne de vaca o cordero se tiene que cocinar aproximadamente por 1 hora juntamente con la quinua.', en: 'The beef or lamb must be cooked for approximately 1 hour together with the quinoa.', pt: 'A carne bovina ou de cordeiro deve ser cozinhada por aproximadamente 1 hora junto com a quinoa.', qu: 'Vaca utaq oveja aycha huk hora kinwa kaqwan kuska yanuna.'},
      {es: 'Luego de ese tiempo se debe echar las verduras.', en: 'After that time, add the vegetables.', pt: 'Depois desse tempo, adicione os vegetais.', qu: 'Chay tiempo qhipanpi verdura churay.'},
      {es: 'Pasado unos 15 min de haber echado las verduras echa la papa picada o partida por la mitad.', en: 'After about 15 minutes of adding the vegetables, add the chopped or halved potatoes.', pt: 'Depois de cerca de 15 minutos de ter adicionado os vegetais, adicione as batatas picadas ou cortadas pela metade.', qu: 'Verdura churasqa chunka pichqa minuto pasaspa papa kuchusqa utaq chawpi t\'aqasqa churay.'},
      {es: 'Faltando 5 min para apagar se debe echar la sal ya que si se echa antes evitará que la quinua reviente.', en: 'With 5 minutes left before turning off, add the salt, as adding it earlier will prevent the quinoa from bursting.', pt: 'Faltando 5 minutos para desligar, adicione o sal, pois se adicionar antes impedirá que a quinoa estoure.', qu: 'Pichqa minuto wañuchinamanta kachita churay, ñawpaq churaspa kinwa mana phawananpaq.'},
      {es: 'Cuando ya haya cocido todo, apaga, sirve en un plato y echa por encima el perejil.', en: 'When everything is cooked, turn off, serve on a plate and sprinkle parsley on top.', pt: 'Quando tudo estiver cozido, desligue, sirva em um prato e polvilhe salsa por cima.', qu: 'Llapan yanusqa kaqtin wañuchiy, platopi puchkay hinaspa perejil hawanpi ch\'uy.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=e7sZkuekYro',
    videoCredit: 'La Warmi Rosa',
    department: 'potosi'
  },
  {
    id: 'pastel-quinua-potosino',
    name: {
      es: 'Pastel de Quinua',
      en: 'Quinoa Casserole',
      pt: 'Torta de Quinoa',
      qu: 'Kinwa Pastel'
    },
    description: {
      es: 'Exquisito pastel potosino gratinado con quinua andina, relleno de carne molida, verduras frescas y queso derretido, horneado hasta obtener textura dorada y cremosa',
      en: 'Exquisite gratinated Potosi casserole with Andean quinoa, filled with ground meat, fresh vegetables and melted cheese, baked until golden and creamy texture',
      pt: 'Requintada torta gratinada de Potosí com quinoa andina, recheada com carne moída, vegetais frescos e queijo derretido, assada até obter textura dourada e cremosa',
      qu: 'Sumaq Potosí pastel gratinado kinwa andina kaqwan, aycha kutusqa, musuq verdura, qisu ch\'ullasqa hunt\'asqa, q\'ello hinaspa llamp\'u kananpaq hornopi yanusqa'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Pastel de Quinua.jpg',
    ingredients: [
      { name: {es: 'Quinua (lavar a fondo)', en: 'Quinoa (wash thoroughly)', pt: 'Quinoa (lavar completamente)', qu: 'Kinwa (sumaqta mayllana)'}, amount: 400, unit: 'g' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'litro' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Queso rallado', en: 'Grated cheese', pt: 'Queijo ralado', qu: 'Qisu rallado'}, amount: 0.5, unit: 'taza' },
      { name: {es: 'Salchicha cortada en cubos', en: 'Sausage cut in cubes', pt: 'Salsicha cortada em cubos', qu: 'Salchicha cubo kuchusqa'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Carne molida', en: 'Ground meat', pt: 'Carne moída', qu: 'Aycha kutusqa'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Habas cortadas en trozos', en: 'Fava beans cut in pieces', pt: 'Favas cortadas em pedaços', qu: 'Haba t\'aqasqa'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Tomates', en: 'Tomatoes', pt: 'Tomates', qu: 'Tomate'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Morrón verde', en: 'Green bell pepper', pt: 'Pimentão verde', qu: 'Verde morrón'}, amount: 0.5, unit: 'unidad' },
      { name: {es: 'Zanahoria mediana', en: 'Medium carrot', pt: 'Cenoura média', qu: 'Chawpi zanahoria'}, amount: 1, unit: 'unidad' },
      { name: {es: 'Perejil', en: 'Parsley', pt: 'Salsa', qu: 'Perejil'}, amount: 2, unit: 'ramas' },
      { name: {es: 'Ajo grande', en: 'Large garlic', pt: 'Alho grande', qu: 'Hatun ajos'}, amount: 1, unit: 'diente' },
      { name: {es: 'Hoja de laurel', en: 'Bay leaf', pt: 'Folha de louro', qu: 'Laurel raphiy'}, amount: 1, unit: 'hoja' },
      { name: {es: 'Comino', en: 'Cumin', pt: 'Cominho', qu: 'Comino'}, amount: 1, unit: 'pizca' },
      { name: {es: 'Pimienta al gusto', en: 'Pepper to taste', pt: 'Pimenta a gosto', qu: 'Pimienta munaypi'}, amount: 0.5, unit: 'cucharadita' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharada' },
      { name: {es: 'Queso rallado para gratinar', en: 'Grated cheese for gratin', pt: 'Queijo ralado para gratinar', qu: 'Qisu rallado gratinanpaq'}, amount: 200, unit: 'g' }
    ],
    steps: [
      {es: 'Comienza preparando la quinua. Enjuágala bien bajo el chorro del grifo, frotándola con las manos durante aproximadamente 30 segundos para eliminar cualquier amargor.', en: 'Start by preparing the quinoa. Rinse it well under running water, rubbing it with your hands for about 30 seconds to remove any bitterness.', pt: 'Comece preparando a quinoa. Enxágue bem sob água corrente, esfregando com as mãos por cerca de 30 segundos para remover qualquer amargor.', qu: 'Kinwa wakichiyta qallariy. Sumaqta grifo yaku ukhupi maylliy, makiwan churuskispa kimsa chunka segundo k\'iri sabor hurqunaypaq.'},
      {es: 'Luego, coloca la quinua en una olla con 6 partes de agua y cocínala a fuego medio hasta que se seque completamente.', en: 'Then, place the quinoa in a pot with 6 parts water and cook it over medium heat until completely dry.', pt: 'Em seguida, coloque a quinoa em uma panela com 6 partes de água e cozinhe em fogo médio até secar completamente.', qu: 'Chaymanta kinwa mankapi suqta kuti yaku kaqwan churay hinaspa chawpi ninapi hunt\'ata ch\'aki kananpaq yanuy.'},
      {es: 'Una vez cocida, deja que la quinua se enfríe un poco y luego agrega 1/2 taza de queso rallado, los huevos y la salchicha picada. Mezcla bien todos los ingredientes.', en: 'Once cooked, let the quinoa cool a bit and then add 1/2 cup grated cheese, eggs and chopped sausage. Mix all ingredients well.', pt: 'Uma vez cozida, deixe a quinoa esfriar um pouco e depois adicione 1/2 xícara de queijo ralado, os ovos e a salsicha picada. Misture bem todos os ingredientes.', qu: 'Yanusqa kaqtin kinwa pisi chiriyachiy hinaspa medio taza qisu rallado, runtu, salchicha kuchusqa yapay. Llapan ingrediente sumaqta chaqruy.'},
      {es: 'En una sartén con un poco de aceite de oliva, sofríe la carne molida y las habas peladas y cortadas en 6 trozos, sin piel.', en: 'In a pan with a little olive oil, sauté the ground meat and peeled fava beans cut into 6 pieces, without skin.', pt: 'Em uma frigideira com um pouco de azeite, refogue a carne moída e as favas descascadas e cortadas em 6 pedaços, sem pele.', qu: 'Sartén pisi oliva aceite kaqwan aycha kutusqa, haba qaraqan hurqusqa suqta t\'aqapi kuchusqa saltear, mana qaraniyuq.'},
      {es: 'En otra parte, licua los tomates, perejil, zanahoria y morrón, todos previamente cortados.', en: 'Separately, blend the tomatoes, parsley, carrot and bell pepper, all previously cut.', pt: 'Separadamente, bata os tomates, salsa, cenoura e pimentão, todos previamente cortados.', qu: 'Huk ladopi tomate, perejil, zanahoria, morrón llapanta ñawpaqmanta kuchusqa licuay.'},
      {es: 'Incorpora esta mezcla a la carne, sazona con sal, pimienta y una pizca de comino. Cocina a fuego lento hasta que la mezcla se reduzca y tenga una consistencia semi-espesa.', en: 'Add this mixture to the meat, season with salt, pepper and a pinch of cumin. Cook over low heat until the mixture reduces and has a semi-thick consistency.', pt: 'Incorpore esta mistura à carne, tempere com sal, pimenta e uma pitada de cominho. Cozinhe em fogo baixo até que a mistura reduza e tenha consistência semi-espessa.', qu: 'Kay chaqrusqa aycha kaqman yapay, kachi, pimienta, pisi comino kaqwan condimentay. Pisi ninapi yanuy chaqrusqa pisiyananpaq hinaspa chawpi raku kananpaq.'},
      {es: 'En una fuente apta para horno, coloca la mitad de la quinua, luego agrega todo el relleno y cubre con el resto de la quinua.', en: 'In an oven-safe dish, place half the quinoa, then add all the filling and cover with the rest of the quinoa.', pt: 'Em uma forma própria para forno, coloque metade da quinoa, depois adicione todo o recheio e cubra com o resto da quinoa.', qu: 'Horno ukhupi churana fuente ukhupi kinwa chawpi churay, chaymanta llapan hunt\'ana yapay hinaspa kinwa purisqawan tapay.'},
      {es: 'Por último, coloca una capa de queso para gratinar en la parte superior.', en: 'Finally, place a layer of cheese for gratin on top.', pt: 'Por último, coloque uma camada de queijo para gratinar na parte superior.', qu: 'Tukuypi, hawanpi qisu capa gratinanpaq churay.'},
      {es: 'Precalienta el horno a 180 grados centígrados y hornea durante 40 minutos o hasta que el queso esté dorado y burbujeante.', en: 'Preheat the oven to 180 degrees Celsius and bake for 40 minutes or until the cheese is golden and bubbly.', pt: 'Pré-aqueça o forno a 180 graus Celsius e asse por 40 minutos ou até que o queijo esteja dourado e borbulhante.', qu: 'Horno 180 grado centígrado kama q\'uñichiy hinaspa tawa chunka minuto yanuy utaq qisu q\'ello burbuja kananpaq.'},
      {es: 'Deja reposar el pastel durante 30 minutos antes de cortarlo en porciones. Esto permitirá que el pastel se asiente y adquiera una textura más firme.', en: 'Let the casserole rest for 30 minutes before cutting into portions. This will allow the casserole to set and acquire a firmer texture.', pt: 'Deixe a torta descansar por 30 minutos antes de cortar em porções. Isso permitirá que a torta assente e adquira uma textura mais firme.', qu: 'Pastel kimsa chunka minuto samarichiy porción kuchuymanta ñawpaq. Kayqa pastel takyakuq hinaspa aswan sinchi textura tarinanpaq yanapanqa.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=-Rnt2aTikOE&t=73s',
    videoCredit: 'Sabores y Pasiones con Mery',
    department: 'potosi'
  },
  {
    id: 'phisara-quinua-potosina',
    name: {
      es: 'Phisara de Quinua',
      en: 'Quinoa Phisara',
      pt: 'Phisara de Quinoa',
      qu: 'Kinwa Phisara'
    },
    description: {
      es: 'Plato tradicional potosino con quinua tostada y limpiada con técnica ancestral de batán, servida graneada con charque frito, quesillo fresco, papas y cebollas verdes',
      en: 'Traditional Potosi dish with quinoa toasted and cleaned with ancestral mortar technique, served graned with fried charque, fresh cheese, potatoes and green onions',
      pt: 'Prato tradicional de Potosí com quinoa torrada e limpa com técnica ancestral de pilão, servida granulada com charque frito, queijo fresco, batatas e cebolas verdes',
      qu: 'Potosí tradicion mikuy kinwa kantusqa hinaspa batán ñawpa técnica kaqwan ch\'uyachisqa, ch\'arki frito, musuq qisu, papa, verde cebolla kaqwan graneado sirvisqa'
    },
    categoryId: 'Segundos',
    defaultPortions: 6,
    image: '/images/Phisara de Quinua.png',
    ingredients: [
      { name: {es: 'Quinua (lavar en varias aguas)', en: 'Quinoa (wash in several waters)', pt: 'Quinoa (lavar em várias águas)', qu: 'Kinwa (askha yaku ukhupi mayllana)'}, amount: 2, unit: 'tazas' },
      { name: {es: 'Caldo de res o agua limpia', en: 'Beef broth or clean water', pt: 'Caldo de boi ou água limpa', qu: 'Vaca caldo utaq ch\'uya yaku'}, amount: 3, unit: 'tazas' },
      { name: {es: 'Aceite al gusto', en: 'Oil to taste', pt: 'Óleo a gosto', qu: 'Aceite munaypi'}, amount: 3, unit: 'cucharadas' },
      { name: {es: 'Papas blancas partidas por la mitad', en: 'White potatoes halved', pt: 'Batatas brancas cortadas pela metade', qu: 'Yuraq papa chawpi t\'aqasqa'}, amount: 6, unit: 'unidades' },
      { name: {es: 'Cebollas verdes', en: 'Green onions', pt: 'Cebolas verdes', qu: 'Verde cebolla'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Quesillo fresco cortado en rodajas', en: 'Fresh cheese cut in slices', pt: 'Queijo fresco cortado em fatias', qu: 'Musuq qisu rodaja kuchusqa'}, amount: 0.5, unit: 'kg' },
      { name: {es: 'Charque frito', en: 'Fried charque', pt: 'Charque frito', qu: 'Ch\'arki frito'}, amount: 0.5, unit: 'kg' }
    ],
    steps: [
      {es: 'En una sartén sin aceite poner la quinua y llevar al fuego suave, tostar la quinua hasta que esté dorada.', en: 'In a pan without oil put the quinoa and bring to gentle heat, toast the quinoa until golden.', pt: 'Em uma frigideira sem óleo coloque a quinoa e leve ao fogo brando, toste a quinoa até ficar dourada.', qu: 'Sartén mana aceite kaqwan kinwa churay hinaspa llamp\'u ninapi q\'ello kama kantuy.'},
      {es: 'Poner la quinua tostada en el batán y pasar la piedra de encima, de modo que solo resbale ligeramente no moler, necesitamos retirar la cascara, repetir este procedimiento hasta que se aflojen las cascaras de la quinua.', en: 'Put the toasted quinoa in the mortar and pass the stone on top, so that it only slides slightly not grind, we need to remove the shell, repeat this procedure until the quinoa shells loosen.', pt: 'Coloque a quinoa torrada no pilão e passe a pedra por cima, de modo que apenas deslize levemente sem moer, precisamos retirar a casca, repita este procedimento até que as cascas da quinoa se soltem.', qu: 'Kinwa kantusqa batán ukhupi churay hinaspa rumi hawanmanta pasay, pisi lluchkanalla mana kutuna, qarapi hurquna, kinwa qarakuna kacharikunankama kay ruwayta yapay.'},
      {es: 'Poner en una fuente con agua la quinua y lavar frotando con las manos para ayudar a retirar las cascaras e impurezas, luego para echar el agua inclinar la fuente un poco, mover el agua, esperar un rato para que las piedrecillas se acumulen en la superficie, echar todo el agua con cuidado y sin mover sacar la quinua a otra fuente de poco en poco para evitar impurezas, repetir este procedimiento 2 ó 3 veces más, hasta que la quinua esté limpia.', en: 'Put the quinoa in a bowl with water and wash rubbing with hands to help remove shells and impurities, then to pour the water tilt the bowl a little, move the water, wait a while for the pebbles to accumulate on the surface, pour all the water carefully and without moving take out the quinoa to another bowl little by little to avoid impurities, repeat this procedure 2 or 3 more times, until the quinoa is clean.', pt: 'Coloque a quinoa em uma bacia com água e lave esfregando com as mãos para ajudar a retirar as cascas e impurezas, depois para despejar a água incline a bacia um pouco, mexa a água, espere um tempo para que as pedrinhas se acumulem na superfície, despeje toda a água com cuidado e sem mexer tire a quinoa para outra bacia pouco a pouco para evitar impurezas, repita este procedimento 2 ou 3 vezes mais, até que a quinoa esteja limpa.', qu: 'Kinwa yaku kaqwan fuente ukhupi churay hinaspa makiwan churuskispa maylliy qarakuna mana allin kaqkunata hurqunapaq, chaymanta yaku hich\'anapaq fuente pisi k\'umurichiy, yaku kuyuchiy, ratolla suyay rumichakuna hawanpi huñunanpaq, llapan yaku cuidadowan mana kuyuchispa kinwa huk fuente ukhupi pisi pisimanta hurquy mana allin kaqkuna karananpaq, kay ruwayta iskay kinsa kutita yapay, kinwa ch\'uya kananpaq.'},
      {es: 'Poner una olla al juego con el agua, la quinua, cuando esté terminando la cocción, poner sal, y el aceite a gusto, dejar que termine de cocer a fuego lento con la olla tapada, tipo graneado.', en: 'Put a pot on the stove with water, quinoa, when finishing cooking, add salt, and oil to taste, let it finish cooking on low heat with the pot covered, grain type.', pt: 'Coloque uma panela no fogo com água, quinoa, quando estiver terminando o cozimento, coloque sal e óleo a gosto, deixe terminar de cozinhar em fogo baixo com a panela tampada, tipo granulado.', qu: 'Mankapi yaku, kinwa churay ninapi, yanuy tukuchkaqtin kachi, aceite munaypi churay, pisi ninapi manka tapasqa kaqwan yanuy tukuchiy, graneado hina.'},
      {es: 'Servir en plato plano phisara papas encima decorar, con cebollas, el charque y el quesillo.', en: 'Serve on flat plate phisara potatoes on top decorate, with onions, charque and cheese.', pt: 'Sirva em prato raso phisara batatas por cima decore, com cebolas, charque e queijo.', qu: 'Plato plano ukhupi phisara papa hawanpi sumachay, cebolla, ch\'arki, qisu kaqwan.'},
      {es: 'La phisara también se lo puede acompañar con chicharrón de llama o pollo frito o al horno es muy delicioso, y no te olvides de colocar su llajhua.', en: 'Phisara can also be accompanied with llama chicharrón or fried or baked chicken, it is very delicious, and don\'t forget to add llajhua.', pt: 'A phisara também pode ser acompanhada com torresmo de lhama ou frango frito ou assado, é muito deliciosa, e não se esqueça de colocar llajhua.', qu: 'Phisara llama chicharrón utaq wallpa frito utaq horno kaqwan ima acompañayta atikunman, ancha sumaq, hinaspa llajua churay mana qunqaychu.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=jQYiKQ_aJJY',
    videoCredit: 'Julia Kani',
    department: 'potosi'
  },
  {
    id: 'chajchu-potosino',
    name: {
      es: 'Chajchu Potosino',
      en: 'Potosi Chajchu',
      pt: 'Chajchu de Potosí',
      qu: 'Potosí Chajchu'
    },
    description: {
      es: 'Plato tradicional potosino con carne de cerdo desmenuzada, chuño, papas y salsa de ají colorado preparada con técnica ancestral de tostado en brasas y molido en batán',
      en: 'Traditional Potosi dish with shredded pork, chuño, potatoes and red chili sauce prepared with ancestral technique of ember roasting and mortar grinding',
      pt: 'Prato tradicional de Potosí com carne de porco desfiada, chuño, batatas e molho de pimenta vermelha preparado com técnica ancestral de tostado em brasas e moído no pilão',
      qu: 'Potosí tradicion mikuy kuchi aycha t\'aqasqa, chuño, papa, puka uchu salsa brasapi kantusqa batán ukhupi kutusqa ñawpa técnica kaqwan wakichisqa'
    },
    categoryId: 'Segundos',
    defaultPortions: 4,
    image: '/images/Chajchu Potosino.png',
    ingredients: [
      { name: {es: 'Carne de cerdo', en: 'Pork meat', pt: 'Carne de porco', qu: 'Kuchi aycha'}, amount: 1.5, unit: 'kg' },
      { name: {es: 'Chuño', en: 'Chuño', pt: 'Chuño', qu: 'Chuño'}, amount: 1.5, unit: 'lb' },
      { name: {es: 'Papas grandes', en: 'Large potatoes', pt: 'Batatas grandes', qu: 'Hatun papa'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Cebollas', en: 'Onions', pt: 'Cebolas', qu: 'Cebolla'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Vainas de ají colorado', en: 'Red chili pods', pt: 'Vagens de pimenta vermelha', qu: 'Puka uchu silka'}, amount: 6, unit: 'vainas' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Queso rallado', en: 'Grated cheese', pt: 'Queijo ralado', qu: 'Qisu rallado'}, amount: 200, unit: 'g' },
      { name: {es: 'Aceite cantidad necesaria', en: 'Oil as needed', pt: 'Óleo quantidade necessária', qu: 'Aceite necesario kaqlla'}, amount: 1, unit: 'cantidad necesaria' }
    ],
    steps: [
      {es: 'Una vez ya el chuño se ha remojado y pelado, lo cocemos en agua fría o tibia con colas de cebolla y sal.', en: 'Once the chuño has been soaked and peeled, cook it in cold or warm water with onion tails and salt.', pt: 'Uma vez que o chuño foi deixado de molho e descascado, cozinhe-o em água fria ou morna com rabos de cebola e sal.', qu: 'Chuño ch\'uyanchisqa hinaspa qaraqan hurqusqa kaqtin, chiri utaq q\'uñi yaku ukhupi cebolla chupa kachi kaqwan yanuy.'},
      {es: 'Cortar el cerdo en cuadrados y una vez cocido desmenuzar.', en: 'Cut the pork into squares and once cooked shred it.', pt: 'Corte o porco em quadrados e uma vez cozido desfie.', qu: 'Kuchi aycha cuadrado kuchuy hinaspa yanusqa kaqtin t\'aqay.'},
      {es: 'Con los condimentos a mano que queramos utilizar (ya sea el ají colorado molido que sugerimos), adobar la carne y sazonar para dejar reposar durante unos 15 minutos. Luego, pasado el tiempo, en una olla a presión con agua hirviendo hacer cocer hasta que el cuero se encuentre suave.', en: 'With the seasonings at hand that we want to use (whether it be the ground red chili we suggest), marinate the meat and season to let rest for about 15 minutes. Then, after time has passed, in a pressure cooker with boiling water cook until the skin is soft.', pt: 'Com os temperos à mão que queremos usar (seja a pimenta vermelha moída que sugerimos), marine a carne e tempere para deixar descansar por cerca de 15 minutos. Depois, passado o tempo, em uma panela de pressão com água fervente cozinhe até que a pele fique macia.', qu: 'Condimento makipi kaqwan (puka uchu kutusqa kaqwan ima) aycha adobay hinaspa condimentay chunka pichqa minuto samarichiy. Chaymanta, tiempo pasasqa kaqtin, presión mankapi t\'impuq yaku kaqwan qara llamp\'u kananpaq yanuy.'},
      {es: 'El turno del toque característico de este plato: la salsa. Lavar las vainas y despepitar y solo 3 de las 6 unidades pasar por brasa. Luego moler la misma en un batán con las vainas restantes, mezclar con el resto del condimento molido hasta obtener una salsa.', en: 'The turn of the characteristic touch of this dish: the sauce. Wash the pods and remove seeds and only 3 of the 6 units pass through embers. Then grind the same in a mortar with the remaining pods, mix with the rest of the ground seasoning until obtaining a sauce.', pt: 'A vez do toque característico deste prato: o molho. Lave as vagens e retire as sementes e apenas 3 das 6 unidades passem pelas brasas. Depois moa as mesmas em um pilão com as vagens restantes, misture com o resto do tempero moído até obter um molho.', qu: 'Kay mikuy sapaq toque kaqpaq: salsa. Silka maylliy hinaspa muju hurquy, suqtamanta kimsa brasapi pasay. Chaymanta batán ukhupi silka purisqa kaqwan kutuy, condimento kutusqa purisqa kaqwan chaqruy salsa tariykama.'},
      {es: 'Una vez obtenida la salsa de ají colorado, sofreír en una olla con aceite tibio. Agregar así mismo 2 cucharones de caldo de cerdo para obtener una salsa espesa.', en: 'Once the red chili sauce is obtained, sauté in a pot with warm oil. Also add 2 ladles of pork broth to obtain a thick sauce.', pt: 'Uma vez obtido o molho de pimenta vermelha, refogue em uma panela com óleo morno. Adicione também 2 conchas de caldo de porco para obter um molho espesso.', qu: 'Puka uchu salsa tarisqa kaqtin, mankapi q\'uñi aceite kaqwan saltear. Iskay cuchara kuchi caldo yapay raku salsa tarinanpaq.'},
      {es: 'Cocer las papas enteras peladas en agua hirviendo y sal.', en: 'Cook the whole peeled potatoes in boiling water and salt.', pt: 'Cozinhe as batatas inteiras descascadas em água fervente e sal.', qu: 'Papa hunt\'a qaraqan hurqusqa t\'impuq yaku kachi kaqwan yanuy.'},
      {es: 'Es hora de ya servir la carne, acompañar con el chuño y la papa. Rociar con el ají colorado por encima.', en: 'It\'s time to serve the meat, accompany with chuño and potato. Sprinkle with red chili on top.', pt: 'É hora de servir a carne, acompanhe com chuño e batata. Polvilhe com pimenta vermelha por cima.', qu: 'Aycha puchkana pachañam, chuño papa kaqwan acompañay. Puka uchu hawanpi ch\'uy.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=TMB7Qzs1Y3k',
    videoCredit: 'Julia Kani',
    department: 'potosi'
  },
  {
    id: 'chambergos-potosinos',
    name: {
      es: 'Chambergos Potosinos',
      en: 'Potosi Chambergos',
      pt: 'Chambergos de Potosí',
      qu: 'Potosí Chambergos'
    },
    description: {
      es: 'Dulce tradicional potosino con rosquetes horneados bañados en miel de caña, preparados con técnica ancestral de hervido previo, secado al sol y enmielado en punto de caramelo',
      en: 'Traditional Potosi sweet with baked donuts bathed in cane honey, prepared with ancestral technique of prior boiling, sun drying and honey coating at caramel point',
      pt: 'Doce tradicional de Potosí com rosquinhas assadas banhadas em mel de cana, preparadas com técnica ancestral de fervura prévia, secagem ao sol e banho de mel em ponto de caramelo',
      qu: 'Potosí tradicion misk\'i horneado rosquete caña miel armaywan, ñawpaq t\'impuy, inti ch\'akichiy, caramelo punto miel armay ñawpa técnica kaqwan wakichisqa'
    },
    categoryId: 'Reposteria',
    defaultPortions: 25,
    image: '/images/Chambergos Potosinos.jpg',
    ingredients: [
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 25, unit: 'unidades' },
      { name: {es: 'Manteca', en: 'Lard', pt: 'Banha', qu: 'Manteca'}, amount: 50, unit: 'g' },
      { name: {es: 'Harina', en: 'Flour', pt: 'Farinha', qu: 'Harina'}, amount: 900, unit: 'g' },
      { name: {es: 'Alcohol, singani o aguardiente', en: 'Alcohol, singani or brandy', pt: 'Álcool, singani ou aguardente', qu: 'Alcohol, singani utaq aguardiente'}, amount: 5, unit: 'ml' },
      { name: {es: 'Sal', en: 'Salt', pt: 'Sal', qu: 'Kachi'}, amount: 0.5, unit: 'g' },
      { name: {es: 'Miel de caña', en: 'Cane honey', pt: 'Mel de cana', qu: 'Caña miel'}, amount: 0.5, unit: 'taza' }
    ],
    steps: [
      {es: 'Primera parte - Preparación de la masa: Romper los 25 huevos en una artesa y luego agregarle la harina, poco a poco, hasta formar una masa regular, ni muy gruesa, ni muy licuada.', en: 'First part - Dough preparation: Break the 25 eggs in a trough and then add the flour, little by little, until forming a regular dough, neither too thick nor too liquid.', pt: 'Primeira parte - Preparação da massa: Quebre os 25 ovos em uma gamela e depois adicione a farinha, pouco a pouco, até formar uma massa regular, nem muito grossa nem muito líquida.', qu: 'Ñawpaq kaq - Masa wakichiy: Pichqa chunka pichqayuq runtu artesa ukhupi p\'akiy hinaspa harina pisi pisimanta yapay, mana raku mana yakusapa masa ruwaykama.'},
      {es: 'Trasladar la masa a la mesa para sobarla, untándose las manos con un poquito de manteca. Luego formar las roscas de un mismo grosor y tamaño, colocándolos sobre un mantel blanco para que no se peguen.', en: 'Transfer the dough to the table to knead it, greasing hands with a little lard. Then form the donuts of the same thickness and size, placing them on a white tablecloth so they don\'t stick.', pt: 'Transfira a massa para a mesa para sová-la, untando as mãos com um pouco de banha. Depois forme as rosquinhas da mesma espessura e tamanho, colocando-as sobre uma toalha branca para que não grudem.', qu: 'Masa mesapi apay sobanapaq, makikuna pisi manteca kaqwan ch\'uyachispa. Chaymanta kikin raku hinaspa sayayniyuq rosca ruway, yuraq mantel patapi churay mana k\'askananpaq.'},
      {es: 'Segunda parte - El hervido: Verter agua en una olla casi llenando el recipiente, colocar encima paja suave y extendida.', en: 'Second part - The boiling: Pour water into a pot almost filling the container, place soft and spread straw on top.', pt: 'Segunda parte - A fervura: Despeje água em uma panela quase enchendo o recipiente, coloque palha macia e estendida por cima.', qu: 'Iskay kaq - T\'impuy: Mankapi yaku hunt\'achiykama hich\'ay, hawanpi llamp\'u mast\'asqa ichu churay.'},
      {es: 'Hacer hervir el agua de la olla sobre una hornalla a fuego vivo. Cuando está hirviendo el agua colocar la cantidad de roscas que puedan caber sobre la superficie, cuidando que se cuezan sin pegarse unos con otros.', en: 'Boil the water in the pot on a stove over high heat. When the water is boiling place the amount of donuts that can fit on the surface, taking care that they cook without sticking to each other.', pt: 'Ferva a água na panela sobre um fogão em fogo alto. Quando a água estiver fervendo coloque a quantidade de rosquinhas que couber na superfície, cuidando para que cozinhem sem grudar umas nas outras.', qu: 'Mankapi yaku hatun ninapi t\'impuchiy. Yaku t\'impuqtin hawanpi haykaqlla rosca churay, mana hukwan k\'askanankupaq cuiday yanuchkaqtin.'},
      {es: 'Disminuir la calda, y en cuanto se han suspendido las roscas a la superficie del agua, batirlas con un palito curvado para que el cocimiento sea parejo.', en: 'Reduce the heat, and as soon as the donuts have risen to the water surface, beat them with a curved stick so that the cooking is even.', pt: 'Diminua o fogo, e assim que as rosquinhas tiverem subido à superfície da água, bata-as com um palito curvado para que o cozimento seja uniforme.', qu: 'Nina pisiyachiy, hinaspa rosca yaku hawanman hurqamushaqtin k\'uyusqa palo kaqwan takay kaqlla yanuy kananpaq.'},
      {es: 'Para calcular el término del cocido sacar de la olla uno o dos roscas y suavemente ajustarlas con los dedos. Su consistencia debe tener un término medio, ni muy duros ni muy blandos.', en: 'To calculate the end of cooking, take one or two donuts from the pot and gently adjust them with fingers. Their consistency should be medium, neither too hard nor too soft.', pt: 'Para calcular o fim do cozimento tire uma ou duas rosquinhas da panela e ajuste-as suavemente com os dedos. Sua consistência deve ser média, nem muito dura nem muito mole.', qu: 'Yanuy tukukuyninta yachanapaq huk iskay rosca mankamanta hurquy hinaspa llamp\'uta rikurpaq kaqwan ajustay. Chawpi consistencia kanan, mana sinchi mana llamp\'u.'},
      {es: 'Sacar las roscas para hacerlas secar al sol, hasta un estado que puedan resquebrajarse a una ligera presión con el índice y el pulgar.', en: 'Remove the donuts to dry them in the sun, until a state where they can crack with light pressure from the index finger and thumb.', pt: 'Retire as rosquinhas para secá-las ao sol, até um estado em que possam rachar com uma leve pressão do indicador e polegar.', qu: 'Rosca hurquy inti ukhupi ch\'akichinapaq, rikurpaq hinaspa jatun rikurpaq kaqwan pisi ñit\'ispa p\'akikuq kananpaq.'},
      {es: 'Las roscas están listas para hornearlas a temperatura regular. Previamente hacer un corte horizontal a cada rosca para que se pueda abrir al ser horneadas.', en: 'The donuts are ready to bake at regular temperature. Previously make a horizontal cut to each donut so it can open when baked.', pt: 'As rosquinhas estão prontas para assar em temperatura regular. Previamente faça um corte horizontal em cada rosquinha para que possa abrir quando assada.', qu: 'Rosca horno ukhupi churanaña wakichisqa temperatura regular kaqpi. Ñawpaqmanta sapa rosca kuchuy horizontal sapa huk horno ukhupi kichakuq kananpaq.'},
      {es: 'Sacarlas del horno cuando las roscas por medio de cocimiento han obtenido el color amarillento por dentro y ligeramente tostado por fuera.', en: 'Remove them from the oven when the donuts through cooking have obtained a yellowish color inside and lightly toasted outside.', pt: 'Retire-as do forno quando as rosquinhas através do cozimento obtiveram cor amarelada por dentro e levemente tostada por fora.', qu: 'Horno ukhupi hurquy rosca yanusqa kaqtin ukhupi q\'illu hawanpi pisi kantusqa color tarispa.'},
      {es: 'Tercera parte - El enmielado: Hacer hervir la miel al punto de caramelo, cuidando que no se azucare. Con esta miel bañar los rosquetes y dejar chorrear el excedente colgando de palitos.', en: 'Third part - The honey coating: Boil the honey to caramel point, taking care not to crystallize. With this honey bathe the donuts and let the excess drip hanging from sticks.', pt: 'Terceira parte - O banho de mel: Ferva o mel até o ponto de caramelo, cuidando para não açucarar. Com este mel banhe as rosquinhas e deixe o excesso escorrer pendurando em palitos.', qu: 'Kimsa kaq - Miel armay: Miel caramelo kama t\'impuchiy, mana azúcar tukunanpaq cuiday. Kay miel kaqwan rosquete armay hinaspa sobrasqa palo warkusqa ch\'ulluchiy.'}
    ],
    videoUrl: '',
    videoCredit: '',
    department: 'potosi'
  },
  {
    id: 'sopaipillas-potosinas',
    name: {
      es: 'Sopaipillas Potosinas',
      en: 'Potosi Sopaipillas',
      pt: 'Sopaipillas de Potosí',
      qu: 'Potosí Sopaipillas'
    },
    description: {
      es: 'Dulce tradicional potosino horneado con masa de levadura, bañado en miel de caña y espolvoreado con azúcar glas, preparado con técnica de unión de tapas enmieladas',
      en: 'Traditional baked Potosi sweet with yeast dough, bathed in cane honey and dusted with powdered sugar, prepared with honey-glazed lid joining technique',
      pt: 'Doce tradicional assado de Potosí com massa de fermento, banhado em mel de cana e polvilhado com açúcar de confeiteiro, preparado com técnica de união de tampas meladas',
      qu: 'Potosí tradicion misk\'i horneado levadura masa kaqwan, caña miel armaywan hinaspa azúcar glas ch\'uyawan, miel tapakuna huñuy técnica kaqwan wakichisqa'
    },
    categoryId: 'Reposteria',
    defaultPortions: 30,
    image: '/images/Sopaipillas Potosinas.jpg',
    ingredients: [
      { name: {es: 'Margarina o mantequilla', en: 'Margarine or butter', pt: 'Margarina ou manteiga', qu: 'Margarina utaq mantequilla'}, amount: 200, unit: 'g' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Azúcar'}, amount: 230, unit: 'g' },
      { name: {es: 'Huevos', en: 'Eggs', pt: 'Ovos', qu: 'Runtu'}, amount: 4, unit: 'unidades' },
      { name: {es: 'Harina', en: 'Flour', pt: 'Farinha', qu: 'Harina'}, amount: 800, unit: 'g' },
      { name: {es: 'Levadura', en: 'Yeast', pt: 'Fermento', qu: 'Levadura'}, amount: 1, unit: 'paquete' },
      { name: {es: 'Esencia de vainilla', en: 'Vanilla essence', pt: 'Essência de baunilha', qu: 'Vainilla esencia'}, amount: 1, unit: 'cucharadita' },
      { name: {es: 'Miel de caña', en: 'Cane honey', pt: 'Mel de cana', qu: 'Caña miel'}, amount: 250, unit: 'ml' },
      { name: {es: 'Azúcar glas para adornar', en: 'Powdered sugar for decoration', pt: 'Açúcar de confeiteiro para decorar', qu: 'Azúcar glas sumachananpaq'}, amount: 50, unit: 'g' }
    ],
    steps: [
      {es: 'Poner en un bol la margarina a temperatura ambiente junto con la azúcar y batir con ayuda de una batidora.', en: 'Put the margarine at room temperature in a bowl with the sugar and beat with the help of a mixer.', pt: 'Coloque a margarina em temperatura ambiente em uma tigela com o açúcar e bata com a ajuda de uma batedeira.', qu: 'Bol ukhupi margarina ambiente temperatura kaqpi azúcar kaqwan churay hinaspa batidora kaqwan batiy.'},
      {es: 'Agregar los huevos y seguir batiendo. Añadir la esencia de vainilla y la harina, mezclar los ingredientes con una espátula de forma envolvente.', en: 'Add the eggs and continue beating. Add the vanilla essence and flour, mix the ingredients with a spatula in an enveloping way.', pt: 'Adicione os ovos e continue batendo. Adicione a essência de baunilha e a farinha, misture os ingredientes com uma espátula de forma envolvente.', qu: 'Runtu yapay hinaspa batiy wiñay. Vainilla esencia harina yapay, ingrediente espátula kaqwan envolvente hina chaqruy.'},
      {es: 'Añadir la levadura y seguir mezclando. Amasar hasta obtener una masa compacta y homogénea. Dejar reposar la masa media hora.', en: 'Add the yeast and continue mixing. Knead until obtaining a compact and homogeneous dough. Let the dough rest for half an hour.', pt: 'Adicione o fermento e continue misturando. Amassar até obter uma massa compacta e homogênea. Deixe a massa descansar por meia hora.', qu: 'Levadura yapay hinaspa chaqruy wiñay. Compacto hinaspa homogéneo masa tariykama amasay. Masa chawpi hora samarichiy.'},
      {es: 'Echar un poco de harina sobre una superficie y aplanar la masa en esta superficie con ayuda de un rodillo, dejar la masa con un grosor más o menos de 1 cm.', en: 'Put a little flour on a surface and flatten the dough on this surface with the help of a rolling pin, leave the dough with a thickness of about 1 cm.', pt: 'Coloque um pouco de farinha sobre uma superfície e achate a massa nesta superfície com a ajuda de um rolo, deixe a massa com uma espessura de mais ou menos 1 cm.', qu: 'Pisi harina superficie patapi churay hinaspa masa kay superficie ukhupi rodillo yanapaywan llaña ruway, masa huk cm rakuyuq saqiy.'},
      {es: 'Con un molde redondo de unos 6 cm de diámetro ir cortando la masa.', en: 'With a round mold of about 6 cm in diameter, cut the dough.', pt: 'Com uma forma redonda de cerca de 6 cm de diâmetro, vá cortando a massa.', qu: 'Suqta cm diámetro muyuriq molde kaqwan masa kuchuy.'},
      {es: 'Poner papel de horno sobre la bandeja para el horno y colocar las sopaipillas para hornear. Precalentar a 170ºC y luego, a la misma temperatura con calor arriba y abajo hornear las sopaipillas durante 10 minutos.', en: 'Put baking paper on the baking tray and place the sopaipillas to bake. Preheat to 170ºC and then, at the same temperature with heat above and below, bake the sopaipillas for 10 minutes.', pt: 'Coloque papel de forno sobre a assadeira e coloque as sopaipillas para assar. Pré-aqueça a 170ºC e depois, na mesma temperatura com calor acima e abaixo, asse as sopaipillas por 10 minutos.', qu: 'Horno papel bandeja patapi churay hinaspa sopaipillas hornear churay. 170ºC kama q\'uñichiy hinaspa chaymanta, kikin temperatura hawapi uraypi ruphaywan sopaipillas chunka minuto horneay.'},
      {es: 'Una vez hayan enfriado las sopaipillas ir a bañarlas con la miel de caña. Con ayuda de un pincel mojar la mitad de dos tapas con la miel, juntarlas, la unión entre las dos tapas es donde se ha colocado la miel.', en: 'Once the sopaipillas have cooled, bathe them with cane honey. With the help of a brush, wet half of two lids with honey, join them, the union between the two lids is where the honey has been placed.', pt: 'Uma vez que as sopaipillas tenham esfriado, banhe-as com mel de cana. Com a ajuda de um pincel, molhe metade de duas tampas com mel, junte-as, a união entre as duas tampas é onde o mel foi colocado.', qu: 'Sopaipillas chiriyasqa kaqtin caña miel kaqwan armay. Pincel yanapaywan iskay tapa chawpi miel kaqwan suq\'uy, huñuy, iskay tapa huñusqa chaypi miel churasqa.'},
      {es: 'Luego pintar con miel también la cara de la tapa superior, así como los bordes. La sopaipilla puede ser simple, de una sola tapa, entonces bañar una cara y los bordes de la sopaipilla, dejando la parte inferior sin miel para poder agarrarla.', en: 'Then also paint the face of the upper lid with honey, as well as the edges. The sopaipilla can be simple, with a single lid, then bathe one face and the edges of the sopaipilla, leaving the lower part without honey to be able to grab it.', pt: 'Depois pinte também a face da tampa superior com mel, bem como as bordas. A sopaipilla pode ser simples, de uma única tampa, então banhe uma face e as bordas da sopaipilla, deixando a parte inferior sem mel para poder agarrá-la.', qu: 'Chaymanta hawanpi tapa uya miel kaqwan pintay, kintu ima. Sopaipilla sencillo kanman, huk tapa, chaymanta huk uya hinaspa sopaipilla kintu armay, uray kaq mana miel saqispa hap\'inapaq.'},
      {es: 'Ahora espolvorear azúcar glas o coco rallado por encima y los costados de la sopaipilla. ¡Y ya las tenemos!', en: 'Now sprinkle powdered sugar or grated coconut on top and sides of the sopaipilla. And we have them!', pt: 'Agora polvilhe açúcar de confeiteiro ou coco ralado por cima e nas laterais da sopaipilla. E já as temos!', qu: 'Kunan azúcar glas utaq coco rallado sopaipilla hawanpi hinaspa ladokunamanpi ch\'uy. Hinaspa ñaña tariykutaq!'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=T7ELg_supMM',
    videoCredit: 'Cocinandotelo',
    department: 'potosi'
  },
  {
    id: 'quinua-manzana-potosina',
    name: {
      es: 'Quinua con Manzana',
      en: 'Quinoa with Apple',
      pt: 'Quinoa com Maçã',
      qu: 'Kinwa Manzana kaqwan'
    },
    description: {
      es: 'Deliciosa bebida nutritiva potosina de quinua cocida con manzana, canela y clavo de olor, espesada con fécula de maíz y endulzada naturalmente',
      en: 'Delicious nutritious Potosi drink of cooked quinoa with apple, cinnamon and cloves, thickened with corn starch and naturally sweetened',
      pt: 'Deliciosa bebida nutritiva de Potosí de quinoa cozida com maçã, canela e cravo, espessada com fécula de milho e adoçada naturalmente',
      qu: 'Potosí sumaq nutritivo upyana kinwa yanusqa manzana, canela, clavo olor kaqwan, sara fécula rakuyachisqa, natural misk\'iyachisqa'
    },
    categoryId: 'Bebidas',
    defaultPortions: 6,
    image: '/images/Quinua con Manzana.png',
    ingredients: [
      { name: {es: 'Quinua lavada', en: 'Washed quinoa', pt: 'Quinoa lavada', qu: 'Kinwa maqchisqa'}, amount: 1, unit: 'taza' },
      { name: {es: 'Manzanas picadas o ralladas', en: 'Chopped or grated apples', pt: 'Maçãs picadas ou raladas', qu: 'Manzana kuchusqa utaq rallasqa'}, amount: 2, unit: 'unidades' },
      { name: {es: 'Ramita de canela', en: 'Cinnamon stick', pt: 'Pau de canela', qu: 'Canela k\'aspi'}, amount: 1, unit: 'ramita' },
      { name: {es: 'Clavos de olor', en: 'Cloves', pt: 'Cravos da índia', qu: 'Clavo olor'}, amount: 5, unit: 'unidades' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Azúcar'}, amount: 7, unit: 'cucharadas' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 6, unit: 'vasos' },
      { name: {es: 'Fécula de maíz para espesar', en: 'Corn starch to thicken', pt: 'Fécula de milho para engrossar', qu: 'Sara fécula rakuyachinapaq'}, amount: 4, unit: 'cucharadas' }
    ],
    steps: [
      {es: 'Colocar en una olla agua con canela para que vaya hirviendo, agregar el clavo de olor. Si la manzana es de granja o de casa colocar la cáscara para darle sabor, si es manzana de exportación no lo hacer porque no tiene sabor.', en: 'Place water with cinnamon in a pot to boil, add the cloves. If the apple is from a farm or homegrown, add the peel for flavor, if it is an export apple do not do it because it has no flavor.', pt: 'Coloque água com canela em uma panela para ferver, adicione os cravos. Se a maçã é de fazenda ou caseira, coloque a casca para dar sabor, se é maçã de exportação não faça isso porque não tem sabor.', qu: 'Mankapi yaku canela kaqwan t\'impuchinapaq churay, clavo olor yapay. Manzana chakra wasimasinmanta kanman qara sumaq asnayman churay, exportación manzana kanman ama ruraychu mana asnayninrayku.'},
      {es: 'Lavar tres veces mínimo en abundante agua la quinua, hasta que salga su picante. Dejar hervir por lo menos unos 20 minutos y retirar la cáscara de manzana.', en: 'Wash the quinoa at least three times in plenty of water, until its bitterness comes out. Let boil for at least 20 minutes and remove the apple peel.', pt: 'Lave a quinoa pelo menos três vezes em bastante água, até que saia seu amargor. Deixe ferver por pelo menos 20 minutos e retire a casca da maçã.', qu: 'Kinwa kimsa kuti pisipas achka yaku ukhupi maylliy, k\'iri lluqsiykama. Iskay chunka minuto pisipas t\'impuchiy hinaspa manzana qara hurquy.'},
      {es: 'Ahora agregar la quinua y dejar cocer hasta que reviente o florezca, ir removiendo que no se pegue al fondo de la olla.', en: 'Now add the quinoa and let cook until it bursts or blooms, stirring so it doesn\'t stick to the bottom of the pot.', pt: 'Agora adicione a quinoa e deixe cozinhar até que estoure ou floresça, mexendo para que não grude no fundo da panela.', qu: 'Kunan kinwa yapay hinaspa phawanankama utaq t\'ikarinankama yanuy, manka uraypi mana k\'askanampaq kuyuchiy.'},
      {es: 'Agregar la manzana picada.', en: 'Add the chopped apple.', pt: 'Adicione a maçã picada.', qu: 'Manzana kuchusqa yapay.'},
      {es: 'Si quiere un poco más espeso agregar la fécula de maíz una cucharada primeramente, dejar espesar.', en: 'If you want it a little thicker, add the corn starch one tablespoon first, let thicken.', pt: 'Se quiser um pouco mais grosso, adicione a fécula de milho uma colher primeiro, deixe engrossar.', qu: 'Aswan raku munaspayki sara fécula huk cuchara ñawpaqta yapay, rakuyachiy.'},
      {es: 'Agregar la azúcar al gusto y dejar hervir por unos 10 minutos y servirlo.', en: 'Add sugar to taste and let boil for about 10 minutes and serve.', pt: 'Adicione açúcar a gosto e deixe ferver por cerca de 10 minutos e sirva.', qu: 'Azúcar munasqayki hina yapay hinaspa chunka minuto t\'impuchiy chaymanta puchkay.'}
    ],
    videoUrl: 'https://www.youtube.com/watch?v=Es7Mccox434',
    videoCredit: 'Recetas de Melito',
    department: 'potosi'
  },
  {
    id: 'manjar-coco-potosino',
    name: {
      es: 'Manjar de Coco',
      en: 'Coconut Manjar',
      pt: 'Manjar de Coco',
      qu: 'Coco Manjar'
    },
    description: {
      es: 'Postre cremoso cruceño con leche, leche condensada y coco rallado, espesado con maicena y servido en vasitos individuales. Refrescante y suave al paladar.',
      en: 'Creamy Santa Cruz dessert with milk, condensed milk and grated coconut, thickened with cornstarch and served in individual cups. Refreshing and smooth to the palate.',
      pt: 'Sobremesa cremosa de Santa Cruz com leite, leite condensado e coco ralado, espessada com amido de milho e servida em copinhos individuais. Refrescante e suave ao paladar.',
      qu: 'Santa Cruz llamp\'u misk\'i leche, leche condensada, coco k\'utusqa kaqwan, maicena kaqwan rakuyachisqa, sapaq vasito ukhupi puchkasqa. Samay, llamp\'u asnayman.'
    },
    categoryId: 'Postres',
    defaultPortions: 6,
    image: '/images/Manjar de coco.png',
    ingredients: [
      { name: {es: 'Leche entera', en: 'Whole milk', pt: 'Leite integral', qu: 'Hunt\'a leche'}, amount: 1000, unit: 'ml' },
      { name: {es: 'Leche condensada (1 lata)', en: 'Condensed milk (1 can)', pt: 'Leite condensado (1 lata)', qu: 'Leche condensada (huk lata)'}, amount: 397, unit: 'g' },
      { name: {es: 'Coco rallado con su agua', en: 'Grated coconut with its water', pt: 'Coco ralado com sua água', qu: 'Coco k\'utusqa yakuwan'}, amount: 200, unit: 'g' },
      { name: {es: 'Maicena', en: 'Cornstarch', pt: 'Amido de milho', qu: 'Maicena'}, amount: 15, unit: 'g' },
      { name: {es: 'Agua fría para disolver maicena', en: 'Cold water to dissolve cornstarch', pt: 'Água fria para dissolver amido', qu: 'Chiri yaku maicena ch\'ullanaypaq'}, amount: 50, unit: 'ml' }
    ],
    steps: [
      {es: 'En una olla, mezcla 1 litro de leche, la lata de leche condensada y 200 g de coco rallado (incluye el agua del coco).', en: 'In a pot, mix 1 liter of milk, the can of condensed milk and 200 g of grated coconut (including the coconut water).', pt: 'Em uma panela, misture 1 litro de leite, a lata de leite condensado e 200 g de coco ralado (incluindo a água do coco).', qu: 'Mankapi huk litro leche, leche condensada lata, 200 g coco k\'utusqa (coco yaku ima) chaqruy.'},
      {es: 'Calienta a fuego medio, revolviendo frecuentemente para evitar que se pegue.', en: 'Heat over medium heat, stirring frequently to prevent sticking.', pt: 'Aqueça em fogo médio, mexendo frequentemente para evitar que grude.', qu: 'Chawpi ninapi q\'uñichiy, sapa kuti kuyuchispa mana k\'askanampaq.'},
      {es: 'Disuelve 15 g de maicena en 50 ml de agua fría y agrégala cuando la mezcla empiece a hervir.', en: 'Dissolve 15 g of cornstarch in 50 ml of cold water and add it when the mixture starts to boil.', pt: 'Dissolva 15 g de amido de milho em 50 ml de água fria e adicione quando a mistura começar a ferver.', qu: '15 g maicena 50 ml chiri yaku ukhupi ch\'ullachiy hinaspa chaqrusqa t\'impuy qallariqtin yapay.'},
      {es: 'Cocina unos minutos hasta espesar (la mezcla debe cubrir bien la cuchara).', en: 'Cook for a few minutes until thickened (the mixture should coat the spoon well).', pt: 'Cozinhe por alguns minutos até engrossar (a mistura deve cobrir bem a colher).', qu: 'Wakin minuto yanuy rakuyaq kama (chaqrusqa cuchara sumaqta qatarichun).'},
      {es: 'Retira del fuego y vierte en vasitos o copas individuales.', en: 'Remove from heat and pour into individual cups or glasses.', pt: 'Retire do fogo e despeje em copinhos ou taças individuais.', qu: 'Ninamanta hurquy hinaspa sapaq vasito utaq copa ukhupi hich\'ay.'},
      {es: 'Deja enfriar a temperatura ambiente y luego refrigera unos 30-60 minutos.', en: 'Let cool to room temperature and then refrigerate for 30-60 minutes.', pt: 'Deixe esfriar à temperatura ambiente e depois refrigere por 30-60 minutos.', qu: 'Wasi temperatura kama chiriyachiy hinaspa 30-60 minuto refrigerador ukhupi churay.'}
    ],
    videoUrl: 'https://youtu.be/1VidHUSLf08?si=73QnyGh-cHadTeqG',
    videoCredit: 'VICKY RECETA FACIL',
    department: 'santa_cruz'
  },
  {
    id: 'chicha-de-mani',
    name: {
      es: 'Chicha de Maní',
      en: 'Peanut Chicha',
      pt: 'Chicha de Amendoim',
      qu: 'Inchik Chicha'
    },
    description: {
      es: 'Bebida refrescante y energética tradicional de Santa Cruz, elaborada con maní tostado, arroz y azúcar. Ideal para acompañar comidas o disfrutar como merienda nutritiva.',
      en: 'Traditional refreshing and energetic drink from Santa Cruz, made with toasted peanuts, rice and sugar. Ideal to accompany meals or enjoy as a nutritious snack.',
      pt: 'Bebida refrescante e energética tradicional de Santa Cruz, feita com amendoim torrado, arroz e açúcar. Ideal para acompanhar refeições ou desfrutar como lanche nutritivo.',
      qu: 'Santa Cruz llaqtamanta chiri, kallpachaq upyana, inchik tustasqa, arroz, asukar kaqwan. Mikuykunawan apaykuy utaq nutritivo merienda hina upiykunapaq allin.'
    },
    categoryId: 'Bebidas',
    defaultPortions: 4,
    image: '/images/chic.jpeg',
    ingredients: [
      { name: {es: 'Arroz', en: 'Rice', pt: 'Arroz', qu: 'Arroz'}, amount: 1, unit: 'taza' },
      { name: {es: 'Maní tostado sin sal', en: 'Toasted unsalted peanuts', pt: 'Amendoim torrado sem sal', qu: 'Inchik tustasqa mana kachi'}, amount: 1, unit: 'taza' },
      { name: {es: 'Azúcar', en: 'Sugar', pt: 'Açúcar', qu: 'Asukar'}, amount: 1, unit: 'taza' },
      { name: {es: 'Agua', en: 'Water', pt: 'Água', qu: 'Yaku'}, amount: 1, unit: 'litro' },
      { name: {es: 'Hielo', en: 'Ice', pt: 'Gelo', qu: 'Chiri'}, amount: 1, unit: 'al gusto' }
    ],
    steps: [
      {
        es: 'Lavar el arroz con agua fría varias veces hasta que el agua salga clara. Escurrir bien.',
        en: 'Wash the rice with cold water several times until the water runs clear. Drain well.',
        pt: 'Lave o arroz com água fria várias vezes até que a água saia limpa. Escorra bem.',
        qu: 'Arroz chiri yakuwan askha kuti mayllay, yaku ch\'uya lloqsikama. Sumaq ch\'aquichiy.'
      },
      {
        es: 'En una olla mediana, cocinar el arroz en aproximadamente 2 tazas de agua (o la cantidad necesaria) a fuego medio hasta que esté completamente suave y bien cocido. Esto tomará unos 15-20 minutos.',
        en: 'In a medium pot, cook the rice in approximately 2 cups of water (or the necessary amount) over medium heat until completely soft and well cooked. This will take about 15-20 minutes.',
        pt: 'Em uma panela média, cozinhe o arroz em aproximadamente 2 xícaras de água (ou a quantidade necessária) em fogo médio até ficar completamente macio e bem cozido. Isso levará cerca de 15-20 minutos.',
        qu: 'Chawpi qiru ukhupi, arroz iskay taza yaku ukhupi (utaq necesario cantidad) chawpi ninapi wayk\'uy tukuy llamp\'u, sumaq wayk\'usqa kama. Kay 15-20 minuto hap\'inqa.'
      },
      {
        es: 'Mientras el arroz se cocina, moler o procesar el maní tostado en un procesador de alimentos o licuadora hasta obtener una pasta fina. Si está muy seco, puedes añadir 1-2 cucharadas de agua para facilitar el molido.',
        en: 'While the rice is cooking, grind or process the toasted peanuts in a food processor or blender until you get a fine paste. If too dry, you can add 1-2 tablespoons of water to facilitate grinding.',
        pt: 'Enquanto o arroz cozinha, moa ou processe o amendoim torrado em um processador de alimentos ou liquidificador até obter uma pasta fina. Se estiver muito seco, pode adicionar 1-2 colheres de água para facilitar a moagem.',
        qu: 'Arroz wayk\'uchkaspa, inchik tustasqa procesador utaq licuadora ukhupi muruy llañu pasta kama. Ancha ch\'aki kaptin, 1-2 cuchara yaku yapaykuy muruykunapaq yanapanapaq.'
      },
      {
        es: 'Una vez que el arroz esté cocido, dejarlo enfriar ligeramente. Luego, en una licuadora, colocar el arroz cocido, la pasta de maní, el azúcar y el litro de agua restante.',
        en: 'Once the rice is cooked, let it cool slightly. Then, in a blender, place the cooked rice, peanut paste, sugar and the remaining liter of water.',
        pt: 'Quando o arroz estiver cozido, deixe esfriar ligeiramente. Depois, em um liquidificador, coloque o arroz cozido, a pasta de amendoim, o açúcar e o litro de água restante.',
        qu: 'Arroz wayk\'usqa kaptin, pisi chiriyachiy. Chaymanta, licuadora ukhupi, arroz wayk\'usqa, inchik pasta, asukar, litru yaku qhipaq churay.'
      },
      {
        es: 'Licuar todo junto a velocidad alta durante 2-3 minutos hasta obtener una mezcla completamente homogénea, cremosa y suave. La bebida debe quedar con una consistencia similar a un batido espeso.',
        en: 'Blend everything together on high speed for 2-3 minutes until you get a completely homogeneous, creamy and smooth mixture. The drink should have a consistency similar to a thick shake.',
        pt: 'Bata tudo em velocidade alta por 2-3 minutos até obter uma mistura completamente homogênea, cremosa e suave. A bebida deve ter uma consistência semelhante a um shake espesso.',
        qu: 'Tukuy hatun velocidad kaqwan 2-3 minuto licuay, tukuy homogéneo, llamp\'u, cremoso mezcla kama. Upyana hatun shake hina kanan tiyan.'
      },
      {
        es: 'Probar la chicha y ajustar el dulzor si es necesario, añadiendo más azúcar al gusto. Si la consistencia está muy espesa, puedes agregar un poco más de agua y licuar nuevamente.',
        en: 'Taste the chicha and adjust sweetness if necessary, adding more sugar to taste. If the consistency is too thick, you can add a little more water and blend again.',
        pt: 'Prove a chicha e ajuste o doce se necessário, adicionando mais açúcar a gosto. Se a consistência estiver muito grossa, pode adicionar um pouco mais de água e bater novamente.',
        qu: 'Chicha pruebay, misk\'ita allichay necesitaspa, asirka yapaykuy munasqaykimanhina. Ancha llump\'u kaptin, pisi yaku yapaykuy, musuqmanta licuay.'
      },
      {
        es: 'Refrigerar la chicha de maní por al menos 1-2 horas antes de servir. Servir bien fría en vasos altos, agregando hielo al gusto. Opcionalmente, puedes decorar con un poco de canela molida espolvoreada encima.',
        en: 'Refrigerate the peanut chicha for at least 1-2 hours before serving. Serve very cold in tall glasses, adding ice to taste. Optionally, you can decorate with a little ground cinnamon sprinkled on top.',
        pt: 'Refrigere a chicha de amendoim por pelo menos 1-2 horas antes de servir. Sirva bem gelada em copos altos, adicionando gelo a gosto. Opcionalmente, pode decorar com um pouco de canela em pó polvilhada por cima.',
        qu: 'Inchik chicha iskay ura chiriyachiy mana asnapa apanaykipaq. Ancha chiri hatun vaso ukhupi apaykuy, chiri munasqaykimanhina yapaykuy. Munaspaqa, pisi canela murusqa hawanpi ch\'ullunchay.'
      }
    ],
    videoUrl: 'https://youtu.be/DOzBr_vgHb4',
    department: 'santa_cruz'
  },
];