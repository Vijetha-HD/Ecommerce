module.exports = {
  mongoURI: process.env.MONGO_URI || "mongodb+srv://admin:admin123@cluster0.ontlkph.mongodb.net/ecommerce-store?retryWrites=true&w=majority",
  secretOrKey: process.env.JWT_SECRET || "secret_key"
};
