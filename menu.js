/* Menu showcase — one representative photo per category, trilingual items & prices beside it */
const G = 'images/gemini/';
const PH = {
  bastila:   G + 'Gemini_Generated_Image_e9ae6a7619d91da7.jpeg',
  tacos:     G + 'Gemini_Generated_Image_e083b08b4ce43627.jpeg',
  tanjia1:   G + 'Gemini_Generated_Image_a8aa6d923fbf8083.jpeg',
  frakh:     G + 'Gemini_Generated_Image_759f7ed81ec8f6fe.jpeg',
  pastry:    G + 'Gemini_Generated_Image_44a8acd7e0055719.jpeg',
  burger:    G + 'Gemini_Generated_Image_80c51b86229397d2.jpeg',
  breakfast: G + 'Gemini_Generated_Image_a4276cdd656d4f0b.jpeg',
  juice:     G + 'Gemini_Generated_Image_190314cd855e8e3e.jpeg',
  coldDrinks: G + 'Gemini_Generated_Image_cold-drinks.jpeg',
  hotDrinks:  G + 'Gemini_Generated_Image_hot-drinks.jpg',
  naturalJuices: G + 'Gemini_Generated_Image_natural-juices.jpg',
  pastiscio:  G + 'Gemini_Generated_Image_pastiscio.jpg',
  pasta:      G + 'pasta.jpg',
  burgers:    G + 'burgers.jpg',
  paninis:    G + 'paninis.jpg',
  salads:     G + '3-salads.jpg',
  sandwiches: G + '4-sandwiches.jpg',
  spread:    G + 'Gemini_Generated_Image_0b3828a693a62087.jpeg',
  tanjia2:   G + 'Gemini_Generated_Image_5cd467b42ada3cdd.jpeg',
  tacos2:    G + 'Gemini_Generated_Image_e542ef0bead9b7a3.jpeg'
};

/* [ [fr, en, ar] name, [fr, en, ar] description, price from the menu poster ] */
const dish = (name, desc, price) => ({ name, desc, price: price || '' });

