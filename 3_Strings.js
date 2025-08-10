// Strings adalah tipe data yang digunakan untuk menyimpan teks
let pesan = 'Hello, World!';
console.log(pesan);

// Beberapa perintah yang dapat digunakan String di JavaScript
console.log(pesan.length); // Menampilkan panjang string
console.log(pesan.toUpperCase()); // Mengubah string menjadi huruf kapital
console.log(pesan.toLowerCase()); // Mengubah string menjadi huruf kecil

// Contoh lainnya adalah
// Mengambil karakter pertama
console.log(pesan.charAt(0)); // Menampilkan "H"

// Mengambil substring
console.log(pesan.substring(0, 5)); // Menampilkan "Hello"

// Mencari posisi substring
console.log(pesan.indexOf('World')); // Menampilkan 7

// String template literals adalah cara untuk menyisipkan ekspresi ke dalam string
// Cara penulisan dapat menggunakan backticks (`` ` ``) kemudian untuk memanggil sebuah variabel bisa menggunakan ${}
let nama = 'John';
let umur = 30;
pesan = `Nama saya ${nama} dan saya berumur ${umur} tahun.`;
console.log(pesan);

// Atau bisa menggunakan concat
pesan = 'Nama saya ' + nama + ' dan saya berumur ' + umur + ' tahun.';
console.log(pesan);

// Mana yang direkomendasikan?
// String template literals lebih direkomendasikan karena lebih mudah dibaca dan ditulis
// dibandingkan dengan cara concat yang lebih panjang dan rumit.
