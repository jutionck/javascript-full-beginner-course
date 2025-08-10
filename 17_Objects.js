// Object pada JavaScript adalah struktur data yang digunakan untuk menyimpan
// sekumpulan pasangan kunci-nilai. Setiap kunci adalah string, dan nilainya
// bisa berupa tipe data apa pun, termasuk angka, string, array, dan objek lainnya.

// Contoh pembuatan objek
const person = {
  name: 'John',
  age: 30,
  isStudent: false,
};

// Mengakses nilai dalam objek
console.log(person.name); // Output: John
console.log(person['age']); // Output: 30

// Menambahkan properti baru
person.email = 'john@example.com';
console.log(person);

// Menghapus properti
delete person.isStudent;
console.log(person);

// Mengiterasi properti objek
for (let key in person) {
  console.log(key + ': ' + person[key]);
}

// Objek dalam array
const people = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 28 },
  { name: 'Charlie', age: 22 },
];

// Mengakses objek dalam array
console.log(people[0].name); // Output: Alice
console.log(people[1]['age']); // Output: 28

// Kombinasi dengan if dan for
for (let i = 0; i < people.length; i++) {
  if (people[i].age > 25) {
    console.log(people[i].name + ' is older than 25');
  }
}

// Beberapa metode objek yang dapat digunakan adalah
// Object.keys(), Object.values(), Object.entries()
// Penjelasan:
// - Object.keys(): Mengembalikan array yang berisi semua kunci dari objek.
// - Object.values(): Mengembalikan array yang berisi semua nilai dari objek.
// - Object.entries(): Mengembalikan array yang berisi pasangan kunci-nilai dari objek.

// Contoh
const car = {
  brand: 'Toyota',
  model: 'Camry',
  year: 2020,
};
console.log(Object.keys(car)); // Output: ['brand', 'model', 'year']
console.log(Object.values(car)); // Output: ['Toyota', 'Camry', 2020]
console.log(Object.entries(car)); // Output: [['brand', 'Toyota'], ['model', 'Camry'], ['year', 2020]]

// Latihan
// Buatlah sebuah objek yang berisi informasi tentang buku, kemudian lakukan operasi berikut:
// 1. Tambahkan properti baru untuk penulis buku.
// 2. Hapus properti tahun terbit.
// 3. Tampilkan semua informasi tentang buku tersebut.
