// =================================
// LATIHAN TIPE DATA PRIMITIVE
// =================================
// Tipe data primitive adalah tipe data dasar yang menyimpan nilai tunggal
// Seperti kotak kecil yang hanya bisa menyimpan satu barang

// 1. String - menyimpan huruf
let nama = "Andi";
console.log("String: ", nama);
// Hasil= String:  Andi
// Penjelasan: String menyimpan kata atau kalimat, selalu diapit tanda kutip

// Contoh baru: String dengan kalimat panjang
let alamat = "Jl. Kusuma Bangsa No. 9, Pekalongan";
console.log("String alamat: ", alamat);
// Hasil= String alamat:  Jl. Kusuma Bangsa No. 9, Pekalongan
// Penjelasan: String bisa menyimpan alamat, nama, atau teks apapun

// 2. Number - menyimpan angka (bilangan bulat atau desimal)
let umur = 20;
console.log("Number: ", umur);
// Hasil= Number:  20
// Penjelasan: Number untuk menyimpan nilai numerik

// Contoh baru: Number dengan desimal
let tinggi = 175.5;
console.log("Number tinggi: ", tinggi);
// Hasil= Number tinggi:  175.5
// Penjelasan: Number bisa menyimpan bilangan desimal

// 3. Boolean - menyimpan nilai benar (true) atau salah (false)
let isActive = true;
console.log("Boolean: ", isActive);
// Hasil= Boolean:  true
// Penjelasan: Boolean seperti saklar lampu, hanya ada 2 kondisi: nyala (true) atau mati (false)

// Contoh baru: Boolean untuk status
let sudahMenikah = false;
console.log("Boolean sudahMenikah: ", sudahMenikah);
// Hasil= Boolean sudahMenikah:  false
// Penjelasan: Boolean berguna untuk menyimpan status ya/tidak, benar/salah

// 4. Null - nilai kosong yang sengaja diberikan
let kosong = null;
console.log("Null: ", kosong);
// Hasil= Null:  null
// Penjelasan: Null seperti kotak kosong yang sengaja dikosongkan

// Contoh baru: Null untuk data yang belum ada
let nomorTelepon = null;
console.log("Null nomorTelepon: ", nomorTelepon);
// Hasil= Null nomorTelepon:  null
// Penjelasan: Null menunjukkan data memang sengaja dikosongkan atau belum diisi

// 5. Undefined - variabel yang dideklarasikan tapi belum diberi nilai
let belumDiisi;
console.log("Undefined: ", belumDiisi);
// Hasil= Undefined:  undefined
// Penjelasan: Undefined seperti kotak yang sudah disiapkan tapi lupa diisi

// Contoh baru: Undefined untuk variabel baru
let gaji;
console.log("Undefined gaji: ", gaji);
// Hasil= Undefined gaji:  undefined
// Penjelasan: Variabel yang sudah dibuat tapi belum diberi nilai akan otomatis undefined

// 6. Symbol - identifier unik yang tidak bisa diduplikasi
let id = Symbol("id");
console.log("Symbol: ", id);
// Hasil= Symbol:  Symbol(id)
// Penjelasan: Symbol seperti nomor seri unik yang tidak bisa sama dengan yang lain

// Contoh baru: Symbol untuk identifier berbeda
let passwordWifi = Symbol("passwordWifi");
console.log("Symbol: ", passwordWifi);
// Hasil= Symbol:  Symbol(passwordWifi)
// Penjelasan: Setiap Symbol selalu unik, bahkan dengan deskripsi yang sama

// 7. BigInt - untuk angka yang sangat besar (lebih dari Number biasa)
let big = 123456789012345678901234567890n;
console.log("BigInt: ", big);
// Hasil= BigInt:  123456789012345678901234567890n
// Penjelasan: BigInt untuk menyimpan angka raksasa yang tidak bisa ditampung Number biasa

// Contoh baru: BigInt untuk perhitungan besar
let populasiDunia = 8000000000000000000n;
console.log("BigInt populasiDunia: ", populasiDunia);
// Hasil= BigInt populasiDunia:  8000000000000000000n
// Penjelasan: BigInt berguna untuk data statistik atau perhitungan dengan angka sangat besar

// =================================
// LATIHAN TIPE DATA NON PRIMITIVE  
// =================================
// Tipe data non-primitive bisa menyimpan banyak nilai sekaligus
// Seperti lemari besar yang bisa menyimpan banyak barang

