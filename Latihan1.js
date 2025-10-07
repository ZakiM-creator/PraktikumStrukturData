// 1. Buat 2 variabel angka (angka1 dan angka2)
let angka1 = 8;
let angka2 = 6;

console.log("Angka1:", angka1, "Angka2:", angka2);

// 2. Tampilkan hasil operasi aritmatika
console.log("Penjumlahan: ", angka1 + angka2);      // 10 + 3 = 13
console.log("Pengurangan: ", angka1 - angka2);      // 10 - 3 = 7
console.log("Perkalian: ", angka1 * angka2);        // 10 * 3 = 30
console.log("Pembagian: ", angka1 / angka2);        // 10 / 3 ≈ 3.333
console.log("Sisa bagi: ", angka1 % angka2);        // 10 % 3 = 1

// 3. Buat variabel 'hasil' dan gunakan operator penugasan
let hasil = angka1;  // Mulai dengan nilai angka1 (10)
hasil += angka2;     // hasil = hasil + angka2 (10 + 3 = 13)
console.log("Hasil penambahan:", hasil);  // Output: 13

hasil -= angka2;     // hasil = hasil - angka2 (13 - 3 = 10)
console.log("Hasil pengurangan:", hasil); // Output: 10

hasil *= angka2;     // hasil = hasil * angka2 (10 * 3 = 30)
console.log("Hasil perkalian:", hasil);   // Output: 30

hasil /= angka2;     // hasil = hasil / angka2 (30 / 3 = 10)
console.log("Hasil pembagian:", hasil);    // Output: 10

hasil %= angka2;     // hasil = hasil % angka2 (10 % 3 = 1)
console.log("Sisa bagi:", hasil);          // Output: 1

// 4. Bandingkan kedua angka dengan operator perbandingan
console.log("angka1 == angka2:", angka1 == angka2);  // false (10 != 3)
console.log("angka1 > angka2:", angka1 > angka2);    // true (10 > 3)
console.log("angka1 < angka2:", angka1 < angka2);    // false (10 < 3)

// 5. Buat variabel boolean dan operasi logika
let benar = true;
let salah = false;

console.log("benar && salah:", benar && salah);  // false (keduanya harus true)
console.log("benar || salah:", benar || salah);  // true (salah satu true)
console.log("!benar:", !benar);                  // false (membalikkan nilai)
console.log("!salah:", !salah);                  // true (membalikkan nilai)