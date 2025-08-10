// Boolean
let isTrue = true;
let isFalse = false;

console.log(isTrue); // true
console.log(isFalse); // false

// Boolean juga dapat dihasilkan dari perbandingan
let a = 5;
let b = 10;
console.log(a < b); // true
console.log(a > b); // false
// Boolean dapat digunakan dalam operasi logika
console.log(isTrue && isFalse); // false
console.log(isTrue || isFalse); // true
console.log(!isTrue); // false

// TIPS
// 1. Selalu gunakan let atau const saat mendeklarasikan variabel boolean
// 2. Gunakan === untuk perbandingan yang lebih ketat
// 3. Manfaatkan operator logika untuk menggabungkan beberapa kondisi

let val = 5 + 5 === 10;
console.log(val); // true

// Perbedaan penggunaan == dan ===
// == membandingkan nilai saja, sedangkan === membandingkan nilai dan tipe data
console.log(5 == '5'); // true
console.log(5 === '5'); // false
