import type { Centre, DiningHall, Meal, Order, OrderStatus } from '../types/domain';
import { addDaysLocalISO } from '../utils/date';

export const SEED_CENTRES: Centre[] = [
  {
    id: 'ctr-sabarimala',
    name: 'Sabarimala Sannidhanam',
    district: 'Pathanamthitta',
    description: 'Main hill shrine annadanam & pilgrim dining complex.',
  },
  {
    id: 'ctr-pamba',
    name: 'Pamba',
    district: 'Pathanamthitta',
    description: 'Riverbank base transit dining halls for pilgrims.',
  },
  {
    id: 'ctr-nilakkal',
    name: 'Nilakkal',
    district: 'Pathanamthitta',
    description: 'Primary parking & pilgrim base camp dining facilities.',
  },
];

export const SEED_DINING_HALLS: DiningHall[] = [
  {
    id: 'hall-sab-1',
    centreId: 'ctr-sabarimala',
    name: 'Malikappuram Annadanam Mandapam',
    location: 'North of Malikappuram Shrine',
    capacity: 1200,
  },
  {
    id: 'hall-sab-2',
    centreId: 'ctr-sabarimala',
    name: 'Valiya Nadappanthal Hall',
    location: 'Near Upper Thirumuttam',
    capacity: 800,
  },
  {
    id: 'hall-sab-3',
    centreId: 'ctr-sabarimala',
    name: 'Sannidhanam East Dining Hall',
    location: 'East Nada, Ground Level',
    capacity: 500,
  },
  {
    id: 'hall-pam-1',
    centreId: 'ctr-pamba',
    name: 'Pamba Ganapathy Annadanam Hall',
    location: 'Adjacent to Pamba Ganapathy Temple',
    capacity: 900,
  },
  {
    id: 'hall-pam-2',
    centreId: 'ctr-pamba',
    name: 'Triveni Pilgrim Dining Hall',
    location: 'Near Triveni Bridge Walkway',
    capacity: 600,
  },
  {
    id: 'hall-nil-1',
    centreId: 'ctr-nilakkal',
    name: 'Nilakkal Base Camp Hall A',
    location: 'Sector 2, Main Bus Stand',
    capacity: 1000,
  },
  {
    id: 'hall-nil-2',
    centreId: 'ctr-nilakkal',
    name: 'Nilakkal Family Dining Hall',
    location: 'Near Nilakkal Mahadeva Temple',
    capacity: 450,
  },
];

