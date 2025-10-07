class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.size = 0;
    }

    enqueue(name) {
        const newNode = new Node(name);
        if (this.rear === null) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }
        this.size++;
        console.log(`"${name}" telah masuk ke dalam antrian.`);
    }

    dequeue() {
        if (this.front === null) {
            console.log("Antrian sudah kosong, tidak ada yang bisa keluar.");
            return null;
        }
        const removedNode = this.front;
        this.front = this.front.next;

        if (this.front === null) {
            this.rear = null;
        }

        this.size--;
        console.log(`"${removedNode.value}" telah keluar dari antrian untuk konsultasi.`);
        return removedNode.value;
    }

    print() {
        if (this.front === null) {
            console.log("\nSaat ini tidak ada mahasiswa dalam antrian.\n");
            return;
        }

        let current = this.front;
        let queueString = "\n--- ANTRIAN KONSULTASI SAAT INI ---\n";
        queueString += "DEPAN -> ";
        while (current !== null) {
            queueString += `[ ${current.value} ] -> `;
            current = current.next;
        }
        queueString += "BELAKANG\n-----------------------------------\n";
        console.log(queueString);
    }
}

console.log("===== MEMULAI SIMULASI ANTRIAN KONSULTASI DOSEN =====");

const antrianKonsultasi = new Queue();

antrianKonsultasi.print();

console.log("Mahasiswa mulai berdatangan...");
antrianKonsultasi.enqueue("Budi");
antrianKonsultasi.enqueue("Siti");
antrianKonsultasi.enqueue("Eko");

antrianKonsultasi.print();

console.log("Sesi konsultasi dimulai, mahasiswa pertama dipanggil...");
antrianKonsultasi.dequeue();

antrianKonsultasi.print();

console.log("Mahasiswa baru datang...");
antrianKonsultasi.enqueue("Dewi");

antrianKonsultasi.print();

console.log("Sesi konsultasi berlanjut...");
antrianKonsultasi.dequeue();
antrianKonsultasi.dequeue();
antrianKonsultasi.dequeue();

antrianKonsultasi.print();

console.log("Mencoba memanggil mahasiswa lagi...");
antrianKonsultasi.dequeue();

console.log("\n===== SIMULASI SELESAI =====");
