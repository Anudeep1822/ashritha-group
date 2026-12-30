/* Supermarket content. Timings, products and prices are samples. */

/** One moment in the store day. `start` is minutes after midnight, India time. */
export type DayMoment = { start: number; time: string; title: string; text: string };

export const STORE_DAY: DayMoment[] = [
  { start: 5 * 60 + 30, time: "5:30 AM", title: "Harvest arrives", text: "Crates are opened and every item is checked by hand." },
  { start: 7 * 60, time: "7:00 AM", title: "Doors open", text: "Displays are dressed and the bakery counter is warm." },
  { start: 12 * 60, time: "12:00 PM", title: "Midday check", text: "Produce is turned, topped up and re-checked." },
  { start: 16 * 60, time: "4:00 PM", title: "Evening restock", text: "Fresh greens and dairy go out for the after-work rush." },
  { start: 20 * 60, time: "8:00 PM", title: "Last fresh round", text: "Anything past its best comes off the shelf." },
  { start: 22 * 60, time: "10:00 PM", title: "Doors close", text: "Floors are cleaned and the next morning is set up." },
];

/** Index of the store-day card that is happening now. */
export function currentDayMoment(minutes: number): number {
  let current = STORE_DAY.length - 1; // before 5:30 AM the store is still in "Doors close"
  STORE_DAY.forEach((moment, index) => {
    if (minutes >= moment.start) current = index;
  });
  return current;
}

export type Department = { name: string; shelves: readonly (readonly [item: string, note: string])[] };

export const DEPARTMENTS: Department[] = [
  {
    name: "Produce",
    shelves: [
      ["Tomatoes", "For curries and pappu"],
      ["Onions", "The base of most dishes"],
      ["Leafy greens", "Brought in each morning"],
      ["Seasonal fruit", "Mango, banana, citrus"],
      ["Coriander and mint", "Bunched fresh"],
      ["Root vegetables", "Potato, carrot, radish"],
    ],
  },
  {
    name: "Rice and pulses",
    shelves: [
      ["Sona masoori", "Everyday rice"],
      ["Basmati", "For biryani and pulao"],
      ["Toor dal", "For sambar and pappu"],
      ["Moong and urad", "For dosa and pesarattu"],
      ["Rajma and chana", "For weekend curries"],
      ["Millets", "Ragi, jowar, foxtail"],
    ],
  },
  {
    name: "Dairy",
    shelves: [
      ["Milk", "Chilled from dawn"],
      ["Curd", "Set daily"],
      ["Paneer", "Soft blocks"],
      ["Ghee", "For tempering and sweets"],
      ["Butter", "Salted and unsalted"],
      ["Buttermilk", "Spiced and plain"],
    ],
  },
  {
    name: "Cooking essentials",
    shelves: [
      ["Cold-pressed oils", "Groundnut, sesame"],
      ["Whole spices", "Mustard, cumin, pepper"],
      ["Ground masalas", "Milled in small lots"],
      ["Tamarind and jaggery", "For rasam and pulusu"],
      ["Salt and sugar", "Kitchen staples"],
      ["Pickles", "Avakaya, gongura"],
    ],
  },
  {
    name: "Snacks",
    shelves: [
      ["Namkeen", "Mixture, murukku"],
      ["Biscuits", "Familiar brands"],
      ["Dry fruits", "Almonds, cashew, dates"],
      ["Tea and coffee", "Leaf, dust and filter blends"],
      ["Bakery", "Bread and buns, baked daily"],
      ["Sweets", "Laddu and festive boxes"],
    ],
  },
  {
    name: "Home care",
    shelves: [
      ["Laundry", "Powders and liquids"],
      ["Dishwash", "Bars, gels, scrubbers"],
      ["Floor care", "Cleaners and mops"],
      ["Paper goods", "Tissue and rolls"],
      ["Pooja needs", "Lamps, wicks, incense"],
      ["Kitchenware", "Steel, storage, lunch boxes"],
    ],
  },
];

export const DEFAULT_DEPARTMENT = DEPARTMENTS[0].name;

/** `id` is what the cart remembers, so keep it the same once a product is live. Price is in rupees. */
export type Product = { id: string; name: string; department: string; unit: string; price: number };

