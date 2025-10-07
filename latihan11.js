class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    append(value) {
        const newNode = new Node(value);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
        console.log(quote(value) + ' berhasil ditambahkan.');
    }

    print() {
        if (this.head === null) {
            console.log("Daftar mahasiswa masih kosong.");
            return;
        }

        // Build an array of quoted names and join with arrow for cleaner output
        let current = this.head;
        const items = [];
        while (current !== null) {
            items.push(quote(current.value));
            current = current.next;
        }
        console.log('Daftar Mahasiswa: [ ' + items.join(' -> ') + ' ]');
    }

    delete(value) {
        if (this.head === null) {
            console.log("Gagal menghapus: Daftar masih kosong.");
            return;
        }

        if (this.head.value === value) {
            this.head = this.head.next;
            this.size--;
            console.log(`"${value}" berhasil dihapus dari daftar.`);
            return;
        }

        let current = this.head;
        let previous = null;

        while (current !== null && current.value !== value) {
            previous = current;
            current = current.next;
        }

        if (current === null) {
            console.log('Gagal menghapus: ' + quote(value) + ' tidak ditemukan dalam daftar.');
            return;
        }

        previous.next = current.next;
        this.size--;
        console.log(quote(value) + ' berhasil dihapus dari daftar.');
    }

    search(value) {
        if (this.head === null) {
            console.log("Daftar kosong, data tidak ditemukan.");
            return;
        }

        let current = this.head;
        let position = 1;
        while (current !== null) {
            if (current.value === value) {
                console.log(quote(value) + ' ditemukan pada posisi ke-' + position + '.');
                return;
            }
            current = current.next;
            position++;
        }

        console.log(quote(value) + ' tidak ditemukan dalam daftar.');
    }
}

// Helper to consistently quote names in output. Using a helper keeps changes in one place.
function quote(name) {
    return '"' + name + '"';
}

console.log("--- [Mulai Demonstrasi Tugas 1] ---");
const daftarMhsTugas1 = new LinkedList();
daftarMhsTugas1.append("Andi");
daftarMhsTugas1.append("Siti");
daftarMhsTugas1.append("Joko");
daftarMhsTugas1.print();
console.log("--- [Selesai Demonstrasi Tugas 1] ---\n");

console.log("--- [Mulai Aplikasi Menu Interaktif Tugas 2] ---");
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const daftarMhsInteraktif = new LinkedList();

function showMenu() {
    console.log("\n===== APLIKASI DAFTAR MAHASISWA =====");
    console.log("1. Tambah Data Mahasiswa");
    console.log("2. Hapus Data Mahasiswa");
    console.log("3. Cari Data Mahasiswa");
    console.log("4. Tampilkan Semua Data");
    console.log("5. Keluar");
    console.log("=====================================");
}

function mainApp() {
    showMenu();
    rl.question("Pilih menu (1-5): ", (pilihan) => {
        switch (pilihan) {
            case '1':
                rl.question("Masukkan nama mahasiswa untuk ditambahkan: ", (nama) => {
                    daftarMhsInteraktif.append(nama);
                    mainApp();
                });
                break;
            case '2':
                rl.question("Masukkan nama mahasiswa untuk dihapus: ", (nama) => {
                    daftarMhsInteraktif.delete(nama);
                    mainApp();
                });
                break;
            case '3':
                rl.question("Masukkan nama mahasiswa yang ingin dicari: ", (nama) => {
                    daftarMhsInteraktif.search(nama);
                    mainApp();
                });
                break;
            case '4':
                daftarMhsInteraktif.print();
                mainApp();
                break;
            case '5':
                console.log("Terima kasih telah menggunakan aplikasi. Sampai jumpa!");
                rl.close();
                break;
            default:
                console.log("Pilihan tidak valid. Silakan coba lagi.");
                mainApp();
                break;
        }
    });
}

mainApp();
