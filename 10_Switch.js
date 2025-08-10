// Switch statement adalah alternatif untuk if statement
// ketika kita perlu memeriksa banyak kondisi
let day = 2;

switch (day) {
  case 1:
    console.log('Hari Senin');
    break;
  case 2:
    console.log('Hari Selasa');
    break;
  case 3:
    console.log('Hari Rabu');
    break;
  default:
    console.log('Hari tidak dikenal');
}

// Kapan menggunakan switch?
// Gunakan switch ketika Anda memiliki banyak kondisi untuk diperiksa
// dan nilai yang diperiksa bersifat diskrit (tidak berurutan).
// Switch lebih mudah dibaca daripada if-else jika ada banyak kondisi.

// Jangan gunakan switch jika kondisi yang diperiksa bersifat kontinu (berurutan).
