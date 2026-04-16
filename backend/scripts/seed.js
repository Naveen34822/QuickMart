import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

const products = [
  // Dairy
  { name: 'Amul Milk', category: 'Dairy', price: 28, originalPrice: 30, image: '/images/Amul_Milk.jpeg', quantity: '500ml', tags: 'milk doodh amul dairy chai coffee nashta' },
  { name: 'Amul Butter', category: 'Dairy', price: 55, originalPrice: 60, image: '/images/Amul_Butter.jpeg', quantity: '100g', tags: 'butter makhan bread toast dairy' },
  { name: 'Paneer', category: 'Dairy', price: 75, originalPrice: 90, image: '/images/Amul_Paneer.jpeg', quantity: '200g', tags: 'paneer cheese dairy sabzi cooking' },
  { name: 'Dahi (Curd)', category: 'Dairy', price: 45, originalPrice: 50, image: '/images/Amul_Curd.jpeg', quantity: '400g', tags: 'dahi curd yogurt healthy raita dairy' },
  { name: 'Amul Cheese Slices', category: 'Dairy', price: 110, originalPrice: 125, image: '/images/Amul_Cheese.jpeg', quantity: '200g', tags: 'cheese dairy sandwich burger bread amul' },
  { name: 'Amul Gold Milk', category: 'Dairy', price: 32, originalPrice: 35, image: '/images/Amul_Gold_Milk.png', quantity: '500ml', tags: 'milk doodh amul gold dairy full cream' },
  { name: 'Nestle Yogurt', category: 'Dairy', price: 35, originalPrice: 40, image: '/images/Nestle_Classic.jpeg', quantity: '200g', tags: 'yogurt dahi nestle healthy dairy breakfast' },
  { name: 'Amul Cream', category: 'Dairy', price: 40, originalPrice: 45, image: '/images/Amul_Cream.jpeg', quantity: '200ml', tags: 'cream dairy amul cooking dessert' },
  { name: 'Lassi', category: 'Dairy', price: 30, originalPrice: 35, image: '/images/Amul_Lassi.jpeg', quantity: '200ml', tags: 'lassi drink dairy sweet summer refreshing' },
  { name: 'Whey Protein Milk', category: 'Dairy', price: 80, originalPrice: 95, image: '/images/Whey_Protein_Milk.jpeg', quantity: '500ml', tags: 'protein milk gym fitness healthy dairy' },

  // Fruits
  { name: 'Bananas', category: 'Fruits', price: 29, originalPrice: 40, image: '/images/Banana.jpeg', quantity: '6 pcs (~500g)', tags: 'banana kela fruit healthy breakfast tiffin' },
  { name: 'Red Apples', category: 'Fruits', price: 89, originalPrice: 120, image: '/images/Apple.jpeg', quantity: '4 pcs (~600g)', tags: 'apple seb fruit healthy kids tiffin' },
  { name: 'Mango', category: 'Fruits', price: 59, originalPrice: 80, image: '/images/Mango.jpeg', quantity: '2 pcs (~400g)', tags: 'mango aam fruit summer sweet' },
  { name: 'Oranges', category: 'Fruits', price: 69, originalPrice: 90, image: '/images/Orange.jpeg', quantity: '4 pcs (~600g)', tags: 'orange santra fruit vitamin healthy juice' },
  { name: 'Watermelon', category: 'Fruits', price: 49, originalPrice: 65, image: '/images/WaterMelon.jpeg', quantity: '1 pc (~1.5kg)', tags: 'watermelon tarbooz fruit summer hydrating' },
  { name: 'Grapes', category: 'Fruits', price: 60, originalPrice: 80, image: '/images/Grapes.jpeg', quantity: '500g', tags: 'grapes angoor fruit healthy snack sweet' },
  { name: 'Papaya', category: 'Fruits', price: 40, originalPrice: 55, image: '/images/Papaya.jpeg', quantity: '1 pc (~600g)', tags: 'papaya papita fruit healthy digestion' },
  { name: 'Strawberries', category: 'Fruits', price: 99, originalPrice: 130, image: '/images/Strawberry.jpeg', quantity: '250g', tags: 'strawberry fruit fresh healthy dessert smoothie' },
  { name: 'Pomegranate', category: 'Fruits', price: 79, originalPrice: 100, image: '/images/Pomegranate.jpeg', quantity: '2 pcs', tags: 'pomegranate anar fruit healthy juice iron' },
  { name: 'Pineapple', category: 'Fruits', price: 55, originalPrice: 70, image: '/images/PineApple.jpeg', quantity: '1 pc (~800g)', tags: 'pineapple ananas fruit tropical juice healthy' },
  { name: 'Guava', category: 'Fruits', price: 35, originalPrice: 45, image: '/images/Guava.jpeg', quantity: '4 pcs (~500g)', tags: 'guava amrood fruit healthy vitamin c' },
  { name: 'Kiwi', category: 'Fruits', price: 89, originalPrice: 110, image: '/images/Kiwi.jpeg', quantity: '4 pcs', tags: 'kiwi fruit healthy vitamin immunity exotic' },

  // Veggies
  { name: 'Tomatoes', category: 'Veggies', price: 25, originalPrice: 35, image: '/images/Tomato.jpeg', quantity: '500g', tags: 'tomato tamatar sabzi curry cooking' },
  { name: 'Onion', category: 'Veggies', price: 35, originalPrice: 45, image: '/images/Onion.jpeg', quantity: '1kg', tags: 'onion pyaz sabzi cooking essential' },
  { name: 'Potato', category: 'Veggies', price: 30, originalPrice: 40, image: '/images/Potato.jpeg', quantity: '1kg', tags: 'potato aloo sabzi fry tiffin' },
  { name: 'Spinach', category: 'Veggies', price: 20, originalPrice: 25, image: '/images/Spinach.jpeg', quantity: '250g', tags: 'spinach palak sabzi healthy iron green' },
  { name: 'Capsicum', category: 'Veggies', price: 40, originalPrice: 55, image: '/images/Capsicum.jpeg', quantity: '3 pcs (~300g)', tags: 'capsicum shimla mirch sabzi pizza salad' },
  { name: 'Cauliflower', category: 'Veggies', price: 35, originalPrice: 45, image: '/images/Cauliflower.jpeg', quantity: '1 pc (~500g)', tags: 'cauliflower gobhi sabzi aloo gobi healthy' },
  { name: 'Carrot', category: 'Veggies', price: 30, originalPrice: 40, image: '/images/carrot.jpeg', quantity: '500g', tags: 'carrot gajar sabzi salad healthy juice' },
  { name: 'Cucumber', category: 'Veggies', price: 20, originalPrice: 28, image: '/images/cucumber.jpeg', quantity: '2 pcs', tags: 'cucumber kheera salad healthy fresh cooling' },
  { name: 'Broccoli', category: 'Veggies', price: 55, originalPrice: 70, image: '/images/broccoli.jpeg', quantity: '1 pc (~400g)', tags: 'broccoli healthy diet green vegetable protein' },
  { name: 'Green Peas', category: 'Veggies', price: 40, originalPrice: 50, image: '/images/Green_peas.jpeg', quantity: '500g', tags: 'peas matar sabzi healthy green protein' },
  { name: 'Lady Finger', category: 'Veggies', price: 25, originalPrice: 32, image: '/images/Lady_Finger.jpeg', quantity: '250g', tags: 'ladyfinger bhindi sabzi healthy cooking' },
  { name: 'Garlic', category: 'Veggies', price: 30, originalPrice: 40, image: '/images/Garlic.jpeg', quantity: '100g', tags: 'garlic lehsun cooking seasoning essential healthy' },

  // Beverages
  { name: 'Tata Tea Gold', category: 'Beverages', price: 149, originalPrice: 170, image: '/images/Tata_Tea_Gold.jpeg', quantity: '250g', tags: 'tea chai tata subah morning nashta beverage' },
  { name: 'Nescafe Classic', category: 'Beverages', price: 220, originalPrice: 250, image: '/images/Nestle_Classic.jpeg', quantity: '100g', tags: 'coffee nescafe subah morning beverage instant' },
  { name: 'Tropicana Orange', category: 'Beverages', price: 99, originalPrice: 120, image: '/images/Tropicana_Orange.jpeg', quantity: '1L', tags: 'juice orange drink breakfast healthy tropicana' },
  { name: 'Sprite', category: 'Beverages', price: 40, originalPrice: 45, image: '/images/Sprite.jpeg', quantity: '750ml', tags: 'cold drink sprite soda party beverage refreshment' },
  { name: 'Red Bull', category: 'Beverages', price: 115, originalPrice: 125, image: '/images/Red_Bull.jpeg', quantity: '250ml can', tags: 'energy drink redbull can gym workout party' },
  { name: 'Coca Cola', category: 'Beverages', price: 40, originalPrice: 45, image: '/images/Coca_Cola.jpeg', quantity: '750ml', tags: 'cola coke cold drink party soda beverage' },
  { name: 'Minute Maid Nimbu Fresh', category: 'Beverages', price: 20, originalPrice: 25, image: '/images/Nimbu_fresh.jpeg', quantity: '400ml', tags: 'lemon nimbu juice drink refreshing summer beverage' },
  { name: 'Bisleri Water', category: 'Beverages', price: 20, originalPrice: 20, image: '/images/Bisleri_Water.jpeg', quantity: '1L', tags: 'water pani bisleri mineral packaged drinking' },
  { name: 'Frooti', category: 'Beverages', price: 20, originalPrice: 22, image: '/images/Frooti.jpeg', quantity: '200ml', tags: 'frooti mango drink juice kids sweet beverage' },
  { name: 'Masala Chai Premix', category: 'Beverages', price: 99, originalPrice: 120, image: '/images/Masala_Chai.jpeg', quantity: '200g', tags: 'chai masala tea premix subah morning adrak ginger' },
  { name: 'Green Tea', category: 'Beverages', price: 120, originalPrice: 140, image: '/images/Green_Tea.jpeg', quantity: '25 bags', tags: 'green tea healthy diet weight loss morning beverage' },
  { name: 'Horlicks', category: 'Beverages', price: 180, originalPrice: 210, image: '/images/Horlics.jpeg', quantity: '500g', tags: 'horlicks health drink milk kids nashta morning' },

  // Snacks
  { name: 'Lays Classic', category: 'Snacks', price: 20, originalPrice: 20, image: '/images/Lays.jpeg', quantity: '78g', tags: 'chips snack lays party office timepass' },
  { name: 'Kurkure Masala', category: 'Snacks', price: 20, originalPrice: 20, image: '/images/Kurkure.jpeg', quantity: '90g', tags: 'kurkure snack masala party craving timepass' },
  { name: 'Mixed Nuts', category: 'Snacks', price: 149, originalPrice: 180, image: '/images/Mixed_Nuts.jpeg', quantity: '200g', tags: 'nuts dry fruits healthy snack office diet' },
  { name: 'Dark Fantasy Cookies', category: 'Snacks', price: 45, originalPrice: 50, image: '/images/Dark_Fanatsy.jpeg', quantity: '100g', tags: 'cookies biscuit snack sweet tiffin kids' },
  { name: 'Maggi Noodles', category: 'Snacks', price: 68, originalPrice: 80, image: '/images/Maggi_Noodles.jpeg', quantity: '4 pack (280g)', tags: 'maggi noodles instant snack kids tiffin quick cooking' },
  { name: 'Parle G Biscuits', category: 'Snacks', price: 10, originalPrice: 10, image: '/images/Parle_G.jpeg', quantity: '100g', tags: 'parle g biscuit chai snack kids classic' },
  { name: 'Oreo Cookies', category: 'Snacks', price: 30, originalPrice: 35, image: '/images/Oreo_Cookies.jpeg', quantity: '120g', tags: 'oreo cookies chocolate snack kids sweet biscuit' },
  { name: 'Almonds', category: 'Snacks', price: 199, originalPrice: 240, image: '/images/Almonds.jpeg', quantity: '200g', tags: 'almonds badam dry fruit healthy snack brain' },
  { name: 'Popcorn', category: 'Snacks', price: 30, originalPrice: 35, image: '/images/PopCorn.jpeg', quantity: '50g', tags: 'popcorn snack movie party light timepass' },
  { name: 'Bhujia Sev', category: 'Snacks', price: 35, originalPrice: 40, image: '/images/Bujia_Sev.jpeg', quantity: '150g', tags: 'bhujia sev namkeen snack haldirams chai timepass' },
  { name: 'Digestive Biscuits', category: 'Snacks', price: 55, originalPrice: 65, image: '/images/Digestive_Biscuits.jpeg', quantity: '250g', tags: 'digestive biscuit healthy snack fiber tea' },
  { name: 'Cashews', category: 'Snacks', price: 220, originalPrice: 270, image: '/images/Cashews.jpeg', quantity: '200g', tags: 'cashew kaju dry fruit healthy snack rich' },

  // Bakery
  { name: 'Brown Bread', category: 'Bakery', price: 45, originalPrice: 50, image: '/images/Brown_Bread.jpeg', quantity: '400g', tags: 'bread brown wheat healthy breakfast nashta tiffin' },
  { name: 'Pav Buns', category: 'Bakery', price: 30, originalPrice: 35, image: '/images/Pav_Buns.jpeg', quantity: '6 buns', tags: 'pav bun bread nashta vada burger' },
  { name: 'Croissant', category: 'Bakery', price: 60, originalPrice: 75, image: '/images/Croissant.jpeg', quantity: '2 pcs', tags: 'croissant bakery breakfast nashta pastry snack' },
  { name: 'White Bread', category: 'Bakery', price: 35, originalPrice: 40, image: '/images/White_Bread.jpeg', quantity: '400g', tags: 'bread white sandwich toast breakfast nashta tiffin' },
  { name: 'Multigrain Bread', category: 'Bakery', price: 55, originalPrice: 65, image: '/images/Multigrain_Bread.jpeg', quantity: '400g', tags: 'bread multigrain healthy fiber breakfast diet' },
  { name: 'Muffins', category: 'Bakery', price: 80, originalPrice: 100, image: '/images/Muffins.jpeg', quantity: '4 pcs', tags: 'muffin bakery sweet snack breakfast cake kids' },
  { name: 'Rusk', category: 'Bakery', price: 35, originalPrice: 40, image: '/images/Rusk.jpeg', quantity: '200g', tags: 'rusk toast chai snack breakfast nashta crispy' },
  { name: 'Burger Buns', category: 'Bakery', price: 35, originalPrice: 40, image: '/images/Burger_Buns.jpeg', quantity: '4 pcs', tags: 'burger bun bread cooking homemade snack' },

  // Bags
  { name: 'Laptop Backpack 15.6"', category: 'Bags', price: 799, originalPrice: 1299, image: '/images/Laptop_Backpack.jpeg', quantity: 'Waterproof, Black', tags: 'laptop bag backpack college office travel computer macbook' },
  { name: 'Laptop Sleeve 14"', category: 'Bags', price: 349, originalPrice: 599, image: '/images/Laptop_Sleeve.jpeg', quantity: 'Grey, Neoprene', tags: 'laptop bag sleeve cover macbook 14 inch case protect' },
  { name: 'Office Tote Bag', category: 'Bags', price: 449, originalPrice: 699, image: '/images/Office_Tote_Bag.jpeg', quantity: 'Tan, Canvas', tags: 'bag tote office work carry laptop documents' },
  { name: 'School Backpack', category: 'Bags', price: 499, originalPrice: 799, image: '/images/School_Bagpack_30L.jpeg', quantity: 'Blue, 30L', tags: 'bag school backpack kids college books carry' },
  { name: 'Laptop Bag 13"', category: 'Bags', price: 299, originalPrice: 499, image: '/images/Laptop_Bag_Slim.jpeg', quantity: 'Black, Slim', tags: 'laptop bag 13 inch slim macbook air carry office' },
  { name: 'Travel Duffel Bag', category: 'Bags', price: 599, originalPrice: 999, image: '/images/Travel_Duffel_Bag_40L.jpeg', quantity: 'Black, 40L', tags: 'duffel bag travel gym weekend carry large' },
  { name: 'Sling Bag', category: 'Bags', price: 249, originalPrice: 399, image: '/images/Sling_Bag_Brown.jpeg', quantity: 'Brown, Casual', tags: 'sling bag casual outing daily use shoulder small' },
  { name: 'Laptop Trolley Bag', category: 'Bags', price: 1299, originalPrice: 2199, image: '/images/Trolley_Bag.jpeg', quantity: 'Black, Cabin Size', tags: 'trolley bag laptop travel cabin office professional' },

  // Kitchen
  { name: 'Tata Salt', category: 'Kitchen', price: 24, originalPrice: 26, image: '/images/Tata_Salt_1kg.jpeg', quantity: '1kg', tags: 'salt namak tata cooking essential kitchen daily' },
  { name: 'Fortune Sunflower Oil', category: 'Kitchen', price: 130, originalPrice: 150, image: '/images/Fortune_SunFlower.jpeg', quantity: '1L', tags: 'oil sunflower cooking fry sabzi kitchen fortune' },
  { name: 'Aashirvaad Atta', category: 'Kitchen', price: 260, originalPrice: 290, image: '/images/Aashirvaad_Atta.jpeg', quantity: '5kg', tags: 'atta wheat flour roti chapati cooking essential' },
  { name: 'India Gate Basmati Rice', category: 'Kitchen', price: 180, originalPrice: 210, image: '/images/India_Gate_Basmati_Rice_1kg.jpeg', quantity: '1kg', tags: 'rice basmati chawal cooking dal khana essential' },
  { name: 'Toor Dal', category: 'Kitchen', price: 120, originalPrice: 140, image: '/images/Toor_Dal.jpeg', quantity: '500g', tags: 'dal toor arhar lentil cooking healthy protein' },
  { name: 'MDH Garam Masala', category: 'Kitchen', price: 55, originalPrice: 65, image: '/images/MDH_Garam_Masala.jpeg', quantity: '100g', tags: 'masala garam spice cooking mdh sabzi flavor' },
  { name: 'Kissan Tomato Ketchup', category: 'Kitchen', price: 85, originalPrice: 99, image: '/images/Kissan_Tomato_Ketchup.jpeg', quantity: '500g', tags: 'ketchup tomato sauce kids snack burger sandwich' },
  { name: 'Everest Turmeric Powder', category: 'Kitchen', price: 40, originalPrice: 50, image: '/images/Everest_Turmeric_Powder_100gm.jpeg', quantity: '100g', tags: 'turmeric haldi spice cooking sabzi healthy' },
  { name: 'Sugar', category: 'Kitchen', price: 45, originalPrice: 50, image: '/images/Sugar.jpeg', quantity: '1kg', tags: 'sugar cheeni chai coffee cooking sweet essential' },
  { name: 'Olive Oil', category: 'Kitchen', price: 350, originalPrice: 420, image: '/images/Olive_Oil.jpeg', quantity: '500ml', tags: 'olive oil healthy cooking diet salad fitness' },

  // Personal Care
  { name: 'Dove Soap', category: 'Personal Care', price: 45, originalPrice: 55, image: '/images/Dove_Soap.jpeg', quantity: '100g', tags: 'soap bath dove moisturizing skin care daily' },
  { name: 'Colgate Toothpaste', category: 'Personal Care', price: 60, originalPrice: 70, image: '/images/Colgate_ToothPaste_200gm.jpeg', quantity: '200g', tags: 'toothpaste colgate dental hygiene teeth whitening' },
  { name: 'Head & Shoulders Shampoo', category: 'Personal Care', price: 180, originalPrice: 210, image: '/images/Head_&_Shoulders_Shampoo.jpeg', quantity: '340ml', tags: 'shampoo hair dandruff head shoulders care wash' },
  { name: 'Dettol Hand Wash', category: 'Personal Care', price: 85, originalPrice: 99, image: '/images/Dettol_Hand_Wash.jpg', quantity: '200ml', tags: 'handwash dettol hygiene clean bacteria soap' },
  { name: 'Nivea Face Wash', category: 'Personal Care', price: 120, originalPrice: 145, image: '/images/Nivea_Face_Wash.jpeg', quantity: '100ml', tags: 'facewash nivea skin care face clean daily' },
  { name: 'Gillette Razor', category: 'Personal Care', price: 150, originalPrice: 180, image: '/images/Gillette_Razor.jpeg', quantity: '1 pc + 2 blades', tags: 'razor gillette shave men grooming daily' },
  { name: 'Vaseline Lotion', category: 'Personal Care', price: 130, originalPrice: 155, image: '/images/Vaseline_Lotion.jpeg', quantity: '200ml', tags: 'lotion vaseline moisturizer skin body care winter' },
  { name: 'Parachute Coconut Oil', category: 'Personal Care', price: 95, originalPrice: 110, image: '/images/Parachute_Coconut_Oil.jpeg', quantity: '200ml', tags: 'coconut oil parachute hair care skin nourish' },
  { name: 'Oral B Toothbrush', category: 'Personal Care', price: 70, originalPrice: 85, image: '/images/Oral_B.png', quantity: '1 pc', tags: 'toothbrush oral b dental hygiene teeth clean' },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    await Product.deleteMany({});
    console.log('🗑️  Old products deleted');

    await Product.insertMany(products);
    console.log(`🌱 ${products.length} products seeded successfully!`);

    await mongoose.disconnect();
    console.log('🔌 MongoDB Disconnected');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDB();