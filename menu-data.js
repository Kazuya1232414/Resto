/* Menu data shared by index.html and full-menu.html. Edit prices and dishes HERE only. */
const peso = n => '₱' + n.toLocaleString('en-PH');
const img = id => `images/${id}.jpg`;

/* Menu data is grouped so the filters stay clear and easy to browse. */
const dishes = [
  // RICE MEALS: original favorites
  { n: 'Pork adobo', c: 'rice', p: 99, d: 'Braised in soy, vinegar, and garlic, with a boiled egg.', i: '1733197013172-95597433e89e', f: 'Best seller', meal: true },
  { n: 'Sizzling sisig', c: 'rice', p: 129, d: 'Chopped crispy pork, onion, chili, and egg on a hot plate.', i: '1658713064117-51f51ecfaf69', f: 'Spicy', meal: true },
  { n: 'Sinigang na baboy', c: 'rice', p: 119, d: 'Pork in sour tamarind soup with fresh vegetables.', i: '1534596382981-1974b10d4e1a', meal: true },
  { n: 'Chicken silog', c: 'rice', p: 109, d: 'Fried chicken, garlic rice, fried egg, and achara.', i: '1766050587783-1c90751275dd', meal: true },
  { n: 'Longganisa meal', c: 'rice', p: 95, d: 'Sweet pork sausage, rice, salted egg, and tomato.', i: '1536489885071-87983c3e2859', meal: true },
  { n: 'Pork humba', c: 'rice', p: 115, d: 'Pork belly slow-cooked in soy, sugar, and black beans.', i: '1673518415903-c243d36cd269', meal: true },
  { n: 'Chicken Afritada', c: 'rice', p: 99, d: 'Tender chicken simmered in tomato sauce with potatoes, carrots, and bell peppers.', i: 'Afritada', meal: true },
  { n: 'Chicken Curry', c: 'rice', p: 99, d: 'Tender chicken cooked in creamy coconut milk with potatoes, carrots, and curry spices.', i: 'curry', meal: true },
  { n: 'Fried Chicken', c: 'rice', p: 99, d: 'Crispy golden fried chicken, seasoned with savory herbs and spices.', i: 'chicken', meal: true },
  { n: 'Pork Giniling', c: 'rice', p: 89, d: 'Ground pork sautéed in tomato sauce with potatoes, carrots, and green peas.', i: 'giniling', meal: true },
  { n: 'Pork Bistek', c: 'rice', p: 109, d: 'Tender pork slices simmered in savory soy-calamansi sauce and topped with caramelized onions.', i: 'bistek', meal: true },
  { n: 'Tortang Talong', c: 'rice', p: 49, d: 'Grilled eggplant dipped in seasoned beaten egg and pan-fried until golden brown.', i: 'talongg', meal: true },

  // LUTONG ULAM: customers can choose solo or with rice
  { n: 'Pritong Tilapia', c: 'rice', d: 'Crispy fried tilapia. Choose solo or with rice.', emoji: '🐟', variants: [{ label: 'Solo', p: 65, meal: false }, { label: 'With rice', p: 80, meal: true }] },
  { n: 'Tinolang Manok', c: 'rice', d: 'Chicken soup with ginger and vegetables. Choose solo or with rice.', emoji: '🍲', variants: [{ label: 'Solo', p: 70, meal: false }, { label: 'With rice', p: 85, meal: true }] },
  { n: 'Ginisang Monggo', c: 'rice', d: 'Filipino mung bean stew. Choose solo or with rice.', emoji: '🥣', variants: [{ label: 'Solo', p: 40, meal: false }, { label: 'With rice', p: 55, meal: true }] },

  // SILOG MEALS
  { n: 'Tapsilog', c: 'rice', p: 99, d: 'Beef tapa + rice + egg.', emoji: '🍳', meal: true },
  { n: 'Tocilog', c: 'rice', p: 89, d: 'Tocino + rice + egg.', emoji: '🍳', meal: true },
  { n: 'Hotsilog', c: 'rice', p: 65, d: 'Hotdog + rice + egg.', emoji: '🍳', meal: true },
  { n: 'Cornsilog', c: 'rice', p: 85, d: 'Corned beef + rice + egg.', emoji: '🍳', meal: true },
  { n: 'Bangsilog', c: 'rice', p: 99, d: 'Bangus + rice + egg.', emoji: '🐟', meal: true },
  { n: 'Porksilog', c: 'rice', p: 99, d: 'Pork chop + rice + egg.', emoji: '🍳', meal: true },
  { n: 'Hamsilog', c: 'rice', p: 75, d: 'Ham + rice + egg.', emoji: '🍳', meal: true },
  { n: 'Sisigsilog', c: 'rice', p: 99, d: 'Pork sisig + rice + egg.', emoji: '🍳', meal: true },

  // OTHER RICE MEALS
  { n: 'Chicken Nuggets with Rice', c: 'rice', p: 65, d: 'Chicken nuggets served with rice.', emoji: '🍗', meal: true },
  { n: 'Burger Steak with Rice', c: 'rice', p: 75, d: 'Burger steak served with rice.', emoji: '🍛', meal: true },

  // SPECIAL BUDGET MEALS
  { n: 'Budget Meal A', c: 'rice', p: 59, d: '1 ulam + rice.', emoji: '🍱', meal: true, f: 'Budget meal' },
  { n: 'Budget Meal B', c: 'rice', p: 75, d: '1 ulam + rice + egg.', emoji: '🍱', meal: true, f: 'Budget meal' },
  { n: 'Budget Meal C', c: 'rice', p: 99, d: '2 ulam + rice.', emoji: '🍱', meal: true, f: 'Budget meal' },
  { n: 'Silog Special', c: 'rice', p: 110, d: 'Any regular silog + one drink.', emoji: '🍳', meal: false, f: 'Combo' },

  // FOR SHARING
  { n: 'Lechon kawali', c: 'share', p: 299, d: 'Crispy deep-fried pork belly with liver sauce. Good for 2 to 3.', i: '1688084403060-3594a4b8ff8d', f: 'Sells out' },
  { n: 'Crispy pata', c: 'share', p: 449, d: 'Deep-fried pork knuckle with soy-vinegar dip. Good for 3 to 4.', i: '1759392773285-0f86affdf1df' },
  { n: 'Inihaw platter', c: 'share', p: 349, d: 'Grilled pork, grilled fish, rice, salted egg, and calamansi on banana leaf.', i: '1537495988501-f9cd94a78f3e' },
  { n: 'Fresh lumpia (2 pcs)', c: 'share', p: 89, d: 'Vegetables in a soft crepe with sweet peanut sauce.', i: '1695712641569-05eee7b37b6d', f: 'No pork' },
  { n: 'Pork Lumpia', c: 'share', p: 99, d: 'Crispy spring rolls filled with seasoned ground pork and fresh vegetables.', i: 'lumpia' },
  { n: 'Pork Big Siomai', c: 'share', p: 89, d: 'Large steamed pork dumplings filled with seasoned ground pork and served with dipping sauce.', i: 'siomai' },
  { n: 'Barkada Meal', c: 'share', p: 299, d: '3 rice meals + 3 drinks.', emoji: '🍱', f: 'Sharing combo' },

  // GRILL AND SHORT ORDERS / SNACKS
  { n: 'Inihaw na pusit', c: 'grill', p: 189, d: 'Grilled squid stuffed with tomato and onion.', i: '1688084398814-8926f7d56ebe' },
  { n: 'Pork barbecue (5 sticks)', c: 'grill', p: 125, d: 'Sweet soy-marinated pork, grilled over charcoal.', i: '1704865192176-d15656117a76' },
  { n: 'French Fries', c: 'grill', p: 45, d: 'Crispy golden fries.', emoji: '🍟' },
  { n: 'Pancit Canton', c: 'grill', p: 50, d: 'Stir-fried Filipino canton noodles.', emoji: '🍜' },
  { n: 'Pancit Bihon', c: 'grill', p: 50, d: 'Classic Filipino rice noodles with vegetables.', emoji: '🍜' },
  { n: "Tokwa't Baboy", c: 'grill', p: 65, d: 'Tofu and pork served with savory vinegar dressing.', emoji: '🥢' }
];