export const SEED_MEALS: Meal[] = [
  // Sabarimala Sannidhanam — 10 vegetarian meal types (2 inactive)
  {
    id: 'meal-sab-1',
    centreId: 'ctr-sabarimala',
    name: 'Breakfast',
    category: 'Breakfast',
    description: 'Steamed idli, dosa, sambar, coconut chutney, and warm tulasi tea.',
    servingWindow: '6:30 AM – 10:00 AM',
    price: 40,
    active: true,
  },
  {
    id: 'meal-sab-2',
    centreId: 'ctr-sabarimala',
    name: 'Veg Lunch Thali',
    category: 'Lunch',
    description: 'Matta rice, sambar, avial, thoran, pulissery, pickle, and papadam.',
    servingWindow: '12:00 PM – 3:00 PM',
    price: 60,
    active: true,
  },
  {
    id: 'meal-sab-3',
    centreId: 'ctr-sabarimala',
    name: 'Evening Kanji & Payar',
    category: 'Evening',
    description: 'Traditional warm rice gruel served with green gram curry and pickle.',
    servingWindow: '4:30 PM – 6:30 PM',
    price: 35,
    active: true,
  },
  {
    id: 'meal-sab-4',
    centreId: 'ctr-sabarimala',
    name: 'Temple Veg Dinner',
    category: 'Dinner',
    description: 'Soft chapathi, veg kurma, steamed rice, rasam, and buttermilk.',
    servingWindow: '7:00 PM – 10:00 PM',
    price: 55,
    active: true,
  },
  {
    id: 'meal-sab-5',
    centreId: 'ctr-sabarimala',
    name: 'Appam & Stew Breakfast',
    category: 'Breakfast',
    description: 'Fluffy fermented rice appam paired with mild coconut vegetable stew.',
    servingWindow: '6:30 AM – 9:30 AM',
    price: 50,
    active: true,
  },
  {
    id: 'meal-sab-6',
    centreId: 'ctr-sabarimala',
    name: 'Curd Rice Combo',
    category: 'Lunch',
    description: 'Cooling tempered curd rice served with mango pickle and moru mulaku.',
    servingWindow: '12:00 PM – 3:30 PM',
    price: 45,
    active: true,
  },
  {
    id: 'meal-sab-7',
    centreId: 'ctr-sabarimala',
    name: 'Puttu & Kadala Curry',
    category: 'Breakfast',
    description: 'Steamed red rice puttu layered with coconut and spiced black chickpea curry.',
    servingWindow: '6:30 AM – 10:00 AM',
    price: 45,
    active: true,
  },
  {
    id: 'meal-sab-8',
    centreId: 'ctr-sabarimala',
    name: 'Sadhya Special Meal',
    category: 'Lunch',
    description: 'Festive banana-leaf vegetarian sadhya with ada pradhaman payasam.',
    servingWindow: '12:30 PM – 2:30 PM',
    price: 120,
    active: true,
  },
  {
    id: 'meal-sab-9',
    centreId: 'ctr-sabarimala',
    name: 'Festival Pongal Bowl',
    category: 'Prasadam',
    description: 'Seasonal sweet jaggery pongal offered only on Makaravilakku day.',
    servingWindow: 'Seasonal',
    price: 50,
    active: false,
  },
  {
    id: 'meal-sab-10',
    centreId: 'ctr-sabarimala',
    name: 'Late Night Upma',
    category: 'Dinner',
    description: 'Currently paused pending kitchen maintenance.',
    servingWindow: '10:00 PM – 11:00 PM',
    price: 30,
    active: false,
  },

  // Pamba — 9 vegetarian meal types (1 inactive)
  {
    id: 'meal-pam-1',
    centreId: 'ctr-pamba',
    name: 'Breakfast',
    category: 'Breakfast',
    description: 'Idli, vada, hot sambar, chutney, and ginger coffee.',
    servingWindow: '6:00 AM – 9:30 AM',
    price: 40,
    active: true,
  },
  {
    id: 'meal-pam-2',
    centreId: 'ctr-pamba',
    name: 'Veg Lunch Thali',
    category: 'Lunch',
    description: 'Wholesome Kerala rice meal with sambar, thoran, pachadi, and rasam.',
    servingWindow: '12:00 PM – 3:00 PM',
    price: 60,
    active: true,
  },
  {
    id: 'meal-pam-3',
    centreId: 'ctr-pamba',
    name: 'Pamba Kanji Meal',
    category: 'Evening',
    description: 'Light nourishing rice kanji with payar thoran and chammanthi.',
    servingWindow: '4:00 PM – 6:30 PM',
    price: 35,
    active: true,
  },
  {
    id: 'meal-pam-4',
    centreId: 'ctr-pamba',
    name: 'Chapathi Veg Dinner',
    category: 'Dinner',
    description: 'Three whole-wheat chapathis with mixed vegetable masala and dal.',
    servingWindow: '7:00 PM – 9:30 PM',
    price: 55,
    active: true,
  },
  {
    id: 'meal-pam-5',
    centreId: 'ctr-pamba',
    name: 'Ghee Pongal Breakfast',
    category: 'Breakfast',
    description: 'Pepper-cumin ven pongal with coconut chutney and sambar.',
    servingWindow: '6:00 AM – 9:00 AM',
    price: 45,
    active: true,
  },
  {
    id: 'meal-pam-6',
    centreId: 'ctr-pamba',
    name: 'Lemon Rice Pack',
    category: 'Lunch',
    description: 'Travel-friendly tangy lemon rice with roasted peanuts and pickle.',
    servingWindow: '11:30 AM – 4:00 PM',
    price: 40,
    active: true,
  },
  {
    id: 'meal-pam-7',
    centreId: 'ctr-pamba',
    name: 'Idiyappam & Kurma',
    category: 'Dinner',
    description: 'Steamed string hoppers with spiced vegetable coconut kurma.',
    servingWindow: '6:30 PM – 9:30 PM',
    price: 50,
    active: true,
  },
  {
    id: 'meal-pam-8',
    centreId: 'ctr-pamba',
    name: 'Tulasi Milk & Aval',
    category: 'Evening',
    description: 'Sweetened flattened rice mixed with jaggery, banana, and warm milk.',
    servingWindow: '4:00 PM – 6:00 PM',
    price: 30,
    active: true,
  },
  {
    id: 'meal-pam-9',
    centreId: 'ctr-pamba',
    name: 'Monsoon Herbal Soup',
    category: 'Evening',
    description: 'Discontinued outside monsoon season.',
    servingWindow: 'Seasonal',
    price: 25,
    active: false,
  },

  // Nilakkal — 8 vegetarian meal types (1 inactive)
  {
    id: 'meal-nil-1',
    centreId: 'ctr-nilakkal',
    name: 'Breakfast',
    category: 'Breakfast',
    description: 'Masala dosa or idli set with sambar, chutney, and hot tea.',
    servingWindow: '5:30 AM – 10:00 AM',
    price: 40,
    active: true,
  },
  {
    id: 'meal-nil-2',
    centreId: 'ctr-nilakkal',
    name: 'Veg Lunch Thali',
    category: 'Lunch',
    description: 'Steamed rice, sambar, olan, cabbage thoran, pickle, and papadam.',
    servingWindow: '12:00 PM – 3:30 PM',
    price: 60,
    active: true,
  },
  {
    id: 'meal-nil-3',
    centreId: 'ctr-nilakkal',
    name: 'Poori Masala',
    category: 'Breakfast',
    description: 'Three puffed wheat pooris served with mild potato-onion masala.',
    servingWindow: '6:30 AM – 10:00 AM',
    price: 50,
    active: true,
  },
  {
    id: 'meal-nil-4',
    centreId: 'ctr-nilakkal',
    name: 'Bisi Bele Bath',
    category: 'Lunch',
    description: 'Aromatic spiced rice-lentil bowl topped with ghee and boondi.',
    servingWindow: '12:00 PM – 3:00 PM',
    price: 55,
    active: true,
  },
  {
    id: 'meal-nil-5',
    centreId: 'ctr-nilakkal',
    name: 'Ragi Kanji Evening',
    category: 'Evening',
    description: 'Warm finger-millet porridge served with green gram and pickle.',
    servingWindow: '4:00 PM – 6:30 PM',
    price: 30,
    active: true,
  },
  {
    id: 'meal-nil-6',
    centreId: 'ctr-nilakkal',
    name: 'Night Dosa Combo',
    category: 'Dinner',
    description: 'Two crisp roast dosas with tomato chutney and piping hot sambar.',
    servingWindow: '7:00 PM – 10:30 PM',
    price: 50,
    active: true,
  },
  {
    id: 'meal-nil-7',
    centreId: 'ctr-nilakkal',
    name: 'Chapathi Dal Dinner',
    category: 'Dinner',
    description: 'Three soft chapathis, yellow dal tadka, and fresh cucumber salad.',
    servingWindow: '7:00 PM – 10:30 PM',
    price: 55,
    active: true,
  },
  {
    id: 'meal-nil-8',
    centreId: 'ctr-nilakkal',
    name: 'Special Onam Sadhya',
    category: 'Prasadam',
    description: 'Available only during Onam festival week.',
    servingWindow: 'Seasonal',
    price: 150,
    active: false,
  },
];

