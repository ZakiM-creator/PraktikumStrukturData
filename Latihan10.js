var Mahasiswa = {
    nama: "Muhammad Zaki Musyaffa",
    npm: "60324021",
    jurusan: "Informatika",
    angkatan: 1945,
    alamat: "Jl. Nusa Indah no 05, Gamer",
    hp: 628123456789
};

console.log("Menampilkan semua field dalam record Mahasiswa")
console.log(Mahasiswa);
console.log();

console.log("Akses dan tampilkan nama mahasiswa dan alamat saja")
console.log("Nama: " + Mahasiswa.nama);
console.log("Alamat: " + Mahasiswa.alamat);
console.log();

console.log("Tambahkan field baru email dengan alamat email kamu.")
Mahasiswa.email = "muhammad.zaki.musyaffa24021@mhs.uingusdur.ac.id";
console.log(Mahasiswa.email);
console.log();

Mahasiswa.angkatan = "2025";
console.log("Ubah niali field angkatan: " + Mahasiswa.angkatan);
console.log(); 

delete Mahasiswa.jurusan;
console.log(Mahasiswa);