const desserts = [
  { n: 'Banana Cue', p: 20, emoji: '🍌' },
  { n: 'Kamote Cue', p: 20, emoji: '🍠' },
  { n: 'Ginataang Bilo-Bilo', p: 45, emoji: '🥣' },
  { n: 'Mais con Yelo', p: 40, emoji: '🌽' },
  { n: 'Maja Blanca', p: 30, emoji: '🍮' },
  // Existing dessert choices retained
  { n: 'Halo-halo', p: 95, emoji: '🍧' },
  { n: 'Leche flan', p: 60, emoji: '🍮' },
  { n: 'Turon (2 pcs)', p: 40, emoji: '🍌' },
  { n: 'Buko pandan', p: 65, emoji: '🥥' }
];

const drinks = [
  { n: 'Bottled Water', p: 15, emoji: '💧' },
  { n: 'Soft Drinks (8 oz.)', p: 20, emoji: '🥤' },
  { n: 'Iced Tea', p: 20, emoji: '🧋' },
  { n: 'Gulaman', p: 15, emoji: '🥤' },
  { n: "Sago't Gulaman", p: 20, emoji: '🥤' },
  { n: 'Pineapple Juice', p: 20, emoji: '🍍' },
  { n: 'Orange Juice', p: 20, emoji: '🍊' },
  { n: 'Coffee', p: 15, emoji: '☕' },
  { n: 'Iced Coffee', p: 35, emoji: '🧋' }
];

