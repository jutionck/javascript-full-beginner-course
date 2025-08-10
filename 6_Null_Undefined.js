// NULL dan undefined adalah dua tipe data yang berbeda di JavaScript
// NULL adalah nilai yang secara eksplisit ditetapkan oleh programmer
// UNDEFINED adalah nilai yang diberikan secara otomatis oleh JavaScript ketika variabel tidak diinisialisasi

let a = null;
let b;

console.log(a); // null
console.log(b); // undefined

// TIPS
// 1. Gunakan NULL ketika Anda ingin mengosongkan nilai variabel
// 2. Gunakan UNDEFINED untuk memeriksa apakah variabel telah diinisialisasi
// 3. Selalu inisialisasi variabel sebelum menggunakannya untuk menghindari kesalahan
// 4. Gunakan NULL dan UNDEFINED dengan bijak untuk meningkatkan kualitas kode Anda
// 5. Gunakan operator typeof untuk memeriksa tipe data variabel
// Contoh:
console.log(typeof a); // object
console.log(typeof b); // undefined
