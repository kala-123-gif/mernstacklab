const mongoose = require('mongoose');

// 1. Connection URL to STUDENT database
const DB_URI = 'mongodb://127.0.0.1:27017/STUDENT';

// 2. Schema with your specific fields
const studentSchema = new mongoose.Schema({
  rollno: { type: Number, required: true },
  name: { type: String, required: true },
  credits: { type: Number, default: 0 }
});

// 3. Model mapping to the 'COLL' collection
const Student = mongoose.model('Student', studentSchema, 'COLL');

const runOperations = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log('Connected to STUDENT database.');

    // --- CREATE ---
    const newEntry = await Student.create({
      rollno: 101,
      name: 'John Smith',
      credits: 15
    });
    console.log('Created student:', newEntry.name);

    // --- READ (Find by Roll Number) ---
    const student = await Student.findOne({ rollno: 101 });
    console.log(
      `Found student: ${student.name} with ${student.credits} credits`
    );

    // --- UPDATE (Add credits) ---
    const updated = await Student.findOneAndUpdate(
      { rollno: 101 },
      { $inc: { credits: 5 } }, // increments credits by 5
      { new: true }
    );
    console.log('Updated credits to:', updated.credits);

    // --- DELETE ---
    await Student.deleteOne({ rollno: 101 });
    console.log('Student record deleted.');

  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await mongoose.connection.close();
  }
};

runOperations();
