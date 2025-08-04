const bcrypt = require("bcryptjs");
const User = require("./model/user"); // your User model

async function seedUser() {
  try {
    // Check if the default user already exists
    const existingUser = await User.findOne({ email: "admin@gmail.com" });
    if (existingUser) {
      console.log("Default user already exists.");
      return;
    }

    // Create hashed password
    const hashedPassword = await bcrypt.hash("password123", 10);

    // Create default user
    const user = new User({
      name: "Admin User",
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    await user.save();
    console.log("Default user seeded successfully!");
  } catch (err) {
    console.error("Error seeding user:", err);
  }
}

module.exports = seedUser;
