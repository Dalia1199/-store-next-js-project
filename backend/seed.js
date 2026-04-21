const mongoose = require('mongoose');
const Product = require('./models/product');

mongoose.connect('mongodb://127.0.0.1:27017/products')
  .then(async () => {
    console.log('Connected. Seeding...');

    await Product.deleteMany({});  // clears old data first

    await Product.insertMany([
      {
        title: "Dell XPS 13",
        price: 1200,
        brand: "Dell",
        category: "Laptops",
        stock: 25,
        description: "Lightweight powerful laptop for work and study",
        images: ["https://cdn.dummyjson.com/products/images/laptops/Dell%20XPS%2013/1.webp"]
      },
      {
        title: "iPad Air",
        price: 799,
        brand: "Apple",
        category: "Tablets",
        stock: 40,
        description: "Powerful tablet for creativity and productivity",
        images: ["https://cdn.dummyjson.com/products/images/tablets/iPad%20Air/1.webp"]
      },
      {
        title: "PlayStation 5",
        price: 499,
        brand: "Sony",
        category: "Gaming",
        stock: 15,
        description: "Next-gen gaming console",
        images: ["https://cdn.dummyjson.com/products/images/gaming/PlayStation%205/1.webp"]
      },
      {
        title: "Xbox Series X",
        price: 499,
        brand: "Microsoft",
        category: "Gaming",
        stock: 18,
        description: "High performance gaming console",
        images: ["https://cdn.dummyjson.com/products/images/gaming/Xbox%20Series%20X/1.webp"]
      },
      {
        title: "Canon EOS Camera",
        price: 650,
        brand: "Canon",
        category: "Cameras",
        stock: 12,
        description: "Professional photography camera",
        images: ["https://cdn.dummyjson.com/products/images/cameras/Canon%20EOS/1.webp"]
      },
      {
        title: "Smart Watch",
        price: 199,
        brand: "Huawei",
        category: "Wearables",
        stock: 55,
        description: "Track your fitness and health",
        images: ["https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Watch%20Series%204%20Gold/1.webp"]
      },
      {
        title: "Mechanical Keyboard",
        price: 120,
        brand: "Keychron",
        category: "Accessories",
        stock: 70,
        description: "RGB mechanical keyboard for typing and gaming",
        images: ["https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Magic%20Keyboard/1.webp"]
      },
      {
        title: "Office Chair",
        price: 180,
        brand: "IKEA",
        category: "Furniture",
        stock: 35,
        description: "Ergonomic chair for long working hours",
        images: ["https://cdn.dummyjson.com/products/images/furniture/Office%20Chair/1.webp"]
      },
      {
        title: "Running Shoes",
        price: 95,
        brand: "Puma",
        category: "Shoes",
        stock: 90,
        description: "Comfortable running shoes",
        images: ["https://cdn.dummyjson.com/products/images/mens-shoes/Nike%20Air%20Max%20Plus/1.webp"]
      },
      {
        title: "Backpack",
        price: 45,
        brand: "American Tourister",
        category: "Bags",
        stock: 120,
        description: "Durable backpack for daily use",
        images: ["https://cdn.dummyjson.com/products/images/womens-bags/Blue%20Handbag/1.webp"]
      }
    ]);

    console.log('✅ 10 products added!');
    mongoose.connection.close();
  })
  .catch(err => console.error(err));