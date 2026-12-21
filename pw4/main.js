const lines = [];

function log(text) {
  console.log(text);
  lines.push(text);
}

// Спільний прототип для об'єктів системи (прототипне наслідування)
const listPrototype = {
  getInfo() {
    return this.name || this.title;
  },
  getCount(listName) {
    return this[listName] ? this[listName].length : 0;
  }
};

// Прототип для людей (викладачів і студентів)
const personPrototype = Object.create(listPrototype);
personPrototype.greet = function() {
  return "Привіт, мене звати " + this.name + ".";
};
personPrototype.viewCourses = function() {
  if (!this.courses.length) {
    return this.name + ": курси відсутні.";
  }
  return this.name + " — курси: " + this.courses.join(", ");
};

// 1. Конструктор Course (наслідує listPrototype)
function Course(title) {
  this.title = title;
  this.students = [];
}
Course.prototype = Object.create(listPrototype);
Course.prototype.constructor = Course;
Course.prototype.addStudent = function(student) {
  if (!this.students.includes(student.name)) {
    this.students.push(student.name);
    student.courses.push(this.title);
    log("Студента " + student.name + " додано на курс «" + this.title + "».");
  }
};
Course.prototype.showStudents = function() {
  return "Курс «" + this.title + "» (" + this.getCount("students") + " студ.): " +
    (this.students.length ? this.students.join(", ") : "немає");
};

// 2. Конструктор Teacher (наслідує personPrototype)
function Teacher(name) {
  this.name = name;
  this.courses = [];
}
Teacher.prototype = Object.create(personPrototype);
Teacher.prototype.constructor = Teacher;
Teacher.prototype.addCourse = function(course) {
  if (!this.courses.includes(course.title)) {
    this.courses.push(course.title);
    log("Викладач " + this.name + " веде курс «" + course.title + "».");
  }
};

// 3. Конструктор Student (наслідує personPrototype)
function Student(name) {
  this.name = name;
  this.courses = [];
}
Student.prototype = Object.create(personPrototype);
Student.prototype.constructor = Student;

// Перевірка роботи моделі
log("=== Створення об'єктів ===");
const jsCourse = new Course("JavaScript Basics");
const webCourse = new Course("HTML & CSS");

const teacher = new Teacher("Ігор Тупичак");
const student1 = new Student("Маркіян");
const student2 = new Student("Олександр");

log("\n=== Призначення курсів і додавання студентів ===");
teacher.addCourse(jsCourse);
teacher.addCourse(webCourse);

jsCourse.addStudent(student1);
jsCourse.addStudent(student2);
webCourse.addStudent(student1);

log("\n=== Перевірка спільних методів (прототипне наслідування) ===");
log(teacher.greet());
log(teacher.viewCourses());
log(student1.greet());
log(student1.viewCourses());
log(student2.viewCourses());

log("\n=== Список студентів на курсах ===");
log(jsCourse.showStudents());
log(webCourse.showStudents());

log("\n=== Перевірка ланцюжка прототипів ===");
log("student1 наслідує personPrototype: " + personPrototype.isPrototypeOf(student1));
log("teacher наслідує listPrototype: " + listPrototype.isPrototypeOf(teacher));
log("jsCourse наслідує listPrototype: " + listPrototype.isPrototypeOf(jsCourse));

document.getElementById("output").textContent = lines.join("\n");
