const mongoose = require('mongoose');

// Connection URL
const DB_URI = 'mongodb://127.0.0.1:27017/STUDENT';

// Schema
const studentSchema = new mongoose.Schema({
  rollno: { type: Number, required: true },
  name: { type: String, required: true },
  credits: { type: Number, default: 0 }
});

// Model
const Student = mongoose.model('Student', studentSchema, 'COLL');

const runOperations = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log('Connected to STUDENT database.');

    // CREATE
    const newEntry = await Student.create({
      rollno: 101,
      name: 'John Smith',
      credits: 15
    });
    console.log('Created student:', newEntry.name);

    // READ
    const student = await Student.findOne({ rollno: 101 });
    console.log(`Found student: ${student.name} with ${student.credits} credits`);

    // UPDATE
    const updated = await Student.findOneAndUpdate(
      { rollno: 101 },
      { $inc: { credits: 5 } },
      { new: true }
    );
    console.log('Updated credits to:', updated.credits);

    // DELETE (commented intentionally to keep data)
    // await Student.deleteOne({ rollno: 101 });
    // console.log('Student record deleted.');

  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await mongoose.connection.close();
  }
};

runOperations();


