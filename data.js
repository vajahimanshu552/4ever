let currentUser = null;
let currentRole = 'customer';
let cart = {};
let selectedTable = 1;
let activeCategory = 'all';

function getDefaultCategoryImage(category) {
  const map = {
    Tea: "images/masala-chai.jpg",
    Coffee: "images/cappuccino.jpg",
    Snacks: "images/fries.jpg",
    Food: "images/special-pizza.jpg",
    Dessert: "images/choco-lava.jpg"
  };
  return map[category] || "images/masala-chai.jpg";
}

let menuItems = [
  { id: 1, name: "Masala Chai", category: "Tea", price: 30, image: "images/masala-chai.jpg", desc: "Traditional Indian spiced tea brewed with ginger and cardamom." },
  { id: 2, name: "Ginger Elaichi Tea", category: "Tea", price: 35, image: "images/ginger-tea.jpg", desc: "Refreshing tea with rich fresh ginger and crushed green cardamom." },
  { id: 3, name: "Kulhad Special Chai", category: "Tea", price: 40, image: "images/kulhad-chai.jpg", desc: "Authentic clay pot tea with smoky aroma and thick milk flavor." },
  { id: 4, name: "Green Tea", category: "Tea", price: 45, image: "images/green-tea.webp", desc: "Organic antioxidant detox green tea served hot." },
  { id: 5, name: "Lemon Mint Iced Tea", category: "Tea", price: 60, image: "images/iced-tea.jpg" , desc: "Chilled black tea infused with fresh lemon and mint leaves." },
  { id: 6, name: "Espresso", category: "Coffee", price: 70, image: "images/espresso.jpg", desc: "Rich double shot dark roasted espresso." },
  { id: 7, name: "Cappuccino", category: "Coffee", price: 90, image: "images/cappuccino.jpg", desc: "Classic espresso with steamed milk foam and cocoa powder dusting." },
  { id: 8, name: "Caffe Latte", category: "Coffee", price: 100, image: "images/latte.jpg", desc: "Smooth espresso blended with velvety steamed milk." },
  { id: 9, name: "Cold Coffee with Ice Cream", category: "Coffee", price: 120, image: "images/cold-coffee.jpg", desc: "Thick creamy cold coffee topped with vanilla ice cream." },
  { id: 10, name: "Hazelnut Cold Coffee", category: "Coffee", price: 140, image: "images/cold-coffee.jpg", desc: "Blended cold coffee infused with roasted hazelnut syrup." },
  { id: 11, name: "Bun Maska", category: "Snacks", price: 40, image: "bun-maska.jpg", desc: "images/Freshly baked soft bun filled with generous butter." },
  { id: 12, name: "Samosa (2 Pcs)", category: "Snacks", price: 40, image: "images/samosa.jpg", desc: "Crispy potato samosas served with mint and tamarind chutney." },
  { id: 13, name: "Veg Cheese Grilled Sandwich", category: "Snacks", price: 90, image: "images/sandwich.jpg", desc: "Triple layered sandwich with melted cheese and fresh veggies." },
  { id: 14, name: "French Fries", category: "Snacks", price: 80, image: "fries.jpg", desc: "images/Crispy salted golden potato fries served with dip." },
  { id: 15, name: "Peri Peri Fries", category: "Snacks", price: 100, image: "images/peri-fries.jpg", desc: "Spicy peri-peri seasoned crispy fries." },
  { id: 16, name: "Cheese Garlic Bread", category: "Snacks", price: 110, image: "images/garlic-bread.jpg", desc: "Toasted bread loaded with garlic butter and mozzarella." },
  { id: 17, name: "Paneer Tikka Wrap", category: "Food", price: 130, image: "images/paneer-wrap.jpg", desc: "Grilled paneer cubes rolled in tortilla with spicy mayo." },
  { id: 18, name: "Classic Veg Burger", category: "Food", price: 99, image: "images/veg-burger.jpg", desc: "Crispy patty with lettuce, tomatoes, cheese slice and special sauce." },
  { id: 19, name: "4ever Special Pizza", category: "Food", price: 210, image: "images/special-pizza.jpg", desc: "House special pizza with bell peppers, olives, corn, paneer and cheese." },
  { id: 20, name: "White Sauce Pasta", category: "Food", price: 160, image: "images/white-pasta.jpg", desc: "Penne pasta cooked in rich creamy garlic sauce." },
  { id: 21, name: "Red Sauce Pasta", category: "Food", price: 150, image: "images/red-pasta.jpg", desc: "Tangy tomato pasta with Italian herbs." },
  { id: 22, name: "Chocolate Brownie", category: "Dessert", price: 90, image: "images/brownie.jpg", desc: "Warm fudgy chocolate brownie." },
  { id: 23, name: "Brownie with Ice Cream", category: "Dessert", price: 130, image: "images/brownie-icecream.jpg", desc: "Hot chocolate brownie served with vanilla ice cream scoop." },
  { id: 24, name: "Sizzling Sensation Sundae", category: "Dessert", price: 160, image: "images/sundae.jpg", desc: "Loaded ice cream sundae with nuts and chocolate sauce." },
  { id: 25, name: "Choco Lava Cake", category: "Dessert", price: 85, image: "images/choco-lava.jpg", desc: "Soft chocolate cake with molten chocolate core." }
];

function getSavedOrders() {
  try {
    return JSON.parse(localStorage.getItem('cafe4ever_orders') || '[]');
  } catch (err) {
    return [];
  }
}

function saveOrderToHistory(orderObj) {
  const existing = getSavedOrders();
  existing.unshift(orderObj);
  localStorage.setItem('cafe4ever_orders', JSON.stringify(existing));
}