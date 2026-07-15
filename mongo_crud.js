const mongoose = require('mongoose');
const readline = require('readline-sync');
// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/student_db");
// Define schema
const studentSchema = new mongoose.Schema({
 name: String,
 rollNo: Number,
 department: String
});
const Student = mongoose.model('Student', studentSchema);
// Menu Loop
async function mainMenu() {
 while (true) {
 console.log("\n=== Student Record System ===");
 console.log("1. Insert new student");
 console.log("2. Update existing student");
 console.log("3. Delete student");
 console.log("4. View all students");
 console.log("5. Exit");
 const choice = readline.question("Enter your choice (1-5): ");
 switch (choice) {
 case '1':
 const name = readline.question("Enter name: ");
 const rollNo = parseInt(readline.question("Enter roll number: "));
 const dept = readline.question("Enter department: ");
 const student = new Student({ name, rollNo, department: dept });
 await student.save();
 console.log(" Student inserted.");
 break;
 case '2':
 const rollToUpdate = readline.question("Enter roll number to update: ");
 const newName = readline.question("Enter new name: ");
 await Student.updateOne({ rollNo: rollToUpdate }, { $set: { name: newName } });
 console.log(" Student updated.");
 break;
 case '3':
 const rollToDelete = readline.question("Enter roll number to delete: ");
 await Student.deleteOne({ rollNo: rollToDelete });
 console.log(" Student deleted.");
 break;
 case '4':
 const students = await Student.find();
 console.log("\n All Students:");
 students.forEach(s => {
 console.log(`Name: ${s.name}, Roll No: ${s.rollNo}, Department: ${s.department}`);
 });
 break;
 case '5':
 console.log(" Exiting...");
 mongoose.connection.close();
 return;
 default:
 console.log(" Invalid choice, try again.");
 }
 }
}
mainMenu();