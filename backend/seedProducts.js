const mongoose = require("mongoose");
const Product = require("./model/ProductModal");

mongoose
  .connect("mongodb+srv://admin:admin123@cluster0.ontlkph.mongodb.net/ecommerce-store", {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(async () => {
    console.log("Connected to DB");

    const products = [
      {
        title: "Mens Collection",
        routeName: "mens",
        items: [
          {
            name: "Men's T-Shirt",
            imageUrl: "https://m.media-amazon.com/images/I/71+3nYATn2L._AC_UX679_.jpg",
            price: "499"
          },
          {
            name: "Men's Jacket",
            imageUrl: "https://m.media-amazon.com/images/I/81Vjx+T2OeL._AC_UX679_.jpg",
            price: "1499"
          },
          {
            name: "Men's Sneakers",
            imageUrl: "https://m.media-amazon.com/images/I/71n+9GEmHrL._AC_UY695_.jpg",
            price: "2999"
          }
        ]
      }
    ];

    await Product.deleteMany({ routeName: "mens" });
    await Product.insertMany(products);

    console.log("✅ Mens products updated with real images!");
    mongoose.connection.close();
  })
  .catch(err => {
    console.error("Error connecting to DB:", err);
  });
