// program.js

// 1. Memuat modul 'readline' bawaan dari Node.js.
// Modul ini khusus digunakan untuk membaca input baris per baris dari terminal.
const readline = require('readline');

// 2. Membuat antarmuka (interface) untuk berkomunikasi dengan terminal.
// 'process.stdin' adalah aliran input standar (keyboard Anda).
// 'process.stdout' adalah aliran output standar (layar terminal Anda).
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 3. Mengajukan pertanyaan kepada pengguna dan menunggu input.
// Fungsi ini akan menampilkan teks pertanyaan, lalu menunggu pengguna mengetik sesuatu dan menekan Enter.
console.log("Selamat datang di program input sederhana!");
rl.question('Silakan masukkan nama Anda: ', (nama) => {
  // Blok kode ini (callback function) akan dieksekusi SETELAH pengguna memberikan input.
  // Variabel 'nama' akan berisi teks apa pun yang diketik oleh pengguna.
  
  console.log(`-----------------------------------------`);
  console.log(`Halo, ${nama}! Senang bertemu dengan Anda.`);
  console.log(`Anda baru saja memasukkan sebuah nilai melalui terminal.`);

  // 4. Menutup antarmuka readline.
  // Ini sangat penting, karena jika tidak ditutup, program akan terus berjalan dan menunggu input selanjutnya.
  rl.close();
});