// 1. Object - menyimpan data dalam pasangan kunci-nilai
let mahasiswa = {
    nama: "Budi",
    umur: 21,
    jurusan: "Informatika"
};
console.log("Object: ", mahasiswa);
// Hasil= Object:  {nama: 'Budi', umur: 21, jurusan: 'Informatika'}
// Penjelasan: Object seperti kartu identitas yang berisi berbagai informasi tentang seseorang

// Contoh baru: Object untuk data mobil
let mobil = {
    merk: "Toyota",
    model: "Avanza",
    tahun: 2022,
    warna: "Putih",
    harga: 250000000
};
console.log("Object mobil: ", mobil);
// Hasil= Object mobil:  {merk: 'Toyota', model: 'Avanza', tahun: 2022, warna: 'Putih', harga: 250000000}
// Penjelasan: Object bisa menyimpan berbagai atribut tentang suatu entitas dalam satu tempat

// 2. Array - menyimpan kumpulan data dalam urutan tertentu
let angka = [1, 2, 3, 4, 5];
console.log("Array: ", angka);
// Hasil= Array:  [1, 2, 3, 4, 5]
// Penjelasan: Array seperti daftar yang berisi item-item dalam urutan tertentu

// Contoh baru: Array untuk daftar nama
let namaKelas = ["Alice", "Bob", "Charlie", "Diana", "Edward"];
console.log("Array namaKelas: ", namaKelas);
// Hasil= Array namaKelas:  ['Alice', 'Bob', 'Charlie', 'Diana', 'Edward']
// Penjelasan: Array berguna untuk menyimpan daftar item sejenis seperti daftar siswa

// 3. Function - blok kode yang bisa dipanggil berulang kali
function sapa(nama){
    return "Halo, " + nama + "!";
}
console.log("Function: ", sapa("Citra"));
// Hasil= Function:  Halo, Citra!
// Penjelasan: Function seperti mesin yang menerima input dan menghasilkan output

// Contoh baru: Function untuk perhitungan
function hitungLuas(panjang, lebar) {
    return panjang * lebar;
}
console.log("Function hitungLuas: ", hitungLuas(10, 5));
// Hasil= Function hitungLuas:  50
// Penjelasan: Function bisa menerima beberapa parameter dan melakukan perhitungan

// 4. Date - untuk menyimpan tanggal dan waktu
let sekarang = new Date();
console.log("Date: ", sekarang);
// Hasil= Date:  [tanggal dan waktu saat kode dijalankan]
// Penjelasan: Date seperti kalender dan jam digital yang menunjukkan waktu

// Contoh baru: Date untuk tanggal tertentu
let ulangTahun = new Date("2024-12-25");
console.log("Date ulangTahun: ", ulangTahun);
// Hasil= Date ulangTahun:  Wed Dec 25 2024 07:00:00 GMT+0700
// Penjelasan: Date bisa dibuat untuk tanggal spesifik, berguna untuk jadwal atau event

// 5. Map - menyimpan pasangan kunci-nilai dengan tipe kunci yang fleksibel
let map = new Map();
map.set("nama", "Dewi");
map.set("umur", 22);
console.log("Map: ", map);
// Hasil= Map:  Map(2) {'nama' => 'Dewi', 'umur' => 22}
// Penjelasan: Map seperti kamus yang menghubungkan kata (kunci) dengan artinya (nilai)

// Contoh baru: Map untuk menyimpan nilai siswa
let nilaiSiswa = new Map();
nilaiSiswa.set("Matematika", 85);
nilaiSiswa.set("Fisika", 90);
nilaiSiswa.set("Kimia", 88);
console.log("Map nilaiSiswa: ", nilaiSiswa);
// Hasil= Map nilaiSiswa:  Map(3) {'Matematika' => 85, 'Fisika' => 90, 'Kimia' => 88}
// Penjelasan: Map berguna untuk menyimpan relasi antara mata pelajaran dan nilainya

// 6. Set - menyimpan kumpulan nilai unik (tidak ada duplikasi)
let set = new Set([1, 2, 3, 3, 4]);
console.log("Set: ", set);
// Hasil= Set:  Set(4) {1, 2, 3, 4}
// Penjelasan: Set seperti kantong yang otomatis membuang barang duplikat

// Contoh baru: Set untuk hobi unik
let hobiMahasiswa = new Set(["membaca", "gaming", "olahraga", "membaca", "musik"]);
console.log("Set hobiMahasiswa: ", hobiMahasiswa);
// Hasil= Set hobiMahasiswa:  Set(4) {'membaca', 'gaming', 'olahraga', 'musik'}
// Penjelasan: Set otomatis menghilangkan duplikasi, berguna untuk menyimpan data unik