/* Bilao menu: each tray has three selectable sizes and prices. */
const bilaoGroups = [
  {
    title: 'A. Pancit & Noodle Bilao',
    items: [
      { n: 'Pancit Bihon', d: 'Classic Filipino rice noodles for sharing.', emoji: '🍜', prices: [350, 600, 900] },
      { n: 'Pancit Canton', d: 'Stir-fried canton noodles for sharing.', emoji: '🍜', prices: [400, 650, 950] },
      { n: 'Pancit Palabok', d: 'Rice noodles with palabok sauce and toppings.', emoji: '🍜', prices: [450, 750, 1100] },
      { n: 'Spaghetti', d: 'Filipino-style sweet spaghetti.', emoji: '🍝', prices: [350, 600, 900] },
      { n: 'Carbonara', d: 'Creamy carbonara pasta.', emoji: '🍝', prices: [450, 750, 1100] }
    ]
  },
  {
    title: 'B. Filipino Merienda Bilao',
    items: [
      { n: 'Assorted Kakanin', d: 'A selection of Filipino rice cakes.', emoji: '🍡', prices: [350, 600, 900] },
      { n: 'Pichi-Pichi with Cheese', d: 'Soft cassava pichi-pichi topped with cheese.', emoji: '🍡', prices: [300, 500, 750] },
      { n: 'Kutsinta with Yema', d: 'Chewy kutsinta topped with sweet yema.', emoji: '🍮', prices: [250, 450, 650] },
      { n: 'Sapin-Sapin', d: 'Layered colorful Filipino rice cake.', emoji: '🍰', prices: [350, 600, 900] },
      { n: 'Palitaw', d: 'Chewy rice cakes with coconut and sesame.', emoji: '🥥', prices: [300, 500, 750] },
      { n: 'Assorted Puto', d: 'Assorted steamed Filipino rice cakes.', emoji: '🧁', prices: [250, 450, 650] },
      { n: 'Cassava Cake', d: 'Baked cassava cake.', emoji: '🍰', prices: [350, 600, 900] }
    ]
  },
  {
    title: 'C. Filipino Dessert Bilao',
    items: [
      { n: 'Mango Graham Float', d: 'Chilled mango and graham dessert.', emoji: '🥭', prices: [350, 600, 900] },
      { n: 'Buko Pandan', d: 'Creamy coconut and pandan dessert.', emoji: '🥥', prices: [350, 600, 900] },
      { n: 'Fruit Salad', d: 'Creamy Filipino-style fruit salad.', emoji: '🍓', prices: [400, 650, 950] },
      { n: 'Coffee Jelly', d: 'Coffee-flavored jelly dessert.', emoji: '☕', prices: [300, 500, 750] },
      { n: 'Leche Flan', d: 'Classic Filipino caramel custard.', emoji: '🍮', prices: [250, 450, 700] },
      { n: 'Maja Blanca', d: 'Creamy Filipino coconut pudding.', emoji: '🍮', prices: [300, 500, 750] },
      { n: 'Buko Salad', d: 'Creamy young coconut salad.', emoji: '🥥', prices: [400, 650, 950] }
    ]
  },
  {
    title: 'D. Party Food Bilao',
    items: [
      { n: 'Lumpiang Shanghai', d: 'Crispy bite-sized Filipino spring rolls.', emoji: '🥢', prices: [350, 650, 950] },
      { n: 'Chicken Wings', d: 'Flavorful chicken wings for sharing.', emoji: '🍗', prices: [450, 750, 1100] },
      { n: 'Pork BBQ', d: 'Sweet and savory grilled pork barbecue.', emoji: '🍢', prices: [450, 750, 1100] },
      { n: 'Fried Chicken', d: 'Crispy fried chicken pieces.', emoji: '🍗', prices: [400, 700, 1000] },
      { n: 'Pork Sisig', d: 'Sizzling-style chopped pork sisig.', emoji: '🍳', prices: [400, 700, 1000] },
      { n: 'Chicharon Bulaklak', d: 'Crispy pork ruffle fat for pulutan and sharing.', emoji: '🍖', prices: [450, 750, 1100] },
      { n: 'Crispy Liempo', d: 'Crispy pork belly slices.', emoji: '🥓', prices: [500, 850, 1250] }
    ]
  }
];

