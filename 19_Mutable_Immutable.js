// Mutable dan Immutable
// Mutable: Objek yang dapat diubah setelah dibuat.
// Immutable: Objek yang tidak dapat diubah setelah dibuat.

// Kenapa ada?
// - Untuk menjaga konsistensi dan mencegah perubahan yang tidak diinginkan.
// - Memudahkan debugging dan pemahaman alur data.

// Contoh
const arr = [1, 2, 3];
arr.push(4); // Mutable
console.log(arr); // Output: [1, 2, 3, 4]

const str = 'Hello';
str[0] = 'h'; // Immutable
console.log(str); // Output: Hello

// Kesimpulan
// - Mutable: Array dapat diubah setelah dibuat.
// - Immutable: String tidak dapat diubah setelah dibuat.

// Contoh lengkap
const person = {
  name: 'Alice',
  age: 25,
};
person.age = 26; // Mutable
console.log(person); // Output: { name: 'Alice', age: 26 }

const name = 'Alice';
name = 'Bob'; // Immutable
console.log(name); // Error: Assignment to constant variable.

// Array dan Object Immutable dapat menggunakan dan menerapkan metode seperti Object.freeze() untuk mencegah perubahan.
// Istilahnya adalah shallow freeze bisa menggunakan ... spread operator tetapi tidak akan membekukan objek di dalamnya (tidak bisa jika nested)

// Contoh
const obj = {
  a: 1,
  b: 2,
  c: {
    d: 3,
  },
};

const frozenObj = Object.freeze({
  ...obj,
  c: Object.freeze({
    ...obj.c,
  }),
});

frozenObj.a = 10; // Tidak akan mengubah nilai
frozenObj.c.d = 20; // Tidak akan mengubah nilai

console.log(frozenObj); // Output: { a: 1, b: 2, c: { d: 3 } }

// Deep Freeze
function deepFreeze(obj) {
  const propNames = Object.getOwnPropertyNames(obj);
  for (let name of propNames) {
    const prop = obj[name];
    if (typeof prop === 'object' && prop !== null) {
      deepFreeze(prop);
    }
  }
  return Object.freeze(obj);
}

const deeplyFrozenObj = deepFreeze({
  a: 1,
  b: 2,
  c: {
    d: 3,
  },
});

deeplyFrozenObj.c.d = 20; // Tidak akan mengubah nilai
console.log(deeplyFrozenObj); // Output: { a: 1, b: 2, c: { d: 3 } }
