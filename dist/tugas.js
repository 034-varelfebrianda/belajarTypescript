"use strict";
// 1. teruskan datanya smpe 6 orng, nama dan kelas nya bebas,
// 2. tampilakn semua datanya pelajar tersebut di console log  : 
// Diki
// Budi
// Siti
// seterunya
// 3. tampilkan secara urut berdasarkan inisial namanya
// 4. munculkan yang hanya mendapatkan nilai diatas 80
Object.defineProperty(exports, "__esModule", { value: true });
const students = [
    { id: 1, name: "Diki", class: "1A", nilai: 70 },
    { id: 2, name: "Bayu", class: "1B", nilai: 75 },
    { id: 3, name: "Umam", class: "2A", nilai: 65 },
];
const tambah = [...students,
    { id: 4, name: "Varel", class: "2B", nilai: 80 },
    { id: 5, name: "Owen", class: "3A", nilai: 85 },
    { id: 6, name: "Alex", class: "3B", nilai: 82 }
];
console.log(tambah);
// console.log(students)
let hasilStudents = tambah.map(students => students.name);
hasilStudents.sort();
hasilStudents.forEach(students => {
    console.log(students);
});
// console.log(hasilStudents)
let lolos = tambah.filter(students => students.nilai >= 80);
lolos.forEach(students => {
    console.log(`siswa yang mencapai KKM adalah ${students.name}`);
});
//# sourceMappingURL=tugas.js.map