const PILGRIM_NAMES = [
  'Aravind Nair',
  'Lakshmi Menon',
  'Subramanian Iyer',
  'Meera Krishnan',
  'Rajeshwari Pillai',
  'Suresh Kumar',
  'Ananya Varma',
  'Prakash Namboodiri',
  'Divya Chandran',
  'Karthik Raj',
  'Padma Venugopal',
  'Vigneshwaran R',
  'Sreelakshmi S',
  'Harikumar G',
  'Nithya Balan',
  'Gopalakrishnan K',
  'Deepa Mohan',
  'Manoj Kurup',
  'Revathi Suresh',
  'Balachandran T',
];

const PHONE_POOL = [
  '9847012345',
  '9447123456',
  '9745234567',
  '9895345678',
  '9946456789',
  '8547567890',
  '9495678901',
  '9633789012',
  '9846890123',
  '9446901234',
  '9747011223',
  '9847122334',
  '9048233445',
  '8129344556',
  '7012455667',
  '9567566778',
  '9496677889',
  '9895788990',
  '9447899001',
  '9745900112',
];

export function buildSeedOrders(): Order[] {
  const orders: Order[] = [];
  const totalOrders = 52;

  for (let i = 0; i < totalOrders; i += 1) {
    const centre = SEED_CENTRES[i % SEED_CENTRES.length];
    const halls = SEED_DINING_HALLS.filter((h) => h.centreId === centre.id);
    const hall = halls[i % halls.length];
    const activeMeals = SEED_MEALS.filter((m) => m.centreId === centre.id && m.active);

    const primaryMeal = activeMeals[i % activeMeals.length];
    const primaryQty = (i % 3) + 1;
    const items = [
      {
        mealId: primaryMeal.id,
        mealName: primaryMeal.name,
        unitPrice: primaryMeal.price,
        quantity: primaryQty,
        lineTotal: primaryMeal.price * primaryQty,
      },
    ];

    if (i % 2 === 0 && activeMeals.length > 1) {
      const secondaryMeal = activeMeals[(i + 2) % activeMeals.length];
      if (secondaryMeal.id !== primaryMeal.id) {
        const secondaryQty = (i % 2) + 1;
        items.push({
          mealId: secondaryMeal.id,
          mealName: secondaryMeal.name,
          unitPrice: secondaryMeal.price,
          quantity: secondaryQty,
          lineTotal: secondaryMeal.price * secondaryQty,
        });
      }
    }

    const totalAmount = items.reduce((sum, item) => sum + item.lineTotal, 0);
    // Spread dates from -5 days to +7 days relative to today (IST local)
    const dayOffset = (i % 13) - 5;
    const mealDate = addDaysLocalISO(dayOffset);
    const status: OrderStatus = i % 6 === 4 ? 'CANCELLED' : 'CONFIRMED';
    const seq = String(i + 1).padStart(4, '0');
    const createdAt = new Date(Date.now() - (totalOrders - i) * 3600_000).toISOString();

    orders.push({
      id: `ord-seed-${seq}`,
      orderNumber: `TDB-2026-${seq}`,
      centreId: centre.id,
      centreName: centre.name,
      diningHallId: hall.id,
      diningHallName: hall.name,
      pilgrimName: PILGRIM_NAMES[i % PILGRIM_NAMES.length],
      phone: PHONE_POOL[i % PHONE_POOL.length],
      mealDate,
      items,
      totalAmount,
      status,
      createdAt,
    });
  }

  // Newest orders first
  return orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
