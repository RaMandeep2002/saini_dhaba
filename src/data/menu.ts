/**
 * SAINI DHABA MENU — the single source of truth.
 *
 * To edit: change a name/price/description below. To add an item, add a line with
 * `veg(...)` or `nonveg(...)`. `serving` is optional detail shown under the name.
 * `special: true` adds the "Chef's Special" tag.
 */

export type MenuItem = {
  id: string
  name: string
  price: number
  veg: boolean
  desc: string
  serving?: string
  special?: boolean
}

export type MenuCategory = {
  id: string
  name: string
  blurb: string
  items: MenuItem[]
}

type Extra = { serving?: string; special?: boolean }

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const veg = (name: string, price: number, desc: string, extra: Extra = {}): MenuItem => ({
  id: slug(name + (extra.serving ? '-' + extra.serving : '')),
  name,
  price,
  veg: true,
  desc,
  ...extra,
})
const nonveg = (name: string, price: number, desc: string, extra: Extra = {}): MenuItem => ({
  ...veg(name, price, desc, extra),
  veg: false,
})

export const menu: MenuCategory[] = [
  {
    id: 'breakfast',
    name: 'All Day Breakfast',
    blurb: 'Parantha o’clock is every o’clock.',
    items: [
      veg('Sugar Parantha', 100, 'Crisp, buttery layers with a caramelised sugar crunch — a childhood favourite.'),
      veg('Aloo Parantha', 100, 'Spiced mashed potato stuffed thick and roasted golden on the tawa.'),
      veg('Gobi Parantha', 100, 'Grated cauliflower, green chilli and ajwain packed into a hot flaky parantha.'),
      veg('Onion Parantha', 100, 'Sweet onions and coriander roasted in for a smoky, savoury bite.'),
      veg('Besan Parantha', 100, 'Gram-flour masala filling, nutty and warm, straight off the tawa.'),
      veg('Aloo Pyaaz Paratha', 100, 'The best of both — spiced potato and crunchy onion in one parantha.'),
      veg('Mooli Parantha', 90, 'Peppery grated radish with ajwain, a true Punjabi winter classic.'),
      veg('Mixed Parantha', 120, 'Potato, onion, gobi and mooli together — the full house.'),
      veg('Paneer Parantha', 150, 'Soft crumbled paneer with green chilli, roasted with a generous slab of butter.'),
      veg('Two Aloo Paratha + Curd + Achar + 1 Tea', 200, 'The trucker’s breakfast: two aloo paranthas, dahi, achar and a kadak chai.'),
      veg('Bread Toast', 100, 'Toasted till crisp and slathered with butter.', { serving: '4 pcs with butter' }),
      veg('Bread Slice', 100, 'Soft bread slices with a good smear of butter.', { serving: '4 pcs with butter' }),
      nonveg('Omelette Slice', 200, 'Masala omelette with onion, tomato and chilli, folded with bread.', {
        serving: '2-egg masala omelette + 2 bread',
      }),
      nonveg('Plain Omelette', 150, 'Fluffy two-egg omelette, simply seasoned.', { serving: '2 eggs' }),
      nonveg('Egg Bhurji', 150, 'Dhaba-style scrambled eggs tossed with onion, tomato and masala.', { serving: '2 eggs' }),
    ],
  },
  {
    id: 'tandoori',
    name: 'Tandoori Starters',
    blurb: 'Straight from the clay oven, kissed by charcoal.',
    items: [
      veg('Paneer Tikka', 350, 'Thick paneer cubes in spiced hung-curd marinade, charred in the tandoor with onion and capsicum.', {
        special: true,
      }),
      veg('Paneer Haryali Tikka', 240, 'Paneer marinated in mint, coriander and green chilli, roasted till smoky.'),
      veg('Paneer Achari Tikka', 240, 'Tangy pickling spices and mustard oil, flame-roasted for a punchy bite.'),
      veg('Paneer Malai Tikka', 216, 'Mild, creamy cashew-and-cream marinade with a gentle tandoor char.'),
      nonveg('Chicken Tandoori', 350, 'Bone-in chicken in red masala, slow-roasted in the tandoor and served with onion and lemon.'),
    ],
  },
  {
    id: 'starters',
    name: 'Starters',
    blurb: 'Fiery, saucy and made for sharing.',
    items: [
      nonveg('Chilli Chicken', 450, 'Crispy chicken tossed in a fiery soy-chilli sauce with capsicum and onion.'),
      nonveg('Boneless Chilli Chicken', 450, 'All the chilli-chicken punch, no bones — just tender, saucy bites.'),
      nonveg('Chicken Fry', 400, 'Masala-marinated chicken fried crisp and dusted with chaat masala.'),
    ],
  },
  {
    id: 'chinese',
    name: 'Chinese Starters',
    blurb: 'Highway Indo-Chinese, wok-hot.',
    items: [
      veg('Cheese Chilli', 350, 'Golden-fried paneer cubes in a glossy, spicy chilli-garlic toss.'),
      veg('Mushroom Chilli', 350, 'Crisp mushrooms with peppers and spring onion in a hot soy glaze.'),
      veg('Veg Manchurian', 350, 'Veggie dumplings in a tangy, garlicky Manchurian sauce.'),
      veg('Honey Chilli Potato', 350, 'Crunchy potato fingers in sticky honey-chilli, topped with sesame.'),
      veg('Honey Gobi', 350, 'Crispy cauliflower in a sweet-and-spicy honey glaze.'),
      veg('Gobi Manchurian', 350, 'Battered gobi tossed in a punchy ginger-garlic Manchurian sauce.'),
      veg('Honey Chilli Cauliflower', 350, 'Light, crisp florets in honey, chilli and a whisper of vinegar.'),
      veg('Veg Chilli', 200, 'Mixed vegetables stir-fried hot with green chilli and soy.'),
      veg('Mushroom Duplex', 144, 'A double-textured mushroom starter — crisp outside, juicy inside.'),
    ],
  },
  {
    id: 'veg-main',
    name: 'Veg Main Course',
    blurb: 'Slow-cooked gravies, butter and love.',
    items: [
      veg('Paneer Do Pyaza', 350, 'Paneer cooked with onions two ways — in the masala and tossed in at the end.'),
      veg('Paneer Tikka Butter Masala', 350, 'Smoky tandoori paneer tikka folded into rich makhani gravy.'),
      veg('Paneer Butter Masala', 350, 'Soft paneer in a velvety tomato-butter-cream gravy.'),
      veg('Kadhai Paneer', 350, 'Paneer, capsicum and onion with freshly pounded kadhai masala.'),
      veg('Paneer Lababdar', 350, 'Grated and cubed paneer in a luscious onion-tomato gravy finished with cream.'),
      veg('Paneer Kali Mirch', 350, 'Creamy white gravy with a bold hit of crushed black pepper.'),
      veg('Paneer Hydrabadi', 350, 'Paneer in a green, herb-forward Hyderabadi-style masala.'),
      veg('Paneer Pasanda', 350, 'Stuffed paneer sandwiches in a mild, nutty, royal gravy.'),
      veg('Paneer Bhurji', 380, 'Scrambled paneer with onion, tomato and green chilli — dhaba style.'),
      veg('Malai Paneer', 320, 'Mild and creamy, paneer simmered in fresh malai.'),
      veg('Shahi Paneer', 320, 'Paneer in a royal cashew-cream gravy with a hint of sweetness.'),
      veg('Cheese Tomato', 320, 'Paneer in a tangy, buttery tomato masala.'),
      veg('Channa Paneer', 300, 'Hearty chickpeas and paneer in a robust Punjabi masala.'),
      veg('Palak Paneer', 300, 'Paneer cubes in smooth, garlicky spinach gravy.'),
      veg('Matar Paneer', 300, 'Homestyle paneer and green peas in onion-tomato curry.'),
      veg('Cheese Kofta', 300, 'Melt-in-the-mouth paneer koftas in a rich gravy.'),
      veg('Malai Kofta', 300, 'Soft koftas in a creamy, mildly sweet cashew gravy.'),
      veg('Mushroom Matar', 300, 'Mushrooms and peas in a comforting onion-tomato masala.'),
      veg('Mushroom Butter Masala', 300, 'Mushrooms simmered in buttery makhani gravy.'),
      veg('Mushroom Kadai', 300, 'Mushrooms, capsicum and onion with bold kadhai spices.'),
      veg('Mushroom Curry', 300, 'Simple, soulful mushroom curry, the way it’s made at home.'),
      veg('Mushroom Do Pyaza', 300, 'Mushrooms with a double dose of sweet onions.'),
      veg('Mushroom Kali Mirch', 300, 'Creamy mushrooms with a peppery kick.'),
      veg('Mushroom Achari Sabzi', 156, 'Mushrooms cooked with tangy achari spices and mustard oil.'),
      veg('Kashmiri Dum Aloo', 350, 'Baby potatoes slow-cooked in a fragrant, mildly spiced Kashmiri gravy.'),
      veg('Channa Masala', 300, 'Punjabi chole simmered dark and tangy with whole spices.'),
      veg('Mix Veg', 300, 'Seasonal vegetables tossed in a dry-ish dhaba masala.'),
      veg('Veg Kolhapuri', 156, 'Mixed vegetables in a spicy, coconut-tinged Kolhapuri masala.'),
      veg('Saini Super Special Dal', 350, 'Our house dal — slow-simmered overnight and finished with the Saini family tadka.', {
        special: true,
      }),
      veg('Dal Makhani Tadka', 280, 'Black lentils simmered for hours with butter and cream, crowned with a sizzling tadka.'),
      veg('Dal Fry', 250, 'Yellow lentils with a garlicky jeera-chilli tempering.'),
      veg('Yellow Dal', 200, 'Light, homely yellow dal — pure comfort.'),
      veg('Rajma', 200, 'Kidney beans in thick Punjabi masala — rajma-chawal heaven.'),
      veg('Kadi Pakora', 200, 'Tangy yogurt-besan kadhi with soft onion pakoras.'),
      veg('Aloo Dry', 200, 'Spiced dry potatoes with cumin and coriander.'),
      veg('Aloo Jeera', 200, 'Potatoes tossed with toasted cumin and green chilli.'),
      veg('Aloo Matar', 200, 'Potatoes and peas in a light tomato gravy.'),
      veg('Aloo Methi', 200, 'Potatoes cooked with fresh fenugreek leaves — earthy and aromatic.'),
      veg('Palak Aloo', 180, 'Potatoes in a garlicky spinach masala.'),
      veg('Saag', 200, 'Slow-cooked sarson da saag, best with makki-style roti and white butter.'),
      veg('Sev Bhaji', 220, 'Spicy tomato-onion curry topped with crunchy besan sev.'),
      veg('Indian Saini Thali', 349, 'The whole dhaba on one plate — a filling, balanced Punjabi meal.', {
        serving: 'Dal + Mix Veg + Shahi Paneer + Raita + Rice + 4 Roti',
        special: true,
      }),
    ],
  },
  {
    id: 'nonveg-main',
    name: 'Non-Veg Main Course',
    blurb: 'Rich, slow-cooked chicken curries.',
    items: [
      nonveg('Butter Chicken', 450, 'Tandoori chicken in silky tomato-butter makhani gravy — the Punjabi icon.', { special: true }),
      nonveg('Kadhai Chicken', 450, 'Chicken with capsicum, onion and freshly pounded kadhai masala.'),
      nonveg('Chicken Do Pyaza', 450, 'Chicken cooked with onions two ways for a sweet, savoury depth.'),
      nonveg('Chicken Masala', 450, 'Bold, thick Punjabi masala hugging every piece.'),
      nonveg('Chicken Curry', 450, 'Homestyle chicken curry with a thin, spicy gravy — perfect with rice.'),
      nonveg('Egg Chicken Masala', 450, 'Chicken masala with boiled eggs for a double-protein feast.'),
      nonveg('Tawa Chicken', 349, 'Chicken cooked on the big tawa with onions, tomatoes and dhaba masala.'),
    ],
  },
  {
    id: 'biryani',
    name: 'Biryani',
    blurb: 'Layered, fragrant, dum-cooked.',
    items: [
      veg('Veg Biryani', 250, 'Fragrant basmati layered with spiced vegetables and fried onions.'),
      veg('Cheese Biryani', 250, 'Aromatic biryani rice studded with paneer cubes.'),
      veg('Plain Biryani', 200, 'Spiced, aromatic biryani rice on its own — pair with raita.'),
      nonveg('Chicken Biryani', 320, 'Long-grain basmati and masala chicken, dum-cooked together.', { serving: '4 pcs' }),
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    blurb: 'For every dal and curry that deserves it.',
    items: [
      veg('Plain Rice', 150, 'Steamed basmati, fluffy and simple.'),
      veg('Veg Pulao', 250, 'Basmati cooked with whole spices and garden vegetables.'),
      veg('Cheese Pulao', 250, 'Mildly spiced pulao with soft paneer cubes.'),
      nonveg('Egg Pulao', 270, 'Fragrant pulao with masala-tossed eggs.', { serving: '2 eggs' }),
      nonveg('Chicken Pulao', 350, 'Basmati cooked with chicken and whole spices.', { serving: '4 pcs' }),
    ],
  },
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    blurb: 'Smoky wok-tossed rice.',
    items: [
      veg('Veg Fried Rice', 250, 'Wok-tossed rice with crunchy vegetables and soy.'),
      veg('Ginger & Garlic Fried Rice', 258, 'Fried rice loaded with crisp ginger and toasted garlic.'),
      veg('Jeera Fried Rice', 200, 'Rice tossed with ghee-roasted cumin.'),
      nonveg('Egg Fried Rice', 250, 'Fried rice with scrambled egg and spring onion.'),
      nonveg('Chicken Fried Rice', 300, 'Wok-fried rice with tender chicken shreds.'),
    ],
  },
  {
    id: 'noodles',
    name: 'Noodles',
    blurb: 'Slurp-worthy highway chowmein.',
    items: [
      veg('Veg Noodles', 200, 'Classic street-style chowmein with crunchy veggies.'),
      veg('Hakka Noodles', 250, 'Thin noodles tossed hot with cabbage, carrots and soy.'),
      veg('Garlic Noodles', 250, 'Noodles in a buttery, punchy garlic toss.'),
      nonveg('Egg Noodles', 250, 'Chowmein tossed with scrambled eggs.'),
      nonveg('Chicken Noodles', 300, 'Hakka noodles with tender chicken strips.'),
    ],
  },
  {
    id: 'finger-food',
    name: 'Finger Food',
    blurb: 'Chai’s best friends.',
    items: [
      veg('French Fries', 250, 'Golden, crisp fries with a dusting of masala.'),
      veg('Bread Pakora', 80, 'Bread stuffed with spiced aloo, dipped in besan and fried crisp.'),
      veg('Paneer Pakora', 250, 'Paneer slices in spiced gram-flour batter, fried golden.'),
      veg('Mix Pakora', 250, 'Onion, potato and spinach fritters — monsoon in a plate.'),
      veg('Paneer Fingers', 280, 'Crumb-coated paneer batons, crunchy outside and soft inside.'),
      veg('Veg Cutlet', 96, 'Spiced vegetable patties, pan-crisped.'),
      veg('Cheese Cutlet', 120, 'Cutlets with a melty paneer-cheese centre.'),
      veg('Fresh Paneer', 180, 'Soft, fresh paneer slices with chaat masala and onion.'),
    ],
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    blurb: 'Quick bites for the road.',
    items: [
      veg('Cheese Grilled', 200, 'Grilled sandwich with a gooey cheese filling.'),
      veg('Cheese Plain', 220, 'Soft bread with cheese, cucumber and green chutney.'),
      veg('Veg Grilled', 220, 'Grilled to a crunch with spiced veggies and chutney.'),
      veg('Veg Plain', 200, 'Fresh vegetable sandwich with mint chutney.'),
      nonveg('Egg Grilled', 230, 'Grilled sandwich with masala egg.'),
      nonveg('Egg Plain', 250, 'Egg sandwich, soft and simple.'),
    ],
  },
  {
    id: 'maggi',
    name: 'Maggi',
    blurb: 'The hostel-to-highway legend.',
    items: [
      veg('Plain Maggi', 120, 'Steaming Maggi just the way you like it.'),
      nonveg('Egg Maggi', 180, 'Maggi tossed with masala egg.'),
      nonveg('Chicken Maggi', 200, 'Maggi loaded with spiced chicken.'),
    ],
  },
  {
    id: 'breads',
    name: 'Breads',
    blurb: 'Fresh from the tandoor and tawa.',
    items: [
      veg('Tawa Roti', 18, 'Soft whole-wheat roti puffed on the tawa.'),
      veg('Roti', 25, 'Tandoori roti, charred and hot.'),
      veg('Roti with Butter', 30, 'Tandoori roti brushed with melting butter.'),
      veg('Plain Naan', 40, 'Soft, pillowy naan from the clay oven.'),
      veg('Butter Naan', 60, 'Tandoor naan glistening with butter.'),
      veg('Churi Naan', 60, 'Flaky, crushed layered naan — crisp edges, soft centre.'),
      veg('Missi Roti', 60, 'Gram-flour roti with ajwain and onion, rustic and nutty.'),
      veg('Lachha Parantha', 60, 'Many-layered flaky parantha from the tandoor.'),
      veg('Butter Parantha', 50, 'Plain parantha roasted with butter.'),
      veg('Cheese Parantha', 150, 'Stuffed with melty cheese and green chilli.'),
      nonveg('Chicken Parantha & Gravy', 300, 'Keema-style chicken-stuffed parantha with a side of gravy.'),
    ],
  },
  {
    id: 'accompaniments',
    name: 'Accompaniments',
    blurb: 'The little things that complete the meal.',
    items: [
      veg('Plain Raita', 100, 'Cool, whisked curd with roasted cumin.'),
      veg('Mix Raita', 120, 'Curd with cucumber, onion and tomato.'),
      veg('Aloo Raita', 120, 'Curd with soft spiced potato cubes.'),
      veg('Boondi Raita', 120, 'Curd with crunchy boondi pearls.'),
      veg('Plain Curd', 84, 'Fresh homestyle dahi.'),
      veg('Green Salad', 89, 'Onion, cucumber, tomato, lemon and green chilli.'),
      veg('Kachumber Salad', 100, 'Finely chopped salad with lemon and chaat masala.'),
      veg('Papad', 50, 'Roasted or fried crisp papad.'),
      veg('Masala Papad', 100, 'Crisp papad heaped with onion, tomato and masala.'),
    ],
  },
  {
    id: 'soups',
    name: 'Soups',
    blurb: 'Warm-up bowls for cold highway nights.',
    items: [
      veg('Cream of Mushroom', 130, 'Silky, creamy mushroom soup.'),
      veg('Veg Hot & Sour', 130, 'Peppery, tangy and loaded with veggies.'),
      veg('Veg Sweet Corn', 120, 'Comforting sweet corn soup, lightly thickened.'),
      veg('Cream Tomato', 120, 'Classic tomato soup with a swirl of cream.'),
      veg('Veg Manchow', 60, 'Spicy, garlicky soup topped with crispy noodles.'),
      nonveg('Chicken Soup', 120, 'Light, soothing chicken broth with herbs.'),
      nonveg('Chicken Hot & Sour', 84, 'Tangy, peppery soup with chicken shreds.'),
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks',
    blurb: 'Kadak chai to tall glasses of lassi.',
    items: [
      veg('Tea', 24, 'Kadak dhaba chai boiled with ginger and elaichi.'),
      veg('Lemon Tea', 36, 'Light, zesty tea with fresh lemon.'),
      veg('Black Tea', 40, 'Strong, clean black tea.'),
      veg('Coffee', 50, 'Frothy, hot milky coffee.'),
      veg('Cold Coffee', 80, 'Chilled, creamy blended coffee.'),
      veg('Sweet Lassi', 84, 'Thick, chilled sweet lassi in a tall steel glass.'),
      veg('Salted Lassi', 84, 'Cooling salted lassi with roasted jeera.'),
      veg('Chocolate Lassi', 72, 'Creamy lassi blended with chocolate.'),
      veg('Mint Mojito', 100, 'Fresh mint, lime and soda — highway refresher.'),
    ],
  },
  {
    id: 'mini-meals',
    name: 'Mini Meals',
    blurb: 'A curry and its rotis, sorted.',
    items: [
      veg('Mushroom Butter Masala + Roti', 250, 'Buttery mushroom curry with hot rotis.'),
      veg('Mushroom Butter Masala + Butter Roti', 300, 'Mushroom butter masala with buttered rotis.'),
      veg('Paneer Tikka Butter Masala + Roti', 300, 'Smoky paneer tikka masala with rotis.'),
      veg('Paneer Tikka Butter Masala + 4 Butter Roti', 350, 'Paneer tikka masala with four buttered rotis.'),
      veg('Dal Makhani Tadka + Roti', 250, 'Creamy dal makhani with tandoori roti.'),
      veg('Dal Makhani Tadka + 4 Butter Roti', 260, 'Dal makhani with four buttered rotis.'),
      veg('Shahi Paneer + 2 Butter Roti', 300, 'Shahi paneer with two buttered rotis.'),
      veg('Shahi Paneer + 4 Butter Roti', 350, 'Shahi paneer with four buttered rotis.'),
      veg('Kadhai Paneer + 4 Roti', 350, 'Kadhai paneer with four tandoori rotis.'),
      veg('Kadhai Paneer + 4 Butter Roti', 350, 'Kadhai paneer with four buttered rotis.'),
    ],
  },
]

export const allItems: MenuItem[] = menu.flatMap((c) => c.items)
export const itemById = new Map(allItems.map((i) => [i.id, i]))
export const findItem = (name: string) => allItems.find((i) => i.name === name)

/** Dishes for the 3D signature carousel (names must match menu items). */
export const signatureDishes = [
  'Paneer Tikka',
  'Butter Chicken',
  'Dal Makhani Tadka',
  'Two Aloo Paratha + Curd + Achar + 1 Tea',
  'Indian Saini Thali',
  'Chilli Chicken',
] as const
