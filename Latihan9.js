// Membuat array berisi 5 nama teman sekelas
let temanSekelas = ['nana', 'miya', 'agus', 'jilong', 'wanwan'];

// Menambahkan 2 nama di akhir array
temanSekelas.push('Aden', 'Papai');

// Menambahkan 1 nama di awal array
temanSekelas.unshift('listo');

// Menghapus nama terakhir menggunakan pop()
temanSekelas.pop();

// Menampilkan semua nama menggunakan loop for...of
for (let nama of temanSekelas){
    console.log(nama);
}

// Mencari index dari salah satu nama di array
let indexagus = temanSekelas.indexOf('agus');
console.log('Index agus: ', indexagus);

// Mengurutkan nama-nama secara alfabet
temanSekelas.sort();
console.log('Nama teman sekelas setelah diurutkan: ', temanSekelas);
