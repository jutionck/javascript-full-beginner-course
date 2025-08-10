// Pass by Value dan Pass by Reference adalah konsep penting dalam JavaScript yang menjelaskan bagaimana data dikirim ke fungsi.

// Pass by Value
// Pada tipe data primitif (seperti number, string, boolean), JavaScript mengirimkan salinan nilai ke fungsi.
// Artinya, jika kita mengubah nilai di dalam fungsi, itu tidak akan mempengaruhi nilai asli di luar fungsi.

let a = 10;
function modifyValue(x) {
  x = 20;
  console.log('Inside function:', x);
}
modifyValue(a);
console.log('Outside function:', a);

// Pass by Reference
// Pada tipe data objek (termasuk array), JavaScript mengirimkan referensi ke objek tersebut.
// Artinya, jika kita mengubah properti objek di dalam fungsi, itu akan mempengaruhi objek asli di luar fungsi.

let obj = { name: 'Alice', age: 25 };
function modifyObject(o) {
  o.age = 30;
  console.log('Inside function:', o);
}
modifyObject(obj);
console.log('Outside function:', obj);

// Kapan menggunakan Pass by Value dan Pass by Reference?
// - Gunakan Pass by Value untuk tipe data primitif jika Anda tidak ingin mengubah nilai asli.
// - Gunakan Pass by Reference untuk objek jika Anda ingin mengubah properti objek asli.
