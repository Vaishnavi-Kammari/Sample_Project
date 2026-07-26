/**
 * FoodieExpress — Restaurant & Menu Data
 * File: js/data.js
 *
 * Contains all static restaurant and menu item data.
 * Import order: data.js must load BEFORE app.js
 */

const RESTAURANTS = [
  {
    id: 1,
    name: 'Paradise Biryani',
    emoji: '🍛',
    cuisine: 'Biryani · Mughlai · North Indian',
    tag: 'Popular',
    rating: 4.9,
    time: '25–35 min',
    delivery: 'Free Delivery',
    deliveryFree: true,
    category: 'biryani',
    menu: [
      {
        cat: 'Signature Biryani',
        items: [
          { name: 'Hyderabadi Dum Biryani',  desc: 'Slow-cooked with saffron, aromatic spices & tender chicken', emoji: '🍛', price: 349 },
          { name: 'Mutton Biryani',           desc: 'Tender mutton, basmati rice, caramelised onions',           emoji: '🍖', price: 429 },
          { name: 'Prawn Biryani',            desc: 'Juicy prawns, biryani masala, fresh mint',                  emoji: '🦐', price: 499 }
        ]
      },
      {
        cat: 'Starters',
        items: [
          { name: 'Chicken 65',   desc: 'Crispy fried chicken with chili & curry leaves',   emoji: '🍗', price: 199 },
          { name: 'Mirchi ka Salan', desc: 'Classic Hyderabadi curry accompaniment',         emoji: '🌶️', price: 89  },
          { name: 'Raita',        desc: 'Cool yoghurt with cucumber, cumin & coriander',    emoji: '🥣', price: 49  }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Domino's Pizza",
    emoji: '🍕',
    cuisine: 'Pizza · Italian · Fast Food',
    tag: 'Fast',
    rating: 4.5,
    time: '20–30 min',
    delivery: '₹29 delivery',
    deliveryFree: false,
    category: 'pizza',
    menu: [
      {
        cat: 'Pizzas',
        items: [
          { name: 'Margherita',       desc: 'Classic tomato base, mozzarella, fresh basil',          emoji: '🍕', price: 249 },
          { name: 'Pepperoni Feast',  desc: 'Double pepperoni, spicy jalapeño, ranch drizzle',        emoji: '🍕', price: 399 },
          { name: 'BBQ Chicken',      desc: 'Grilled chicken, smoky BBQ sauce, red onion',            emoji: '🍕', price: 379 }
        ]
      },
      {
        cat: 'Sides & Drinks',
        items: [
          { name: 'Garlic Breadsticks', desc: 'Buttery garlic twists with marinara dipping sauce', emoji: '🥖', price: 99  },
          { name: 'Choco Lava Cake',    desc: 'Warm molten chocolate cake, 2 pcs',                 emoji: '🎂', price: 89  },
          { name: 'Pepsi 500 ml',       desc: 'Chilled fizzy cola',                               emoji: '🥤', price: 60  }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "McDonald's",
    emoji: '🍔',
    cuisine: 'Burgers · American · Fast Food',
    tag: 'Trending',
    rating: 4.4,
    time: '15–25 min',
    delivery: 'Free Delivery',
    deliveryFree: true,
    category: 'burger',
    menu: [
      {
        cat: 'Burgers',
        items: [
          { name: 'McAloo Tikki',    desc: 'Crispy potato patty, fresh veggies, special sauce',   emoji: '🍔', price: 89  },
          { name: 'McSpicy Chicken', desc: 'Crispy spicy chicken, pepper mayo, slaw',              emoji: '🍔', price: 199 },
          { name: 'Double Beef',     desc: 'Two beef patties, cheese, pickles, mustard',           emoji: '🍔', price: 259 }
        ]
      },
      {
        cat: 'Fries & Drinks',
        items: [
          { name: 'French Fries (L)', desc: 'Golden, crispy, lightly salted',   emoji: '🍟', price: 99  },
          { name: 'Thick Shake',      desc: 'Chocolate / Strawberry / Vanilla', emoji: '🥤', price: 149 }
        ]
      }
    ]
  },
  {
    id: 4,
    name: 'Mainland China',
    emoji: '🍜',
    cuisine: 'Chinese · Pan-Asian · Noodles',
    tag: 'Top Rated',
    rating: 4.7,
    time: '35–45 min',
    delivery: '₹49 delivery',
    deliveryFree: false,
    category: 'chinese',
    menu: [
      {
        cat: 'Noodles & Rice',
        items: [
          { name: 'Hakka Noodles',       desc: 'Stir-fried egg noodles with seasonal veg',           emoji: '🍜', price: 199 },
          { name: 'Chicken Fried Rice',  desc: 'Wok-tossed rice with egg and chicken',               emoji: '🍚', price: 229 },
          { name: 'Schezwan Noodles',    desc: 'Spicy Szechuan sauce, spring onion, sesame',         emoji: '🌶️', price: 219 }
        ]
      },
      {
        cat: 'Dim Sum',
        items: [
          { name: 'Chicken Dumplings', desc: 'Steamed juicy dumplings with chilli soy dip',  emoji: '🥟', price: 249 },
          { name: 'Spring Rolls',      desc: 'Crispy rolls stuffed with veg & glass noodle', emoji: '🥢', price: 179 }
        ]
      }
    ]
  },
  {
    id: 5,
    name: 'Sweet Cravings',
    emoji: '🍰',
    cuisine: 'Desserts · Cakes · Ice Cream',
    tag: 'New',
    rating: 4.6,
    time: '20–30 min',
    delivery: 'Free Delivery',
    deliveryFree: true,
    category: 'dessert',
    menu: [
      {
        cat: 'Cakes & Bakes',
        items: [
          { name: 'Chocolate Lava Cake', desc: 'Warm cake with gooey molten chocolate center', emoji: '🎂', price: 189 },
          { name: 'Cheesecake Slice',    desc: 'NY style with strawberry compote',             emoji: '🍰', price: 149 },
          { name: 'Brownie Sundae',      desc: 'Fudgy brownie, vanilla ice cream, caramel',   emoji: '🍫', price: 199 }
        ]
      },
      {
        cat: 'Frozen Treats',
        items: [
          { name: 'Gelato Cup',     desc: '2 scoops — Pistachio, Mango or Chocolate', emoji: '🍨', price: 129 },
          { name: 'Waffle Cone',    desc: 'Crispy waffle with 3 scoops of your choice', emoji: '🍦', price: 159 }
        ]
      }
    ]
  },
  {
    id: 6,
    name: 'Dosa Corner',
    emoji: '🥘',
    cuisine: 'South Indian · Tiffin · Breakfast',
    tag: 'Value',
    rating: 4.8,
    time: '15–25 min',
    delivery: 'Free Delivery',
    deliveryFree: true,
    category: 'south',
    menu: [
      {
        cat: 'Dosas',
        items: [
          { name: 'Masala Dosa',      desc: 'Crispy dosa with spiced potato filling & chutneys', emoji: '🫓', price: 79 },
          { name: 'Onion Rava Dosa',  desc: 'Thin crispy semolina dosa with onion topping',       emoji: '🫓', price: 89 },
          { name: 'Pesarattu',        desc: 'Green moong dal crepe with ginger chutney',          emoji: '🥞', price: 69 }
        ]
      },
      {
        cat: 'Idli & More',
        items: [
          { name: 'Idli Sambar (3 pcs)', desc: 'Soft steamed idlis with sambar and 2 chutneys', emoji: '🍱', price: 59 },
          { name: 'Medu Vada (2 pcs)',   desc: 'Crispy lentil doughnuts with chutney & sambar', emoji: '🍩', price: 69 },
          { name: 'Upma',               desc: 'Semolina porridge with peanuts, curry leaves',   emoji: '🍲', price: 59 }
        ]
      }
    ]
  }
];
