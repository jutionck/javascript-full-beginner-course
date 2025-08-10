// Function adalah blok kode yang dirancang untuk melakukan tugas tertentu
// Fungsi dapat menerima input (parameter) dan mengembalikan output (nilai)

// Penjelasan lebih lanjut tentang fungsi
// Fungsi dapat digunakan untuk mengorganisir kode, menghindari duplikasi,
// dan meningkatkan keterbacaan. Anda dapat mendefinisikan fungsi sekali
// dan memanggilnya berkali-kali dengan argumen yang berbeda.

// Contoh sederhana
function sayHello() {
  return 'Hello, World!';
}

// Memanggil fungsi
console.log(sayHello());

// Contoh fungsi dengan parameter
function greet(name) {
  return 'Hello, ' + name + '!';
}

// Memanggil fungsi
console.log(greet('Alice'));

// Contoh fungsi dengan beberapa parameter
function add(a, b) {
  return a + b;
}

// Memanggil fungsi
console.log(add(5, 10));

// Contoh fungsi dengan nilai kembali
function multiply(a, b) {
  return a * b;
}

// Memanggil fungsi
console.log(multiply(5, 10));

// TIPS
// 1. Gunakan fungsi untuk mengorganisir kode dan menghindari duplikasi.
// 2. Beri nama fungsi yang deskriptif untuk meningkatkan keterbacaan.
// 3. Manfaatkan parameter untuk membuat fungsi lebih fleksibel.

// Scope Function
function scopeExample() {
  var localVar = 'I am local';
  console.log(localVar);
}

scopeExample();
// console.log(localVar); // Error: localVar is not defined

// Penjelasan
// Variabel localVar hanya dapat diakses di dalam fungsi scopeExample.
// Ini adalah contoh dari "function scope" di mana variabel yang dideklarasikan
// di dalam fungsi tidak dapat diakses dari luar fungsi tersebut.

// Modern function dengan arrow function
// Contoh pembuatan arrow function
const arrowFunctionExample = () => {
  const localVar = 'I am local';
  console.log(localVar);
};

arrowFunctionExample();

// Contoh lain dengan parameter
const greet = (name) => {
  return 'Hello, ' + name + '!';
};

console.log(greet('Alice'));

// Penjelasan
// Fungsi greet adalah contoh dari arrow function yang menerima satu parameter (name)
// dan mengembalikan string sapaan. Arrow function memberikan sintaks yang lebih ringkas
// dibandingkan dengan fungsi biasa.
