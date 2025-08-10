// Array dalam JavaScript adalah struktur data yang digunakan untuk menyimpan
// sekumpulan nilai dalam satu variabel. Array dapat menyimpan berbagai jenis
// data, termasuk angka, string, objek, dan bahkan array lainnya.

// Contoh pembuatan array
const fruits = ['apple', 'banana', 'orange'];

// Mengakses elemen array
console.log(fruits[0]); // Output: apple
console.log(fruits[1]); // Output: banana
console.log(fruits[2]); // Output: orange

// Menambahkan elemen ke array
fruits.push('grape');
console.log(fruits); // Output: ['apple', 'banana', 'orange', 'grape']

// Menghapus elemen dari array
fruits.splice(1, 1); // Menghapus 1 elemen mulai dari index 1
console.log(fruits); // Output: ['apple', 'orange', 'grape']

// Mengiterasi array
fruits.forEach((fruit) => {
  console.log(fruit);
});

// Panjang array
console.log(fruits.length); // Output: 3

// Array multidimensi
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// Mengakses elemen dalam array multidimensi
console.log(matrix[0][0]); // Output: 1
console.log(matrix[1][1]); // Output: 5
console.log(matrix[2][2]); // Output: 9

// Kombinasi dengan if dan for
for (let i = 0; i < fruits.length; i++) {
  if (fruits[i] === 'banana') {
    console.log('Found banana at index ' + i);
  }
}

// Beberapa fungsi array yang dapat digunakan adalah
// push(), pop(), shift(), unshift(), splice(), slice(), forEach(), map(), filter(), reduce()
// Penjelasan:
// - push(): Menambahkan elemen baru ke akhir array.
// - pop(): Menghapus elemen terakhir dari array.
// - shift(): Menghapus elemen pertama dari array.
// - unshift(): Menambahkan elemen baru ke awal array.
// - splice(): Menghapus atau mengganti elemen dari array.
// - slice(): Mengambil sebagian elemen dari array.
// - forEach(): Melakukan iterasi untuk setiap elemen dalam array.
// - map(): Membuat array baru dengan hasil pemanggilan fungsi pada setiap elemen.
// - filter(): Membuat array baru dengan elemen yang memenuhi kondisi tertentu.
// - reduce(): Mengakumulasi nilai dari elemen array menjadi satu nilai.

// Contoh
const animals = ['dog', 'cat', 'rabbit'];
animals.push('hamster');
animals.push('parrot');
console.log(animals);
animals.splice(2, 1); // Menghapus 'rabbit'
console.log(animals);

// Latihan
// Buatlah sebuah array yang berisi nama-nama hewan, kemudian lakukan operasi berikut:
// 1. Tambahkan dua nama hewan baru ke dalam array.
// 2. Hapus satu nama hewan dari array.
// 3. Tampilkan semua nama hewan yang tersisa di array.
