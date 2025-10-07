// penerapan DoublyLinkedList menggunakan class

// Langah 1 - Membuat Struktur Node
class Node{
    constructor(value){
        this.value = value; //data disimpam
        this.next = null; // link ke node berikutnya
        this.prev = null; // link ke node sebelumnya
    }
}

// Langkah 2 - Membuat kelas DoublyLinkedList
class DoublyLinkedList{
    constructor(){
        this.head = null; // node pertama
        this.tail = null; // node terakhir
        this.length = 0; // jumlah elemen
    }

    // Langkah 3 - Menambahkan Elemen (append)
    append (value) {
        let newNode = new Node(value);

        if (!this.head){ // jika list kosong
            this.head = newNode;
            this.tail = newNode;
        } else{ // Jika sudah ada elemen
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
        this.length++;
        return this;
    }

   insertAt(position, value) {
        // Cek jika posisi tidak valid
        if (position < 0 || position > this.length) {
            console.error("Error: Posisi penyisipan di luar jangkauan.");
            return false;
        }

        // Jika menyisipkan di awal (posisi 0)
        if (position === 0) {
            const newNode = new Node(value);
            if (!this.head) { // Jika list kosong
                this.head = newNode;
                this.tail = newNode;
            } else {
                newNode.next = this.head;
                this.head.prev = newNode;
                this.head = newNode;
            }
            this.length++;
            return true;
        }

        // Jika menyisipkan di akhir
        if (position === this.length) {
            return this.append(value) ? true : false;
        }

        // Jika menyisipkan di tengah
        const newNode = new Node(value);
        let current = this.head;
        let index = 0;

        while (index < position) {
            current = current.next;
            index++;
        }

        let previous = current.prev;
        previous.next = newNode;
        newNode.prev = previous;
        newNode.next = current;
        current.prev = newNode;
        
        this.length++;
        return true;
    }

    // FUNGSI BARU: Menghapus node dari posisi tertentu
    removeAt(position) {
        // Cek jika posisi tidak valid
        if (position < 0 || position >= this.length) {
            console.error("Error: Posisi penghapusan di luar jangkauan.");
            return null;
        }

        let removedNode;
        // Jika menghapus node pertama (head)
        if (position === 0) {
            removedNode = this.head;
            if (this.length === 1) {
                this.head = null;
                this.tail = null;
            } else {
                this.head = this.head.next;
                this.head.prev = null;
                removedNode.next = null; // Membersihkan pointer
            }
        } else if (position === this.length - 1) { // Jika menghapus node terakhir (tail)
            removedNode = this.tail;
            this.tail = this.tail.prev;
            this.tail.next = null;
            removedNode.prev = null; // Membersihkan pointer
        } else { // Jika menghapus node di tengah
            let current = this.head;
            let index = 0;
            while(index < position) {
                current = current.next;
                index++;
            }
            removedNode = current;
            let previousNode = removedNode.prev;
            let nextNode = removedNode.next;

            previousNode.next = nextNode;
            nextNode.prev = previousNode;

            // Membersihkan pointer
            removedNode.next = null;
            removedNode.prev = null;
        }
        
        this.length--;
        return removedNode.value;
    }

    // FUNGSI BARU: Mencari node berdasarkan nilai
    find(value) {
        let current = this.head;
        let index = 0;
        while (current) {
            if (current.value === value) {
                console.log(`Nilai '${value}' ditemukan pada posisi ke-${index + 1} (index ${index}).`);
                return current;
            }
            current = current.next;
            index++;
        }
        console.log(`Nilai '${value}' tidak ditemukan dalam daftar.`);
        return null;
    }

    //Mencetak List Maju
    printForward(){
        let current = this.head;
        let result = "";
        while (current){
            result += current.value + " <-> ";
            current = current.next;
        }
        console.log(result + "null");
    }

    //Mencetak List Mundur
    printBackward(){
        let current = this.tail;
        let result = "";
        while(current){
            result += current.value + " <-> ";
            current = current.prev;
        }
        console.log(result + "null");
    }
}

// 1. Membuat list baru untuk daftar nama mahasiswa
console.log("=== MEMBUAT DAFTAR MAHASISWA ===");
const daftarMahasiswa = new DoublyLinkedList();
const namaMahasiswa = [
    "Ahmad Budi Santoso",
    "Citra Dewi Lestari",
    "Eko Prasetyo Wibowo",
    "Fitriani Indah Permata",
    "Gunawan Suryaatmaja"
];

// 2. Menambahkan semua nama ke dalam daftar
namaMahasiswa.forEach(nama => {
    daftarMahasiswa.append(nama);
});
console.log("Semua nama mahasiswa berhasil ditambahkan.");

// 3. Cetak maju & mundur untuk verifikasi
console.log("\n=== DAFTAR AWAL MAHASISWA ===");
console.log("Cetak Maju:");
daftarMahasiswa.printForward();
console.log("Cetak Mundur:");
daftarMahasiswa.printBackward();
console.log("Panjang Daftar:", daftarMahasiswa.length);

// 4. Hapus nama di posisi ke-3 (yaitu pada index 2)
console.log("\n=== MENGHAPUS MAHASISWA DI POSISI KE-3 ===");
// Posisi ke-3 dalam hitungan manusia berarti index ke-2 dalam pemrograman (0, 1, 2)
const namaDihapus = daftarMahasiswa.removeAt(2);
console.log(`Nama yang dihapus: "${namaDihapus}"`);

// 5. Cetak ulang daftar setelah penghapusan
console.log("\n=== DAFTAR SETELAH PENGHAPUSAN ===");
console.log("Cetak Maju:");
daftarMahasiswa.printForward();
console.log("Cetak Mundur:");
daftarMahasiswa.printBackward();
console.log("Panjang Daftar:", daftarMahasiswa.length);

// Contoh penggunaan fungsi find dan insertAt
console.log("\n=== CONTOH FUNGSI LAIN ===");
daftarMahasiswa.find("Citra Dewi Lestari");
console.log("Menyisipkan 'Zulham Arif' di posisi ke-2 (index 1)...");
daftarMahasiswa.insertAt(1, "Zulham Arif");
daftarMahasiswa.printForward();
