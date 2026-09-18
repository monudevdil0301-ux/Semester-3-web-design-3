class SecA {
  constructor(name, roll, mob) {
    this.name = name;
    this.roll = roll;
    this.mob = mob;
  }

  display() {
    console.log(`Name: ${this.name}, Roll: ${this.roll}, Mobile: ${this.mob}`);
  }
}

const students = [
  new SecA('Alice', 1, 9876543210),
  new SecA('Bob', 2, 9876543211),
  new SecA('Charlie', 3, 9876543212),
  new SecA('David', 4, 9876543213),
  new SecA('Emma', 5, 9876543214),
  new SecA('Frank', 6, 9876543215),
  new SecA('Grace', 7, 9876543216),
  new SecA('Henry', 8, 9876543217),
  new SecA('Ivy', 9, 9876543218)
];
console.log('Section A Students');
students.forEach(student => student.display());


