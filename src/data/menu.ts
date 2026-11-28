import type { MenuCategory } from "../types/menu";

export const menu: MenuCategory[] = [
  {
    id: "01",
    slug: "hot-beverages",
    name: "Hot Beverages",
    items: [
      {
        id: "hot-01",
        name: "Smoked Cinnamon Latte",
        description:
          "Double espresso blended with velvety steamed milk, house-made cinnamon syrup and toasted star anise.",
        price: 190,
      },
      {
        id: "hot-02",
        name: "Salted Toffee Macchiato",
        description:
          "Rich espresso layered with textured milk, salted toffee crunch and a buttery caramel drizzle.",
        price: 210,
      },
      {
        id: "hot-03",
        name: "Classic Cappuccino",
        description:
          "Bold espresso balanced with steamed milk and a delicate layer of velvety foam.",
        price: 180,
      },
      {
        id: "hot-04",
        name: "Café Latte",
        description:
          "Smooth double espresso with creamy steamed milk and a light microfoam finish.",
        price: 190,
      },
      {
        id: "hot-05",
        name: "Belgian Café Mocha",
        description:
          "Dark Belgian chocolate blended with espresso and steamed milk, topped with cocoa dust.",
        price: 230,
      },
      {
        id: "hot-06",
        name: "Vanilla Bean Flat White",
        description:
          "Double ristretto with silky microfoam and natural vanilla bean sweetness.",
        price: 210,
      },
      {
        id: "hot-07",
        name: "Hazelnut Praline Latte",
        description:
          "Espresso and steamed milk infused with roasted hazelnut and praline syrup.",
        price: 230,
      },
      {
        id: "hot-08",
        name: "Spanish Latte",
        description:
          "Rich espresso combined with condensed milk and smooth steamed milk.",
        price: 220,
      },
      {
        id: "hot-09",
        name: "Caramel Cortado",
        description:
          "Equal parts espresso and warm milk, finished with a delicate caramel note.",
        price: 180,
      },
      {
        id: "hot-10",
        name: "Classic Americano",
        description:
          "A double shot of espresso softened with hot water for a clean, bold finish.",
        price: 150,
      },
    ],
  },

  {
    id: "02",
    slug: "cold-beverages",
    name: "Cold Beverages",
    items: [
      {
        id: "cold-01",
        name: "Coconut Foam Cold Brew",
        description:
          "Slow-drip single-origin cold brew topped with a cloud of chilled coconut milk foam.",
        price: 240,
      },
      {
        id: "cold-02",
        name: "Citrus Espresso Tonic",
        description:
          "Chilled espresso floating over sparkling tonic water, infused with fresh blood orange extract.",
        price: 220,
      },
      {
        id: "cold-03",
        name: "Iced Spanish Latte",
        description:
          "Double espresso shaken with chilled milk and condensed milk, served over ice.",
        price: 210,
      },
      {
        id: "cold-04",
        name: "Salted Caramel Cold Coffee",
        description:
          "Blended cold coffee with salted caramel, creamy milk and a soft foam finish.",
        price: 230,
      },
      {
        id: "cold-05",
        name: "Vanilla Cream Cold Brew",
        description:
          "Slow-steeped coffee topped with smooth vanilla-infused cream.",
        price: 240,
      },
      {
        id: "cold-06",
        name: "Mocha Frappe",
        description:
          "Espresso blended with Belgian chocolate, milk and crushed ice.",
        price: 250,
      },
      {
        id: "cold-07",
        name: "Brown Sugar Iced Latte",
        description:
          "Chilled espresso and milk sweetened with caramelised brown sugar syrup.",
        price: 220,
      },
      {
        id: "cold-08",
        name: "Iced Hazelnut Latte",
        description:
          "Espresso, chilled milk and roasted hazelnut syrup served over ice.",
        price: 230,
      },
      {
        id: "cold-09",
        name: "Coffee Affogato",
        description:
          "Creamy vanilla ice cream finished with a freshly pulled espresso shot.",
        price: 210,
      },
      {
        id: "cold-10",
        name: "Classic Iced Americano",
        description:
          "Bold espresso poured over chilled water and ice for a crisp, refreshing finish.",
        price: 160,
      },
    ],
  },

  {
    id: "03",
    slug: "non-coffee",
    name: "Non-Coffee",
    items: [
      {
        id: "non-01",
        name: "Dark Chocolate & Sea Salt",
        description:
          "70% dark Belgian cocoa whisked with steamed whole milk, finished with sea salt and organic whipped cream.",
        price: 210,
      },
      {
        id: "non-02",
        name: "Uji Matcha Oat Latte",
        description:
          "Ceremonial-grade Japanese Uji matcha whisked smoothly with creamy, unsweetened oat milk.",
        price: 230,
      },
      {
        id: "non-03",
        name: "Classic Hot Chocolate",
        description:
          "Rich melted chocolate blended with steamed milk and finished with a dusting of cocoa.",
        price: 190,
      },
      {
        id: "non-04",
        name: "Rose Vanilla Milk",
        description:
          "Chilled milk infused with delicate rose syrup and natural vanilla, topped with rose petals.",
        price: 180,
      },
      {
        id: "non-05",
        name: "Golden Turmeric Latte",
        description:
          "Warm milk infused with turmeric, cinnamon, ginger and a touch of honey.",
        price: 190,
      },
      {
        id: "non-06",
        name: "Belgian Chocolate Frappe",
        description:
          "Dark chocolate blended with chilled milk and ice, topped with chocolate cream.",
        price: 240,
      },
      {
        id: "non-07",
        name: "Strawberry Milkshake",
        description:
          "Fresh strawberries blended with creamy milk and a scoop of vanilla ice cream.",
        price: 220,
      },
      {
        id: "non-08",
        name: "Mango Cream Cooler",
        description:
          "Ripe mango pulp blended with chilled milk and a hint of cardamom.",
        price: 210,
      },
      {
        id: "non-09",
        name: "Blueberry Iced Tea",
        description:
          "Refreshing brewed tea infused with blueberry, citrus and a hint of sweetness.",
        price: 180,
      },
      {
        id: "non-10",
        name: "Peach Blossom Iced Tea",
        description:
          "Delicate peach-infused tea served chilled with fresh lemon and mint.",
        price: 180,
      },
    ],
  },

  {
    id: "04",
    slug: "sandwiches-burgers",
    name: "Sandwiches & Burgers",
    items: [
      {
        id: "sandwich-01",
        name: "Classic Grilled Cheese",
        description:
          "Golden sourdough layered with melted cheddar and mozzarella, grilled until crisp and buttery.",
        price: 240,
      },
      {
        id: "sandwich-02",
        name: "Pesto Veg Sandwich",
        description:
          "Toasted multigrain bread filled with basil pesto, grilled vegetables and melted cheese.",
        price: 260,
      },
      {
        id: "sandwich-03",
        name: "Mushroom Melt",
        description:
          "Sautéed mushrooms, caramelised onions and melted cheese tucked between toasted sourdough slices.",
        price: 280,
      },
      {
        id: "sandwich-04",
        name: "Crispy Chicken Burger",
        description:
          "Golden fried chicken fillet layered with crunchy slaw, lettuce and house-made creamy sauce.",
        price: 320,
      },
      {
        id: "sandwich-05",
        name: "Classic Veg Burger",
        description:
          "House-made vegetable patty with fresh lettuce, tomatoes and signature burger sauce.",
        price: 250,
      },
      {
        id: "sandwich-06",
        name: "Avocado Garden Sandwich",
        description:
          "Creamy avocado, cucumber, fresh greens and herbed cream cheese on toasted multigrain bread.",
        price: 290,
      },
      {
        id: "sandwich-07",
        name: "BBQ Chicken Sandwich",
        description:
          "Smoky barbecue chicken, caramelised onions and cheddar layered between toasted bread.",
        price: 310,
      },
      {
        id: "sandwich-08",
        name: "Peri Peri Paneer Burger",
        description:
          "Spiced grilled paneer, crisp lettuce and peri peri mayo served in a toasted brioche bun.",
        price: 290,
      },
      {
        id: "sandwich-09",
        name: "Garlic Bread",
        description:
          "Toasted sourdough brushed with garlic butter, herbs and a touch of parmesan.",
        price: 180,
      },
      {
        id: "sandwich-10",
        name: "Tomato Basil Bruschetta",
        description:
          "Crisp toasted baguette topped with fresh tomatoes, basil, olive oil and cracked pepper.",
        price: 230,
      },
    ],
  },

  {
    id: "05",
    slug: "pasta-mains",
    name: "Pasta & Mains",
    items: [
      {
        id: "pasta-01",
        name: "Alfredo Pasta",
        description:
          "Silky fettuccine tossed in a rich parmesan cream sauce, finished with cracked black pepper and fresh parsley.",
        price: 290,
      },
      {
        id: "pasta-02",
        name: "Arrabbiata Pasta",
        description:
          "Penne coated in a bold tomato sauce with garlic, chili flakes, fresh basil and olive oil.",
        price: 270,
      },
      {
        id: "pasta-03",
        name: "Pesto Pasta",
        description:
          "Pasta tossed in house-made basil pesto with parmesan, toasted pine nuts and a drizzle of olive oil.",
        price: 310,
      },
      {
        id: "pasta-04",
        name: "Pink Sauce Pasta",
        description:
          "A comforting blend of creamy white sauce and tangy tomato sauce, finished with herbs and parmesan.",
        price: 300,
      },
      {
        id: "pasta-05",
        name: "Mac & Cheese",
        description:
          "Tender macaroni folded into a velvety three-cheese sauce, baked until golden and bubbling.",
        price: 280,
      },
      {
        id: "pasta-06",
        name: "Mushroom Aglio Olio",
        description:
          "Spaghetti tossed with sautéed mushrooms, garlic, chili flakes, parsley and extra virgin olive oil.",
        price: 310,
      },
      {
        id: "pasta-07",
        name: "Grilled Chicken Bowl",
        description:
          "Herb-marinated grilled chicken served over seasoned rice with sautéed seasonal vegetables and creamy house dressing.",
        price: 340,
      },
      {
        id: "pasta-08",
        name: "Asian Veg Rice Bowl",
        description:
          "Fragrant steamed rice topped with wok-tossed vegetables, sesame seeds and a savoury ginger-soy glaze.",
        price: 280,
      },
      {
        id: "pasta-09",
        name: "Teriyaki Chicken Bowl",
        description:
          "Juicy grilled chicken glazed with sweet and savoury teriyaki sauce, served with steamed rice and fresh greens.",
        price: 360,
      },
      {
        id: "pasta-10",
        name: "Mediterranean Buddha Bowl",
        description:
          "A wholesome mix of herbed rice, roasted vegetables, chickpeas, fresh greens and lemon tahini dressing.",
        price: 320,
      },
    ],
  },

  {
    id: "06",
    slug: "desserts-pastry",
    name: "Desserts & Pastry",
    items: [
      {
        id: "dessert-01",
        name: "Classic Tiramisu",
        description:
          "Espresso-soaked sponge layered with silky mascarpone cream and finished with a dusting of cocoa.",
        price: 260,
      },
      {
        id: "dessert-02",
        name: "New York Cheesecake",
        description:
          "Rich and creamy baked cheesecake resting on a buttery biscuit crust.",
        price: 280,
      },
      {
        id: "dessert-03",
        name: "Belgian Chocolate Brownie",
        description:
          "Dense, fudgy dark chocolate brownie with a delicate crackled top and rich cocoa flavour.",
        price: 220,
      },
      {
        id: "dessert-04",
        name: "Lotus Biscoff Jar",
        description:
          "Layers of whipped cream, crushed Biscoff biscuits and smooth cookie butter.",
        price: 250,
      },
      {
        id: "dessert-05",
        name: "Classic Butter Croissant",
        description:
          "Flaky, golden pastry with delicate buttery layers and a crisp exterior.",
        price: 160,
      },
      {
        id: "dessert-06",
        name: "Chocolate Croissant",
        description:
          "Buttery, freshly baked pastry filled with rich dark chocolate.",
        price: 190,
      },
      {
        id: "dessert-07",
        name: "Blueberry Muffin",
        description:
          "Soft vanilla muffin bursting with juicy blueberries and finished with a golden crumb top.",
        price: 170,
      },
      {
        id: "dessert-08",
        name: "Cinnamon Roll",
        description:
          "Warm, freshly baked dough swirled with cinnamon sugar and finished with a delicate vanilla glaze.",
        price: 190,
      },
      {
        id: "dessert-09",
        name: "Belgian Chocolate Waffle",
        description:
          "Crisp golden waffle topped with Belgian chocolate sauce and a scoop of vanilla ice cream.",
        price: 270,
      },
      {
        id: "dessert-10",
        name: "Sizzling Brownie",
        description:
          "Warm chocolate brownie served on a hot plate with chocolate sauce and vanilla ice cream.",
        price: 290,
      },
    ],
  },
];
