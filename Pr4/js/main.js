/*
 * Практична робота №4 — Об'єкти в JavaScript. Прототипне наслідування
 * Варіант 1 — «Система управління курсами»
 * Виконав: Горичий Олександр, ТК-41
 */

// ===================== Базовий конструктор =====================
// Person містить спільне для викладача і студента: ім'я, список курсів
// і методи роботи з цим списком. Методи зберігаються в прототипі,
// тому існують в одному екземплярі для всіх об'єктів.
function Person(name) {
    this.name = name;
    this.courses = [];
}

Person.prototype.hasCourse = function (course) {
    return this.courses.includes(course);
};

Person.prototype.getCourseTitles = function () {
    return this.courses.map((course) => course.title);
};

Person.prototype.introduce = function () {
    return `${this.role()} ${this.name}`;
};

Person.prototype.role = function () {
    return 'Особа';
};

// ===================== Course =====================
function Course(title, hours) {
    this.title = title;
    this.hours = hours;
    this.students = [];
    this.teacher = null;
}

Course.prototype.addStudent = function (student) {
    if (this.students.includes(student)) {
        console.log(`  ${student.name} вже записаний на курс «${this.title}»`);
        return this;
    }
    this.students.push(student);
    student.courses.push(this);           // двосторонній зв'язок курс ↔ студент
    return this;                          // дозволяє ланцюжок викликів
};

Course.prototype.getStudentNames = function () {
    return this.students.map((s) => s.name);
};

Course.prototype.info = function () {
    const teacher = this.teacher ? this.teacher.name : 'не призначено';
    return `«${this.title}» (${this.hours} год), викладач: ${teacher}, студентів: ${this.students.length}`;
};

// ===================== Teacher (наслідує Person) =====================
function Teacher(name, subject) {
    Person.call(this, name);              // виклик батьківського конструктора
    this.subject = subject;
}

Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.role = function () {   // перевизначення методу батька
    return 'Викладач';
};

Teacher.prototype.addCourse = function (course) {
    if (!this.hasCourse(course)) {        // метод, успадкований від Person
        this.courses.push(course);
        course.teacher = this;
    }
    return this;
};

// ===================== Student (наслідує Person) =====================
function Student(name, group) {
    Person.call(this, name);
    this.group = group;
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.role = function () {
    return 'Студент';
};

Student.prototype.viewCourses = function () {
    const titles = this.getCourseTitles();
    return titles.length
        ? `${this.name} (${this.group}) навчається на курсах: ${titles.join(', ')}`
        : `${this.name} (${this.group}) ще не записаний на жоден курс`;
};

// ===================== Демонстрація =====================
console.log('=== Створення курсів ===');
const web = new Course('Програмування в Internet', 90);
const networks = new Course('Корпоративні мережі', 60);
const oop = new Course("Об'єктно-орієнтоване програмування", 75);
[web, networks, oop].forEach((c) => console.log('  ' + c.info()));

console.log('=== Викладачі ===');
const tupychak = new Teacher('Ігор Тупичак', 'Веб-технології');
const kovalenko = new Teacher('Марія Коваленко', 'Мережі');
tupychak.addCourse(web).addCourse(oop);
kovalenko.addCourse(networks);
console.log(`  ${tupychak.introduce()} веде: ${tupychak.getCourseTitles().join(', ')}`);
console.log(`  ${kovalenko.introduce()} веде: ${kovalenko.getCourseTitles().join(', ')}`);

console.log('=== Студенти та запис на курси ===');
const oleksandr = new Student('Олександр Горичий', 'ТК-41');
const iryna = new Student('Ірина Мельник', 'ТК-41');
const taras = new Student('Тарас Бондар', 'ТК-42');

web.addStudent(oleksandr).addStudent(iryna).addStudent(taras);
networks.addStudent(oleksandr).addStudent(taras);
oop.addStudent(iryna);
web.addStudent(oleksandr);                 // повторний запис — буде відхилено

console.log('=== Перегляд курсів студентами ===');
[oleksandr, iryna, taras].forEach((s) => console.log('  ' + s.viewCourses()));
const newcomer = new Student('Андрій Литвин', 'ТК-41');
console.log('  ' + newcomer.viewCourses());

console.log('=== Підсумок по курсах ===');
[web, networks, oop].forEach((c) => {
    console.log('  ' + c.info());
    console.log('    Студенти: ' + c.getStudentNames().join(', '));
});

console.log('=== Перевірка прототипного ланцюжка ===');
console.log('  oleksandr instanceof Student:', oleksandr instanceof Student);  // true
console.log('  oleksandr instanceof Person:', oleksandr instanceof Person);    // true
console.log('  tupychak instanceof Student:', tupychak instanceof Student);    // false
console.log('  Прототип Student.prototype — Person.prototype:',
    Object.getPrototypeOf(Student.prototype) === Person.prototype);            // true
console.log('  Метод hasCourse спільний для всіх:',
    oleksandr.hasCourse === tupychak.hasCourse);                               // true
console.log('  Власні властивості студента:', Object.keys(oleksandr).join(', '));

console.log('=== Наслідування через Object.create() ===');
const baseCourse = {
    describe() {
        return `Курс «${this.title}» триває ${this.weeks} тижнів`;
    }
};
const jsCourse = Object.create(baseCourse);
jsCourse.title = 'JavaScript Basics';
jsCourse.weeks = 8;
console.log('  ' + jsCourse.describe());
console.log('  Прототип jsCourse — baseCourse:', Object.getPrototypeOf(jsCourse) === baseCourse);
