// Deklarasi array
const daftarTeman = ['Lembonk', 'Sahroni', 'Junaid', 'Miran'];
const namaDesa = ['Desa Z', 'Desa Y', 'Desa X', 'Desa W'];

// Mencari elemen menggunakan indexOf()
const indexSahroni = daftarTeman.indexOf('Sahroni');
console.log('Index Sahroni: ', indexSahroni); // Output: 1

// Mencaru elemen menggunakan lastIndexOf()
const indexMiran = daftarTeman.lastIndexOf('Miran');
console.log('Index Miran: ', indexMiran); // Output: 3

// Mencari elemen menggunakan includes()
const addJunaid = daftarTeman.includes('Junaid');
console.log('Apakah Junadi ada dalam daftar teman? ', addJunaid); // Output: true

const addDesaE = namaDesa.includes('Desa E');
console.log('Apakah Desa E ada dalam daftar desa? ', addDesaE); // Output: false
