let nilaiUjian = [];

for (let i = 0; i < 3; i++){
    nilaiUjian[i] = i * 2 + 55;
}

// Menghitung totol nilai
let totalNilai = 0;
for (let i = 0; i < nilaiUjian.length; i++) {
    totalNilai += nilaiUjian[i];
}

// Menghitung rata-rata
let rataRata = totalNilai / nilaiUjian.length;

// Menampilkan rata rata
console.log("Niliai ujian: ", nilaiUjian);
console.log("Rata-rata nilai ujian: ", rataRata);