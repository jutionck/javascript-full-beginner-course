// Numbers pada javascript
let a = 10;
let b = 5;
let c = a + b;
console.log(c);

// Aturan dalam Numbers di JavaScript
// 1. Angka dapat berupa integer (bilangan bulat) atau float (bilangan desimal)
// 2. Operasi matematika dasar seperti +, -, *, / dapat dilakukan pada angka
// 3. JavaScript juga memiliki fungsi Math untuk operasi matematika yang lebih kompleks

// TIPS penggunaan Numbers
// 1. Selalu gunakan let atau const saat mendeklarasikan variabel angka
// 2. Gunakan toFixed() untuk membatasi jumlah desimal pada angka float
// 3. Manfaatkan fungsi Math untuk operasi matematika yang lebih kompleks

console.log(0.1 + 0.2); // 0.30000000000000004
// Apa artinya di atas ?
// Ini adalah contoh dari masalah presisi pada angka floating point di JavaScript

// Ketika melakukan operasi aritmatika pada angka desimal, hasilnya mungkin tidak selalu akurat
// Ini disebabkan oleh cara penyimpanan angka floating point di dalam komputer
// Angka floating point disimpan dalam bentuk biner, yang dapat menyebabkan kesalahan pembulatan
// Untuk menghindari masalah ini, sebaiknya hindari perbandingan langsung antara angka floating point
// Sebagai gantinya, gunakan metode seperti toFixed() untuk membatasi jumlah desimal

console.log((0.1 + 0.2).toFixed(2)); // 0.30

// Kombinasi dengan beberapa operator
// +, *, / **, ++, --
console.log(2 + 3); // 5
console.log(2 * 3); // 6
console.log(2 / 3); // 0.6666666666666666
console.log(2 ** 3); // 8
let x = 5;
x++; // 6
x--; // 5

console.log(x);
