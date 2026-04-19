// const mongoose = require("mongoose");

// const connectDb = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URL);
//     console.log("MongoDB Connected");
//   } catch (err) {
//     console.log("Error message ", err.message);
//     process.exit(1);
//   }
// };

// module.exports = connectDb;

const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    const dbType = process.env.DB_TYPE;

    const uri =
      dbType === "atlas" ? process.env.MONGO_ATLAS : process.env.MONGO_LOCAL;

    await mongoose.connect(uri);

    console.log(`✅ Connected to ${dbType.toUpperCase()} database`);
  } catch (err) {
    console.log("❌ DB Error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
