type Student = {
  id: number;
  name: string;
  grade: number;
  isActive: boolean;
};
// Create at least 5 students as Sample Data
const students: Student[] = [
  { id: 1, name: "Ann", grade: 3.5, isActive: true },
  { id: 2, name: "Bob", grade: 2.7, isActive: false },
  { id: 3, name: "Lyn", grade: 3.9, isActive: false },
  { id: 4, name: "Macey", grade: 2.4, isActive: false },
  { id: 5, name: "Frank", grade: 2.8, isActive: true },
];

function getActiveStudents(students: Student[]): Student[] {
  return students.filter((s) => s.isActive);
}
function calculateAverageGrade(students: Student[]): number {
  if (students.length === 0) return 0;
  const total = students.reduce((sum, s) => sum + s.grade, 0);
  return total / students.length;
}

console.log("All students:", students);
console.log("Active students:", getActiveStudents(students));
console.log("Average grade:", calculateAverageGrade(students));