const MENU_CATEGORIES = [
  {
    img: PH.tanjia2,
    label: ['Spécialités Marocaines', 'Moroccan Specialties', 'التخصصات المغربية'],
    blurb: [
      'Tajines, tanjia, poulet à la crème et rfissa — les classiques de notre cuisine marocaine.',
      'Tagines, tanjia, creamy chicken and rfissa — the classics of our Moroccan kitchen.',
      'الطواجن، الطنجية، الدجاج بالكريمة والرفيسة — كلاسيكيات مطبخنا المغربي.'
    ],
    dishes: [
      dish(['Tajine poulet', 'Chicken Tagine', 'طاجين الدجاج'], ['Poulet mijoté aux légumes et épices douces.', 'Chicken simmered with vegetables and warm spices.', 'دجاج مطبوخ على مهل مع الخضار والتوابل المغربية.'], '50 DH'),
      dish(['Tajine bœuf', 'Beef Tagine', 'طاجين اللحم البقري'], ['Bœuf tendre aux légumes et épices.', 'Tender beef with vegetables and spices.', 'لحم بقري طري مع الخضار والتوابل.'], '50 DH'),
      dish(['Tajine végétarien', 'Vegetarian Tagine', 'طاجين الخضار'], ['Légumes de saison aux épices douces.', 'Seasonal vegetables with warm spices.', 'خضار الموسم بالتوابل المغربية.'], '40 DH'),
      dish(['Tajine viande aux légumes', 'Meat & Vegetables Tagine', 'طاجين اللحم والخضار'], ['Viande et légumes cuits ensemble.', 'Meat and vegetables cooked together.', 'اللحم والخضار مطبوخان معاً.'], '60 DH'),
      dish(['Tanjia marrakchia', 'Marrakech-style Tanjia', 'طنجية مراكشية'], ['Tanjia traditionnelle cuite lentement.', 'Traditional slow-cooked tanjia.', 'طنجية تقليدية مطبوخة على مهل.'], '50 DH'),
      dish(['Poulet à la crème & champignons', 'Chicken with Cream & Mushrooms', 'دجاج بالكريمة والفطر'], ['Poulet crémeux aux champignons.', 'Creamy chicken with mushrooms.', 'دجاج بالكريمة والفطر.'], '50 DH'),
      dish(['Rfissa au poulet', 'Chicken Rfissa', 'رفيسة بالدجاج'], ['Rfissa traditionnelle au poulet.', 'Traditional Moroccan chicken rfissa.', 'رفيسة مغربية تقليدية بالدجاج.'], '50 DH')
    ]
  },
  {
    img: PH.tanjia1,
    label: ['Couscous', 'Couscous', 'الكسكس'],
    blurb: [
      'Couscous traditionnel servi avec poulet, bœuf ou légumes de saison.',
      'Traditional couscous served with chicken, beef or seasonal vegetables.',
      'كسكس تقليدي يُقدّم بالدجاج أو اللحم البقري أو خضار الموسم.'
    ],
    dishes: [
      dish(['Couscous poulet', 'Chicken Couscous', 'كسكس الدجاج'], ['Couscous avec poulet et légumes.', 'Couscous with chicken and vegetables.', 'كسكس بالدجاج والخضار.'], '50 DH'),
      dish(['Couscous bœuf', 'Beef Couscous', 'كسكس اللحم البقري'], ['Couscous avec bœuf et légumes.', 'Couscous with beef and vegetables.', 'كسكس باللحم البقري والخضار.'], '50 DH'),
      dish(['Couscous végétarien', 'Vegetarian Couscous', 'كسكس الخضار'], ['Couscous aux légumes de saison.', 'Couscous with seasonal vegetables.', 'كسكس بخضار الموسم.'], '40 DH')
    ]
  },
  {
    img: PH.spread,
    label: ['Soupes', 'Soups', 'الشوربات'],
    blurb: [
      'Soupes chaudes et réconfortantes pour commencer le repas.',
      'Warm, comforting soups to start your meal.',
      'شوربات دافئة ومريحة لبداية الوجبة.'
    ],
    dishes: [
      dish(['Soupe de légumes', 'Vegetable Soup', 'شوربة الخضار'], ['Soupe chaude aux légumes frais.', 'Warm soup made with fresh vegetables.', 'شوربة دافئة بالخضار الطازجة.'], '15 DH'),
      dish(['Harira', 'Moroccan Harira', 'الحريرة'], ['Soupe marocaine traditionnelle aux légumineuses.', 'Traditional Moroccan legume soup.', 'الحريرة المغربية التقليدية بالبقول.'], '15 DH')
    ]
  },
  {
    img: PH.frakh,
    label: ['Grillades', 'Grilled Meats', 'المشويات'],
    blurb: [
      'Brochettes grillées à la flamme et servies bien chaudes.',
      'Flame-grilled skewers, served hot.',
      'أسياخ مشوية على النار ومقدّمة ساخنة.'
    ],
    dishes: [
      dish(['Brochette poulet', 'Chicken Skewer', 'أسياخ الدجاج'], ['Brochette de poulet grillée.', 'Flame-grilled chicken skewer.', 'أسياخ دجاج مشوية.'], '35 DH'),
      dish(['Brochette bœuf', 'Beef Skewer', 'أسياخ اللحم البقري'], ['Brochette de bœuf grillée.', 'Flame-grilled beef skewer.', 'أسياخ لحم بقري مشوية.'], '35 DH'),
      dish(['Brochette mixte', 'Mixed Skewer', 'أسياخ مشكلة'], ['Assortiment de brochettes grillées.', 'Assortment of grilled skewers.', 'تشكيلة من الأسياخ المشوية.'], '40 DH')
    ]
  },
  {
    img: PH.tacos2,
    label: ['Tacos', 'Tacos', 'تاكوس'],
    blurb: [
      'Tacos grillés aux variantes poulet, kefta, saucisse et mixte.',
      'Grilled tacos with chicken, kefta, sausage and mixed variations.',
      'تاكوس مشوية بأنواعها: دجاج، كفتة، نقانق ومشكل.'
    ],
    dishes: [
      dish(['Tacos poulet', 'Chicken Tacos', 'تاكوس الدجاج'], ['Tacos garni de poulet grillé.', 'Tacos filled with grilled chicken.', 'تاكوس محشو بالدجاج المشوي.'], '30 DH'),
      dish(['Tacos kefta', 'Kefta Tacos', 'تاكوس الكفتة'], ['Tacos garni de kefta épicée.', 'Tacos filled with seasoned kefta.', 'تاكوس محشو بالكفتة المتبلة.'], '30 DH'),
      dish(['Tacos saucisse', 'Sausage Tacos', 'تاكوس النقانق'], ['Tacos garni de saucisse grillée.', 'Tacos filled with grilled sausage.', 'تاكوس محشو بالنقانق المشوية.'], '30 DH'),
      dish(['Tacos mixte', 'Mixed Tacos', 'تاكوس مشكل'], ['Assortiment de viandes grillées.', 'Mixed grilled meats.', 'تشكيلة من اللحوم المشوية.'], '35 DH')
    ]
  },
  {
    img: PH.sandwiches,
    label: ['Sandwichs', 'Sandwiches', 'الساندويتشات'],
    blurb: [
      'Sandwichs chauds au poulet, kefta, saucisse, thon ou mixte.',
      'Warm sandwiches with chicken, kefta, sausage, tuna or mixed meats.',
      'ساندويتشات ساخنة بالدجاج، الكفتة، النقانق، التونة أو مشكلة.'
    ],
    dishes: [
      dish(['Sandwich poulet', 'Chicken Sandwich', 'ساندويتش الدجاج'], ['Sandwich au poulet grillé.', 'Sandwich with grilled chicken.', 'ساندويتش بالدجاج المشوي.'], '15 DH'),
      dish(['Sandwich kefta', 'Kefta Sandwich', 'ساندويتش الكفتة'], ['Sandwich à la kefta.', 'Sandwich with seasoned kefta.', 'ساندويتش بالكفتة.'], '15 DH'),
      dish(['Sandwich saucisse', 'Sausage Sandwich', 'ساندويتش النقانق'], ['Sandwich à la saucisse grillée.', 'Sandwich with grilled sausage.', 'ساندويتش بالنقانق المشوية.'], '15 DH'),
      dish(['Sandwich thon', 'Tuna Sandwich', 'ساندويتش التونة'], ['Sandwich au thon.', 'Sandwich with tuna.', 'ساندويتش بالتونة.'], '15 DH'),
      dish(['Sandwich mixte', 'Mixed Sandwich', 'ساندويتش مشكل'], ['Sandwich aux viandes assorties.', 'Sandwich with mixed meats.', 'ساندويتش بلحوم مشكلة.'], '20 DH')
    ]
  },
  {
    img: PH.salads,
    label: ['Salades', 'Salads', 'السلطات'],
    blurb: [
      'Salades fraîches préparées à la commande.',
      'Fresh salads prepared to order.',
      'سلطات طازجة تُحضّر عند الطلب.'
    ],
    dishes: [
      dish(['Salade marocaine', 'Moroccan Salad', 'السلطة المغربية'], ['Légumes frais et herbes de saison.', 'Fresh vegetables and seasonal herbs.', 'خضار طازجة وأعشاب الموسم.'], '15 DH'),
      dish(['Salade mixte', 'Mixed Salad', 'سلطة مشكلة'], ['Assortiment de salades fraîches.', 'Assortment of fresh greens.', 'تشكيلة من الخضار الطازجة.'], '20 DH'),
      dish(['Salade niçoise', 'Niçoise Salad', 'سلطة نيسواز'], ['Salade composée aux légumes.', 'Classic composed vegetable salad.', 'سلطة مركّبة من الخضار.'], '25 DH')
    ]
  },
  {
    img: PH.paninis,
    label: ['Paninis', 'Paninis', 'البانيني'],
    blurb: [
      'Paninis grillés et servis bien chauds, au poulet, kefta, saucisse ou mixte.',
      'Grilled paninis served hot, with chicken, kefta, sausage or mixed meats.',
      'بانيني مشوية ساخنة بالدجاج، الكفتة، النقانق أو لحوم مشكلة.'
    ],
    dishes: [
      dish(['Panini poulet', 'Chicken Panini', 'بانيني الدجاج'], ['Panini grillé au poulet.', 'Grilled chicken panini.', 'بانيني مشوي بالدجاج.'], '20 DH'),
      dish(['Panini kefta', 'Kefta Panini', 'بانيني الكفتة'], ['Panini grillé à la kefta.', 'Grilled kefta panini.', 'بانيني مشوي بالكفتة.'], '20 DH'),
      dish(['Panini saucisse', 'Sausage Panini', 'بانيني النقانق'], ['Panini grillé à la saucisse.', 'Grilled sausage panini.', 'بانيني مشوي بالنقانق.'], '20 DH'),
      dish(['Panini mixte', 'Mixed Panini', 'بانيني مشكل'], ['Panini grillé aux viandes assorties.', 'Grilled mixed-meat panini.', 'بانيني مشوي بلحوم مشكلة.'], '25 DH')
    ]
  },
  {
    img: PH.burgers,
    label: ['Burgers', 'Burgers', 'البرغر'],
    blurb: [
      'Hamburger et Cheeseburger grillés et servis chauds.',
      'Hamburger and cheeseburger, grilled and served hot.',
      'هامبرغر وتشيز برغر مشويين ومقدّمين ساخنين.'
    ],
    dishes: [
      dish(['Hamburger', 'Hamburger', 'هامبرغر'], ['Pain moelleux et steak grillé.', 'Soft bun with a grilled beef patty.', 'خبز طري مع لحم بقري مشوي.'], '30 DH'),
      dish(['Cheeseburger', 'Cheeseburger', 'تشيز برغر'], ['Steak grillé et fromage fondant.', 'Grilled patty with melted cheese.', 'لحم مشوي مع جبن ذائب.'], '35 DH')
    ]
  },
  {
    img: PH.pasta,
    label: ['Pâtes', 'Pasta', 'الباستا'],
    blurb: [
      'Spaghetti et penne, à la bolognaise ou aux légumes.',
      'Spaghetti and penne, bolognese or with vegetables.',
      'سباغيتي وبيني بالبولونيز أو بالخضار.'
    ],
    dishes: [
      dish(['Spaghetti bolognaise', 'Spaghetti Bolognese', 'سباغيتي بولونيز'], ['Spaghetti à la sauce bolognaise.', 'Spaghetti with bolognese sauce.', 'سباغيتي مع صلصة بولونيز.'], '35 DH'),
      dish(['Penne bolognaise', 'Penne Bolognese', 'بيني بولونيز'], ['Penne à la sauce bolognaise.', 'Penne with bolognese sauce.', 'بيني مع صلصة بولونيز.'], '35 DH'),
      dish(['Spaghetti aux légumes', 'Spaghetti with Vegetables', 'سباغيتي بالخضار'], ['Spaghetti sautés aux légumes.', 'Spaghetti tossed with vegetables.', 'سباغيتي مع الخضار.'], '30 DH'),
      dish(['Penne aux légumes', 'Penne with Vegetables', 'بيني بالخضار'], ['Penne sautés aux légumes.', 'Penne tossed with vegetables.', 'بيني مع الخضار.'], '30 DH')
    ]
  },
  {
    img: PH.pastiscio,
    label: ['Pastiscio', 'Pastiscio', 'الباستيسيو'],
    blurb: [
      'Pâtes gratinées au four, au poulet, à la kefta ou mixtes.',
      'Oven-baked pasta with chicken, kefta or mixed meats.',
      'باستا مخبوزة في الفرن بالدجاج أو الكفتة أو لحوم مشكلة.'
    ],
    dishes: [
      dish(['Pastiscio poulet', 'Chicken Pastiscio', 'باستيسيو الدجاج'], ['Pâtes gratinées au poulet.', 'Oven-baked pasta with chicken.', 'باستا مخبوزة بالدجاج.'], '20 DH'),
      dish(['Pastiscio kefta', 'Kefta Pastiscio', 'باستيسيو الكفتة'], ['Pâtes gratinées à la kefta.', 'Oven-baked pasta with kefta.', 'باستا مخبوزة بالكفتة.'], '20 DH'),
      dish(['Pastiscio mixte', 'Mixed Pastiscio', 'باستيسيو مشكل'], ['Pâtes gratinées aux viandes assorties.', 'Oven-baked pasta with mixed meats.', 'باستا مخبوزة بلحوم مشكلة.'], '25 DH')
    ]
  },
  {
    img: PH.naturalJuices,
    label: ['Jus Naturels', 'Natural Juices', 'العصائر الطبيعية'],
    blurb: [
      'Jus de fruits fraîchement pressés, préparés à la commande.',
      'Freshly pressed fruit juices, prepared to order.',
      'عصائر فواكه طازجة تُحضّر عند الطلب.'
    ],
    dishes: [
      dish(['Jus ananas', 'Pineapple Juice', 'عصير الأناناس'], ['Ananas frais pressé.', 'Fresh pineapple juice.', 'عصير أناناس طازج.'], '18 DH'),
      dish(['Jus mangue', 'Mango Juice', 'عصير المانجو'], ['Mangue fraîche pressée.', 'Fresh mango juice.', 'عصير مانجو طازج.'], '18 DH'),
      dish(['Jus avocat', 'Avocado Juice', 'عصير الأفوكادو'], ['Avocat frais mixé.', 'Fresh blended avocado.', 'عصير أفوكادو طازج.'], '18 DH'),
      dish(['Jus banane', 'Banana Juice', 'عصير الموز'], ['Banane fraîche mixée.', 'Fresh blended banana.', 'عصير موز طازج.'], '15 DH'),
      dish(['Jus pomme', 'Apple Juice', 'عصير التفاح'], ['Pomme fraîche pressée.', 'Fresh apple juice.', 'عصير تفاح طازج.'], '15 DH'),
      dish(['Jus orange', 'Orange Juice', 'عصير البرتقال'], ['Orange fraîche pressée.', 'Fresh orange juice.', 'عصير برتقال طازج.'], '15 DH'),
      dish(['Panaché (jus + lait)', 'Juice with Milk', 'باناشيه (عصير وحليب)'], ['Mélange de jus frais et de lait.', 'Fresh juice blended with milk.', 'مزيج من العصير الطازج والحليب.'], '20 DH')
    ]
  },
  {
    img: PH.hotDrinks,
    label: ['Boissons Chaudes', 'Hot Drinks', 'المشروبات الساخنة'],
    blurb: [
      'Café et thé à la menthe, servis chauds tout au long de la journée.',
      'Coffee and Moroccan mint tea, served hot all day.',
      'القهوة والشاي بالنعناع، يُقدّمان ساخنين طوال اليوم.'
    ],
    dishes: [
      dish(['Café', 'Coffee', 'القهوة'], ['Café chaud au comptoir ou à table.', 'Hot coffee, at the bar or table.', 'قهوة ساخنة على البار أو الطاولة.']),
      dish(['Thé à la menthe', 'Moroccan Mint Tea', 'شاي بالنعناع'], ['Thé vert traditionnel à la menthe fraîche.', 'Traditional green tea with fresh mint.', 'شاي أخضر تقليدي بالنعناع الطازج.'])
    ]
  },
  {
    img: PH.coldDrinks,
    label: ['Boissons Froides & Eaux', 'Cold Drinks & Water', 'المشروبات الباردة والمياه'],
    blurb: [
      'Soda, eau minérale et Oulmes en petit et grand format.',
      'Soda, bottled mineral water and Oulmes, small and large.',
      'مشروب غازي، ماء معدني وأولميس بالحجم الصغير والكبير.'
    ],
    dishes: [
      dish(['Soda', 'Soft Drink', 'مشروب غازي'], ['Boisson fraîche gazeuse.', 'Chilled soft drink.', 'مشروب بارد غازي.'], '10 DH'),
      dish(['Eau petit', 'Small Water', 'ماء صغير'], ['Bouteille de petit format.', 'Small bottle.', 'قارورة صغيرة.'], '5 DH'),
      dish(['Eau grand', 'Large Water', 'ماء كبير'], ['Bouteille de grand format.', 'Large bottle.', 'قارورة كبيرة.'], '10 DH'),
      dish(['Oulmes petit', 'Small Oulmes', 'أولميس صغير'], ['Oulmes en petit format.', 'Small Oulmes mineral water.', 'أولميس بالحجم الصغير.']),
      dish(['Oulmes grand', 'Large Oulmes', 'أولميس كبير'], ['Oulmes en grand format.', 'Large Oulmes mineral water.', 'أولميس بالحجم الكبير.'], '13 DH')
    ]
  }
];

