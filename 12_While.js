// Sejarah muncul while loop
// While loop pertama kali diperkenalkan dalam bahasa pemrograman awal
// seperti Fortran dan C. Konsep ini kemudian diadopsi oleh banyak
// bahasa pemrograman modern, termasuk JavaScript.

// While loop adalah struktur kontrol yang digunakan untuk mengulangi blok kode
// selama kondisi tertentu terpenuhi.
let count = 0;

while (count < 5) {
  console.log('Count is: ' + count);
  count++;
}

// Kapan menggunakan while loop?
// Gunakan while loop ketika Anda tidak tahu berapa kali loop akan dijalankan
// dan ingin terus mengulangi hingga kondisi tertentu terpenuhi.

// Challenge
// Buatlah sebuah while loop yang mencetak angka genap dari 0 hingga 10.
// let evenCount = 0;

// while (evenCount <= 10) {
//   if (evenCount % 2 === 0) {
//     console.log('Even Count is: ' + evenCount);
//   }
//   evenCount++;
// }

// Soal cerita
// Buatlah sebuah while loop yang mencetak angka ganjil dari 1 hingga 10.
// Ada beberapa kondisi yang harus dipenuhi antara lain:
// 1. Angka harus lebih besar dari 0
// 2. Angka harus kurang dari atau sama dengan 10
// 3. Angka harus ganjil
// let oddCount = 1;

// while (oddCount <= 10) {
//   if (oddCount % 2 !== 0) {
//     console.log('Odd Count is: ' + oddCount);
//   }
//   oddCount++;
// }

// Do While dicipatkan untuk memastikan bahwa blok kode dijalankan setidaknya sekali
// Contoh penggunaan do while loop
let doWhileCount = 1;

do {
  if (doWhileCount % 2 !== 0) {
    console.log('Do While Odd Count is: ' + doWhileCount);
  }
  doWhileCount++;
} while (doWhileCount <= 10);

// Kapan menggunakan do while loop?
// Gunakan do while loop ketika Anda ingin memastikan bahwa blok kode
// dijalankan setidaknya sekali, terlepas dari apakah kondisi terpenuhi atau tidak.
