// Modern array loops hadir untuk memudahkan iterasi dan manipulasi elemen dalam array.
// Beberapa loop modern yang umum digunakan antara lain: forEach(), map(), filter(), dan reduce().

// Berikut yang dapat digunakan:
// 1. forEach(): Digunakan untuk melakukan iterasi pada setiap elemen dalam array.
// 2. map(): Digunakan untuk membuat array baru dengan hasil pemanggilan fungsi pada setiap elemen.
// 3. filter(): Digunakan untuk membuat array baru yang berisi elemen yang memenuhi kondisi tertentu.
// 4. reduce(): Digunakan untuk mengakumulasi nilai dari elemen array menjadi satu nilai tunggal.
// 5. find(): Digunakan untuk mencari elemen dalam array yang memenuhi kondisi tertentu dan mengembalikan elemen pertama yang ditemukan.
// 6. some(): Digunakan untuk memeriksa apakah setidaknya satu elemen dalam array memenuhi kondisi tertentu.
// 7. every(): Digunakan untuk memeriksa apakah semua elemen dalam array memenuhi kondisi tertentu.
// 8. includes(): Digunakan untuk memeriksa apakah array mengandung elemen tertentu.
// 9. flatMap(): Digunakan untuk membuat array baru dengan hasil pemanggilan fungsi pada setiap elemen, kemudian meratakan hasilnya.
// 10. sort(): Digunakan untuk mengurutkan elemen dalam array.
// 11. reverse(): Digunakan untuk membalik urutan elemen dalam array.
// 12. splice(): Digunakan untuk menambahkan atau menghapus elemen dari array.
// 13. concat(): Digunakan untuk menggabungkan dua atau lebih array.
// 14. fill(): Digunakan untuk mengisi elemen dalam array dengan nilai tertentu.
// 15. copyWithin(): Digunakan untuk menyalin bagian dari array ke posisi lain dalam array yang sama.
// 16. flat(): Digunakan untuk meratakan array multidimensi menjadi satu dimensi.
// 17. at(): Digunakan untuk mengakses elemen dalam array dengan cara yang lebih fleksibel.

// Mana yang sering digunakan di industri? dan kenapa harus menggunakan dan bedanya tanpa menggunakan loop modern?
// 1. Time execution: Loop modern seperti forEach, map, dan filter dioptimalkan untuk kinerja
// dan dapat memanfaatkan teknik seperti lazy evaluation, yang dapat meningkatkan waktu eksekusi
// dibandingkan dengan loop tradisional seperti for atau while.
// 2. Readability: Loop modern cenderung lebih deklaratif dan mudah dibaca, sehingga memudahkan pemahaman kode.
// Dengan menggunakan metode seperti map, filter, dan reduce, pengembang dapat mengekspresikan niat mereka dengan lebih jelas
// dibandingkan dengan loop tradisional yang lebih imperatif.
// 3. Chaining: Loop modern mendukung method chaining, yang memungkinkan pengembang untuk menggabungkan beberapa operasi
// dalam satu pernyataan. Ini tidak hanya membuat kode lebih ringkas tetapi juga lebih mudah untuk diikuti.
// Dengan menggunakan chaining, pengembang dapat menghindari penggunaan variabel sementara dan menulis kode yang lebih fungsional.
// 4. Compatibility: Loop modern didesain untuk bekerja dengan baik dengan fitur-fitur lain dalam JavaScript, seperti Promise dan async/await.
// Ini memungkinkan pengembang untuk menulis kode yang lebih bersih dan lebih mudah dikelola, terutama saat bekerja dengan operasi asinkron.
// 5. Community and Ecosystem: Loop modern didukung oleh komunitas yang besar dan ekosistem yang kaya, termasuk berbagai pustaka dan framework.
// Ini memudahkan pengembang untuk menemukan solusi dan praktik terbaik saat bekerja dengan array dan koleksi data lainnya.

// Contoh lengkap dan berurutan penggunaan
const numbers = [1, 2, 3, 4, 5];

// Menggunakan forEach untuk mencetak setiap angka
numbers.forEach((num) => {
  console.log(num);
});

// Menggunakan map untuk membuat array baru dengan kuadrat dari setiap angka
const squared = numbers.map((num) => num * num);
console.log(squared);

// Menggunakan filter untuk mendapatkan angka genap
const evens = numbers.filter((num) => num % 2 === 0);
console.log(evens);

// Menggunakan reduce untuk menghitung jumlah total
const total = numbers.reduce((acc, num) => acc + num, 0);
console.log(total);

// Menggunakan find untuk mencari angka pertama yang lebih besar dari 3
const firstGreaterThanThree = numbers.find((num) => num > 3);
console.log(firstGreaterThanThree);

// Menggunakan some untuk memeriksa apakah ada angka yang lebih besar dari 4
const hasGreaterThanFour = numbers.some((num) => num > 4);
console.log(hasGreaterThanFour);

// Menggunakan every untuk memeriksa apakah semua angka lebih besar dari 0
const allGreaterThanZero = numbers.every((num) => num > 0);
console.log(allGreaterThanZero);

// Menggunakan includes untuk memeriksa apakah array mengandung angka 3
const containsThree = numbers.includes(3);
console.log(containsThree);

// Menggunakan flatMap untuk meratakan array
const nestedArray = [[1, 2], [3, 4], [5]];
const flat = nestedArray.flatMap((arr) => arr);
console.log(flat);

// Menggunakan sort untuk mengurutkan angka
const sorted = numbers.sort((a, b) => b - a);
console.log(sorted);

// Menggunakan reverse untuk membalik urutan angka
const reversed = numbers.reverse();
console.log(reversed);

// Menggunakan splice untuk menghapus angka pada indeks 2
numbers.splice(2, 1);
console.log(numbers);

// Menggunakan concat untuk menggabungkan dua array
const moreNumbers = [6, 7, 8];
const combined = numbers.concat(moreNumbers);
console.log(combined);

// Menggunakan fill untuk mengisi array dengan nilai tertentu
const filled = new Array(5).fill(0);
console.log(filled);

// Menggunakan copyWithin untuk menyalin bagian dari array
const copied = numbers.copyWithin(0, 2);
console.log(copied);

// Menggunakan flat untuk meratakan array multidimensi
const multiDimensional = [1, [2, [3, 4]]];
const flattened = multiDimensional.flat(2);
console.log(flattened);

// Menggunakan at untuk mengakses elemen dengan cara yang lebih fleksibel
const elementAtIndexTwo = numbers.at(2);
console.log(elementAtIndexTwo);