function menuText(triple, lang) { return triple[lang === 'ar' ? 2 : lang === 'fr' ? 0 : 1] || triple[1]; }

const MENU_EYEBROW = ['La carte', 'The Menu', 'القائمة'];
const MENU_COUNT = [n => `${n} plats`, n => `${n} items`, n => `${n} أصناف`];

window.renderMenu = function (lang) {
  const showcase = document.getElementById('menuShowcase');
  if (!showcase) return;
  const ti = lang === 'ar' ? 2 : lang === 'fr' ? 0 : 1;

  showcase.innerHTML = MENU_CATEGORIES.map((cat, i) => {
    const title = menuText(cat.label, lang);
    const rows = cat.dishes.map(d =>
      `<li class="menu-row">` +
        `<span class="menu-row__name">${menuText(d.name, lang)}</span>` +
        (d.price
          ? `<span class="menu-row__dots" aria-hidden="true"></span><span class="menu-row__price">${d.price}</span>`
          : '') +
        `<p class="menu-row__desc">${menuText(d.desc, lang)}</p>` +
      `</li>`
    ).join('');
    return `<article class="menu-block${i % 2 ? ' menu-block--reverse' : ''}">` +
      `<figure class="menu-block__media"><div class="media-frame">` +
        `<img src="${cat.img}" alt="${title}" loading="lazy">` +
      `</div></figure>` +
      `<div class="menu-block__content">` +
        `<span class="menu-block__eyebrow">${MENU_EYEBROW[ti]}</span>` +
        `<header class="menu-group__head"><h4>${title}</h4><span>${MENU_COUNT[ti](cat.dishes.length)}</span></header>` +
        `<p class="menu-block__blurb">${menuText(cat.blurb, lang)}</p>` +
        `<ul class="menu-list__items">${rows}</ul>` +
      `</div>` +
    `</article>`;
  }).join('');
};

window.renderMenu(currentLang);
