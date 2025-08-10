// Contoh penggunaan if statement
let x = 10;
if (x > 5) {
  console.log('x lebih besar dari 5');
} else {
  console.log('x tidak lebih besar dari 5');
}

// Contoh sedikit tentang if dalam pemilihan ketua kelas
let suara = 10;
if (suara > 5) {
  console.log('Ketua kelas terpilih');
} else {
  console.log('Ketua kelas tidak terpilih');
}

// Contoh cek kredensial
let username = 'user';
let password = 'pass';
if (username === 'user' && password === 'pass') {
  console.log('Login berhasil');
} else {
  console.log('Login gagal');
}

// Contoh cek nilai siswa dengan predikat A, B, C, D dan E
let nilai = 85;
if (nilai >= 90) {
  console.log('Predikat: A');
} else if (nilai >= 80) {
  console.log('Predikat: B');
} else if (nilai >= 70) {
  console.log('Predikat: C');
} else if (nilai >= 60) {
  console.log('Predikat: D');
} else {
  console.log('Predikat: E');
}

// if dalam if dapat diterapkan ketika
// kita perlu memeriksa beberapa kondisi secara bersamaan
// contoh
if (nilai >= 60) {
  console.log('Lulus');
  if (nilai >= 80) {
    console.log('Dengan predikat: B');
  }
} else {
  console.log('Tidak lulus');
}

let isSignedIn = false;

if (isSignedIn) console.log('Selamat datang kembali!');
else console.log('Silakan masuk.');

// TIPS:
// Gunakan if statement untuk mengontrol alur eksekusi program
// Pastikan untuk selalu menyertakan blok else jika perlu

// Kondisi erat kaitannya dengan logika program dan truthiness dan falsiness
// Pastikan untuk memahami nilai-nilai yang dianggap "true" dan "false" dalam JavaScript
// Contoh nilai "false": false, 0, "", null, undefined
// Contoh nilai "true": true, 1, "hello", {}, []
// Pastikan untuk selalu memeriksa nilai yang digunakan dalam kondisi
// Gunakan console.log() untuk membantu debugging