const bilaoSizes = [
  { label: 'Small', pax: '5–7 pax' },
  { label: 'Medium', pax: '10–12 pax' },
  { label: 'Large', pax: '15–20 pax' }
];

const bilaoPackages = [
  { n: 'Package 1 – Family Merienda', p: 799, f: 'Package 1', d: '1 Small Pancit Bihon\n1 Small Assorted Kakanin\n1 Small Pichi-Pichi' },
  { n: 'Package 2 – Birthday Celebration', p: 1499, f: 'Package 2', d: '1 Medium Spaghetti\n1 Medium Lumpiang Shanghai\n1 Medium Pancit Canton\n1 Small Mango Graham' },
  { n: 'Package 3 – Barkada Feast', p: 1999, f: 'Package 3', d: '1 Large Pancit Bihon\n1 Medium Pork BBQ\n1 Medium Chicken Wings\n1 Medium Buko Pandan' },
  { n: 'Package 4 – Family Celebration', p: 2499, f: 'Package 4', d: '1 Large Pancit Canton\n1 Large Fried Chicken\n1 Medium Lumpiang Shanghai\n1 Medium Fruit Salad\n1 Medium Mango Graham' }
];

/* Make all menu choices uniquely identifiable in the tray, including size options. */
const cartProducts = [];
dishes.forEach(d => {
  if (d.variants) {
    d.variants.forEach(v => cartProducts.push({
      n: `${d.n} (${v.label})`, p: v.p, c: d.c, i: d.i || '', meal: !!v.meal
    }));
  } else {
    cartProducts.push({ ...d, meal: !!d.meal });
  }
});
desserts.forEach(d => cartProducts.push({ ...d, c: 'dessert', meal: false }));
drinks.forEach(d => cartProducts.push({ ...d, c: 'drink', meal: false }));
bilaoGroups.forEach(group => group.items.forEach(item => {
  item.prices.forEach((price, index) => {
    const size = bilaoSizes[index];
    cartProducts.push({
      n: `${item.n} Bilao – ${size.label} (${size.pax})`, p: price,
      c: 'bilao', meal: false, emoji: item.emoji
    });
  });
}));
bilaoPackages.forEach(p => cartProducts.push({ ...p, c: 'bilao', meal: false }));
const catalog = new Map(cartProducts.map(item => [item.n, item]));