export const PRODUCTS: Product[] = [
  { id: "tomatoes", name: "Tomatoes", department: "Produce", unit: "1 kg", price: 32 },
  { id: "onions", name: "Onions", department: "Produce", unit: "1 kg", price: 38 },
  { id: "bananas", name: "Bananas", department: "Produce", unit: "1 dozen", price: 60 },
  { id: "coriander", name: "Coriander", department: "Produce", unit: "1 bunch", price: 15 },
  { id: "sona-masoori-rice", name: "Sona masoori rice", department: "Rice and pulses", unit: "5 kg", price: 340 },
  { id: "toor-dal", name: "Toor dal", department: "Rice and pulses", unit: "1 kg", price: 165 },
  { id: "milk", name: "Milk", department: "Dairy", unit: "1 litre", price: 64 },
  { id: "curd", name: "Curd", department: "Dairy", unit: "500 g", price: 40 },
  { id: "paneer", name: "Paneer", department: "Dairy", unit: "200 g", price: 95 },
  { id: "groundnut-oil", name: "Groundnut oil", department: "Cooking essentials", unit: "1 litre", price: 190 },
  { id: "sambar-powder", name: "Sambar powder", department: "Cooking essentials", unit: "200 g", price: 85 },
  { id: "filter-coffee", name: "Filter coffee", department: "Snacks", unit: "250 g", price: 160 },
  { id: "murukku", name: "Murukku", department: "Snacks", unit: "200 g", price: 70 },
  { id: "dishwash-gel", name: "Dishwash gel", department: "Home care", unit: "500 ml", price: 110 },
];

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product]),
);

/** A dish for the quick basket. Amounts are for 4 people. */
export type Dish = {
  name: string;
  note: string;
  items: readonly (readonly [name: string, amount: number, unit: string])[];
};

export const DISHES: Dish[] = [
  {
    name: "Tomato pappu",
    note: "Toor dal cooked soft with ripe tomatoes and a hot tempering.",
    items: [
      ["Toor dal", 200, "g"],
      ["Tomatoes", 400, "g"],
      ["Onion", 1, "pc"],
      ["Green chillies", 4, "pc"],
      ["Tamarind", 20, "g"],
      ["Ghee", 2, "tbsp"],
      ["Mustard and cumin", 2, "tsp"],
      ["Curry leaves", 1, "sprig"],
      ["Rice", 400, "g"],
    ],
  },
  {
    name: "Lemon rice",
    note: "Bright, quick and good for lunch boxes.",
    items: [
      ["Rice", 400, "g"],
      ["Lemons", 3, "pc"],
      ["Peanuts", 60, "g"],
      ["Chana dal", 20, "g"],
      ["Green chillies", 4, "pc"],
      ["Turmeric", 1, "tsp"],
      ["Groundnut oil", 3, "tbsp"],
      ["Curry leaves", 2, "sprig"],
    ],
  },
  {
    name: "Vegetable biryani",
    note: "A one-pot Sunday meal with raita on the side.",
    items: [
      ["Basmati rice", 500, "g"],
      ["Mixed vegetables", 600, "g"],
      ["Onions", 3, "pc"],
      ["Curd", 250, "g"],
      ["Biryani masala", 30, "g"],
      ["Mint and coriander", 1, "bunch"],
      ["Ghee", 3, "tbsp"],
      ["Whole spices", 15, "g"],
    ],
  },
  {
    name: "Sambar and idli",
    note: "A steady breakfast for the whole house.",
    items: [
      ["Idli rava", 300, "g"],
      ["Urad dal", 150, "g"],
      ["Toor dal", 150, "g"],
      ["Drumstick and vegetables", 400, "g"],
      ["Sambar powder", 30, "g"],
      ["Tamarind", 25, "g"],
      ["Coconut", 1, "pc"],
      ["Curry leaves", 2, "sprig"],
    ],
  },
];

/** Scale one ingredient from 4 people to `people`, rounded the way a shopper would buy it. */
export function scaleIngredient(amount: number, unit: string, people: number): string {
  let value = (amount * people) / 4;
  value = unit === "g" ? Math.ceil(value / 10) * 10 : Math.max(1, Math.ceil(value * 2) / 2);
  return unit === "g" && value >= 1000 ? `${value / 1000} kg` : `${value} ${unit}`;
}
