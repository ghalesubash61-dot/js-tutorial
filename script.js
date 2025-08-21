const cafeMenuItems = [
    // Coffee & Espresso
    { id: 1, name: "Espresso", category: "coffee", price: 2.80, tax: 8, description: "Single shot of our premium espresso", image: "espresso.jpg" },
    { id: 2, name: "Double Espresso", category: "coffee", price: 3.50, tax: 8, description: "Two shots of intense espresso flavor", image: "double-espresso.jpg" },
    { id: 3, name: "Americano", category: "coffee", price: 3.25, tax: 8, description: "Espresso with hot water", image: "americano.jpg" },
    { id: 4, name: "Cappuccino", category: "coffee", price: 4.25, tax: 8, description: "Espresso with steamed milk foam", image: "cappuccino.jpg" },
    { id: 5, name: "Latte", category: "coffee", price: 4.50, tax: 8, description: "Espresso with velvety steamed milk", image: "latte.jpg" },
    { id: 6, name: "Mocha", category: "coffee", price: 5.00, tax: 8, description: "Chocolate-infused espresso with milk", image: "mocha.jpg" },
    { id: 7, name: "Flat White", category: "coffee", price: 4.75, tax: 8, description: "Strong espresso with microfoam", image: "flat-white.jpg" },
    { id: 8, name: "Iced Coffee", category: "coffee", price: 4.25, tax: 8, description: "Chilled coffee served over ice", image: "iced-coffee.jpg" },

    // Tea & Specialty Drinks
    { id: 9, name: "English Breakfast", category: "tea", price: 3.00, tax: 8, description: "Classic black tea blend", image: "english-breakfast.jpg" },
    { id: 10, name: "Earl Grey", category: "tea", price: 3.25, tax: 8, description: "Bergamot-scented black tea", image: "earl-grey.jpg" },
    { id: 11, name: "Chamomile", category: "tea", price: 3.00, tax: 8, description: "Soothing herbal infusion", image: "chamomile.jpg" },
    { id: 12, name: "Matcha Latte", category: "tea", price: 5.25, tax: 8, description: "Japanese green tea with milk", image: "matcha-latte.jpg" },
    { id: 13, name: "Chai Latte", category: "tea", price: 4.75, tax: 8, description: "Spiced tea with steamed milk", image: "chai-latte.jpg" },
    { id: 14, name: "Hot Chocolate", category: "drinks", price: 4.50, tax: 8, description: "Rich Belgian chocolate", image: "hot-chocolate.jpg" },
    { id: 15, name: "Iced Tea", category: "tea", price: 3.75, tax: 8, description: "House-blend iced tea", image: "iced-tea.jpg" },

    // Breakfast
    { id: 16, name: "Avocado Toast", category: "breakfast", price: 8.95, tax: 5, description: "Sourdough with smashed avocado", image: "avocado-toast.jpg" },
    { id: 17, name: "Eggs Benedict", category: "breakfast", price: 12.50, tax: 5, description: "Poached eggs on English muffin", image: "eggs-benedict.jpg" },
    { id: 18, name: "Breakfast Burrito", category: "breakfast", price: 9.75, tax: 5, description: "Scrambled eggs with chorizo", image: "breakfast-burrito.jpg" },
    { id: 19, name: "Pancake Stack", category: "breakfast", price: 8.50, tax: 5, description: "Fluffy buttermilk pancakes", image: "pancakes.jpg" },
    { id: 20, name: "Greek Yogurt Bowl", category: "breakfast", price: 7.25, tax: 5, description: "With honey and granola", image: "yogurt-bowl.jpg" },
    { id: 21, name: "Breakfast Sandwich", category: "breakfast", price: 7.95, tax: 5, description: "Egg, cheese & bacon on ciabatta", image: "breakfast-sandwich.jpg" },

    // Lunch
    { id: 22, name: "Caprese Panini", category: "lunch", price: 10.95, tax: 5, description: "Tomato, mozzarella & pesto", image: "caprese-panini.jpg" },
    { id: 23, name: "Chicken Caesar Wrap", category: "lunch", price: 11.50, tax: 5, description: "Grilled chicken with romaine", image: "caesar-wrap.jpg" },
    { id: 24, name: "Quiche Lorraine", category: "lunch", price: 9.75, tax: 5, description: "Classic French savory pie", image: "quiche.jpg" },
    { id: 25, name: "Greek Salad", category: "lunch", price: 12.25, tax: 5, description: "Fresh veggies with feta", image: "greek-salad.jpg" },
    { id: 26, name: "Turkey Club", category: "lunch", price: 11.95, tax: 5, description: "Triple-decker sandwich", image: "turkey-club.jpg" },
    { id: 27, name: "Mushroom Risotto", category: "lunch", price: 13.50, tax: 5, description: "Creamy arborio rice dish", image: "risotto.jpg" },

    // Pastries & Desserts
    { id: 28, name: "Croissant", category: "pastries", price: 3.95, tax: 10, description: "Buttery French pastry", image: "croissant.jpg" },
    { id: 29, name: "Chocolate Croissant", category: "pastries", price: 4.50, tax: 10, description: "Pain au chocolat", image: "chocolate-croissant.jpg" },
    { id: 30, name: "Blueberry Muffin", category: "pastries", price: 3.75, tax: 10, description: "Fresh blueberries in every bite", image: "blueberry-muffin.jpg" },
    { id: 31, name: "Cinnamon Roll", category: "pastries", price: 4.95, tax: 10, description: "With cream cheese frosting", image: "cinnamon-roll.jpg" },
    { id: 32, name: "Cheesecake Slice", category: "desserts", price: 6.50, tax: 10, description: "New York style", image: "cheesecake.jpg" },
    { id: 33, name: "Chocolate Cake", category: "desserts", price: 6.75, tax: 10, description: "Triple-layer decadence", image: "chocolate-cake.jpg" },
    { id: 34, name: "Tiramisu", category: "desserts", price: 7.25, tax: 10, description: "Classic Italian dessert", image: "tiramisu.jpg" },

    // Specials
    { id: 35, name: "Soup of the Day", category: "specials", price: 5.95, tax: 5, description: "Ask your server", image: "soup.jpg" },
    { id: 36, name: "Quiche of the Day", category: "specials", price: 8.95, tax: 5, description: "Freshly baked daily", image: "quiche-special.jpg" },
    { id: 37, name: "Chef's Salad", category: "specials", price: 13.95, tax: 5, description: "Seasonal ingredients", image: "chefs-salad.jpg" },
    { id: 38, name: "Seasonal Fruit Bowl", category: "specials", price: 7.50, tax: 0, description: "Market-fresh selection", image: "fruit-bowl.jpg" }
];