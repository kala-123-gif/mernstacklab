const mongoose = require("mongoose");

// 1. MongoDB connection (DB = gani)
const DB_URI = "mongodb://127.0.0.1:27017/gani";

// 2. Schema
const skSchema = new mongoose.Schema({
  pid: Number,
  name: String,
  age: Number
});

// 3. Model (collection name = sk)
const SK = mongoose.model("sk", skSchema, "sk");

// 4. Insert 222 persons
const addPersons = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log("Connected to gani database");

    const persons = [];

    for (let i = 1; i <= 222; i++) {
      persons.push({
        pid: i,
        name: `Person_${i}`,
        age: 18 + (i % 10)
      });
    }

    await SK.insertMany(persons);
    console.log("222 persons added into sk collection ✅");

  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    await mongoose.connection.close();
  }
};

// 5. Run
addPersons();
