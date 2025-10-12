import "dotenv/config";
import { connectDB } from "../db/index.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

const seed = async () => {
  await connectDB();

  const users = [
    { fullName: "Dummy User", email: "dummy@gmail.com", password: "qwerty123", userType: "user" },
    { fullName: "Vishnu P", email: "vishnup2603@gmail.com", password: "vishnu123", userType: "admin" },
    { fullName: "Sanjana R", email: "sanjanar.ten@gmail.com", password: "cutie1", userType: "admin" }
  ];

  for (const u of users) {
    const exists = await User.findOne({ email: u.email });
    if (!exists) {
      const hashed = await bcrypt.hash(u.password, 10);
      await User.create({ ...u, password: hashed, paymentVerified: true });
      console.log(`Seeded: ${u.email}`);
    } else {
      console.log(`Exists: ${u.email}`);
    }
  }
  process.exit(0);
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
