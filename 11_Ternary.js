// Ternary operator adalah cara singkat untuk menulis if-else
let isRaining = true;
let message = isRaining ? 'Bawa payung' : 'Tidak perlu payung';
console.log(message);

// Kapan menggunakan ternary operator?
// Gunakan ternary operator ketika Anda memiliki kondisi sederhana
// dan ingin menulis kode yang lebih ringkas.

// Apakah ternary bisa lebih dari dua kondisi?
let score = 85;
let grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'D';
console.log(grade);

// Tapi tidak disarankan untuk menggunakan ternary operator
// dengan banyak kondisi karena dapat membuat kode sulit dibaca.
