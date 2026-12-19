// 1. Array of Objects - 5 Students ka record
let students = [
    { id: 1, name: "Riya", marks: 85, attendance: 90 },
    { id: 2, name: "Rahul", marks: 45, attendance: 75 },
    { id: 3, name: "Priya", marks: 92, attendance: 95 },
    { id: 4, name: "Aman", marks: 60, attendance: 80 },
    { id: 5, name: "Simran", marks: 78, attendance: 88 }
];


let student3 = students.find(function(student) {
    return student.id == 3;
});
console.log("Student with ID 3:", student3);


let names = students.map(function(student) {
    return student.name;
});
console.log("All Names:", names);


let passedStudents = students.filter(function(student) {
    return student.marks >= 60;
});
console.log("Students with 60 or more marks:", passedStudents);

console.log("Name and Marks of all students:");
students.forEach(function(student) {
    console.log(student.name + " - " + student.marks);
});


let totalMarks = students.reduce(function(total, student) {
    return total + student.marks;
}, 0);
console.log("Total Marks:", totalMarks);


let averageMarks = totalMarks / students.length;
console.log("Average Marks:", averageMarks);