// Membuat array dengan nama mahasiswa
let mahasiswa = ["wowo", "owi", "jibren", "megawati"];
console.log("Array awal: ", mahasiswa);

// Menambahkan elemen nama kelas di akhir array
mahasiswa.push ("Kelas atas");
console.log("Setelah push: ", mahasiswa);

// Menambahkan elemen "Angkatan" diawal array
mahasiswa.unshift("Angkatan");
console.log("Setelah unshift: ", mahasiswa);

// Menghapus elemen terakhir dari array
mahasiswa.pop();
console.log("Setelah pop: ", mahasiswa);

// Menghapus elemen pertama dari array
mahasiswa.shift();
console.log("Setelah shift: ", mahasiswa);

// Menghapus elemen ke da (index 1) menggunakan splice
mahasiswa.splice(1, 1);
console.log("Setelah splice: ", mahasiswa);

// Menampilkan hasil akhir array
console.log("Array akhir: ", mahasiswa);