// Break dan Continue sangat penting dalam pengendalian alur program
// Mereka memungkinkan Anda untuk mengubah alur eksekusi loop dengan cara yang lebih fleksibel.

// Contoh penggunaan Break
for (let i = 0; i < 5; i++) {
  if (i === 3) {
    break;
  }
  console.log('Break Count is: ' + i);
}

// Contoh penggunaan Continue
for (let i = 0; i < 5; i++) {
  if (i === 2) {
    continue;
  }
  console.log('Continue Count is: ' + i);
}

// TIPS
// 1. Gunakan Break untuk menghentikan loop lebih awal jika kondisi tertentu terpenuhi.
// 2. Gunakan Continue untuk melewatkan iterasi saat ini dan melanjutkan ke iterasi berikutnya.

// Kapan menggunakan ?
// Gunakan Break ketika Anda ingin menghentikan loop lebih awal
// Gunakan Continue ketika Anda ingin melewatkan iterasi saat ini
// dan melanjutkan ke iterasi berikutnya.
