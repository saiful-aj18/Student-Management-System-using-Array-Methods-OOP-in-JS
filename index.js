
class Student {
  constructor(id, name, course, marks) {
    this.id = id;
    this.name = name;
    this.course = course;
    this.marks = marks;
  }

  getDetails() {
    return `ID: ${this.id} | Name: ${this.name} | Course: ${this.course} | Marks: ${this.marks}`;
  }
}

const students = [
  new Student(1, "Monib", "JavaScript", 85),
  new Student(2, "Rahim", "Python", 62),
  new Student(3, "Saiful", "Web Design", 91),
  new Student(4, "Jahed", "Data Science", 70),
  new Student(5, "Afzal", "Cybersecurity", 55),
  new Student(6, "Muhit", "Machine Learning", 78),
];

// 4.Array Methods
// i).map()
const studentNames = students.map((student) => student.name);
console.log("All Student Names (.map):");
console.log(studentNames);

console.log("-----------------------------------");

// ii) .filter() marks > 70
const highScorers = students.filter((student) => student.marks > 70);
console.log("Students with Marks Above 70 (.filter):");
highScorers.forEach((student) => console.log(student.getDetails()));

console.log("-----------------------------------");

// iii) .forEach() to print all students
console.log("All Student Details (.forEach):");
students.forEach((student) => console.log(student.getDetails()));
