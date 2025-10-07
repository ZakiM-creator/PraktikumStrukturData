// Fungsi konstruktor untuk objek Mahasiswa
function Mahasiswa(nama, nim, jurusan, angkatan) {
    this.nama = nama;
    this.nim = nim;
    this.jurusan = jurusan;
    this.angkatan = angkatan;
    
    this.tampilkanData = function() {
        console.log(`Nama: ${this.nama}, NIM: ${this.nim}, Jurusan: ${this.jurusan}, Angkatan: ${this.angkatan}`);
    };
    
    this.ubahJurusan = function(jurusanBaru) {
        this.jurusan = jurusanBaru;
    };
    
    this.tampilkanAngkatan = function() {
        console.log("Angkatan: " + this.angkatan);
    };
}

// Membuat objek mahasiswa
const mahasiswa1 = new Mahasiswa('wowo', '1234', 'pertahanan syariah', '1999');
const mahasiswa2 = new Mahasiswa('pakde owi', '1312', 'perhutanan gundul', '1998');
const mahasiswa3 = new Mahasiswa('roni', '2211', 'ilmu licik', '2004');

// Menampilkan data mahasiswa
mahasiswa1.tampilkanData();
mahasiswa2.tampilkanData();
mahasiswa3.tampilkanData();

// Menampilkan angkatan mahasiswa
mahasiswa1.tampilkanAngkatan();
mahasiswa2.tampilkanAngkatan();
mahasiswa3.tampilkanAngkatan();