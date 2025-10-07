class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class CircularDoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    append(value) {
        const newNode = new Node(value);

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
            newNode.next = this.head;
            newNode.prev = this.tail;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            newNode.next = this.head;
            this.head.prev = newNode;
            this.tail = newNode;
        }
        this.length++;
    }

    insert(position, value) {
        if (position < 0 || position > this.length) return false;

        if (position === 0) {
            if (!this.head) {
                this.append(value);
                return true;
            }
            const newNode = new Node(value);
            newNode.next = this.head;
            newNode.prev = this.tail;
            this.head.prev = newNode;
            this.tail.next = newNode;
            this.head = newNode;
            this.length++;
            return true;
        }

        if (position === this.length) {
            this.append(value);
            return true;
        }

        const newNode = new Node(value);
        let current = this.head;
        for (let i = 0; i < position; i++) {
            current = current.next;
        }
        let previous = current.prev;
        
        previous.next = newNode;
        newNode.prev = previous;
        newNode.next = current;
        current.prev = newNode;

        this.length++;
        return true;
    }

    removeAt(position) {
        if (position < 0 || position >= this.length) return null;

        let removedNode;

        if (this.length === 1) {
            removedNode = this.head;
            this.head = null;
            this.tail = null;
        } else if (position === 0) {
            removedNode = this.head;
            this.head = this.head.next;
            this.head.prev = this.tail;
            this.tail.next = this.head;
        } else if (position === this.length - 1) {
            removedNode = this.tail;
            this.tail = this.tail.prev;
            this.tail.next = this.head;
            this.head.prev = this.tail;
        } else {
            let current = this.head;
            for (let i = 0; i < position; i++) {
                current = current.next;
            }
            removedNode = current;
            current.prev.next = current.next;
            current.next.prev = current.prev;
        }

        this.length--;
        return removedNode.value;
    }

    search(value) {
        if (!this.head) return -1;
        let current = this.head;
        let index = 0;
        do {
            if (current.value === value) return index;
            current = current.next;
            index++;
        } while (current !== this.head);
        return -1;
    }

    size() {
        return this.length;
    }

    isEmpty() {
        return this.length === 0;
    }

    print() {
        if (this.isEmpty()) {
            console.log("List kosong.");
            return;
        }
        let result = "HEAD <-> ";
        let current = this.head;
        do {
            result += current.value + " <-> ";
            current = current.next;
        } while (current !== this.head);
        console.log(result + "TAIL (kembali ke HEAD)");
    }
}

console.log("================================================");
console.log("  SIMULASI 1: ANTRIAN MELINGKAR (CIRCULAR QUEUE) ");
console.log("================================================");

const antrianLoket = new CircularDoublyLinkedList();

function masukAntrian(pelanggan) {
    console.log('[MASUK] Pelanggan "' + pelanggan + '" masuk antrian.');
    antrianLoket.append(pelanggan);
    process.stdout.write("Status Antrian: ");
    antrianLoket.print();
}

function layaniAntrian() {
    if (antrianLoket.isEmpty()) {
        console.log("[LAYANI] Tidak ada pelanggan dalam antrian.");
        return;
    }
    const pelangganDilayani = antrianLoket.removeAt(0);
    console.log('[LAYANI] Pelanggan "' + pelangganDilayani + '" selesai dilayani.');
    process.stdout.write("Status Antrian: ");
    antrianLoket.print();
}

masukAntrian("Andi");
masukAntrian("Budi");
masukAntrian("Cici");
console.log("\n");
layaniAntrian();
layaniAntrian();
console.log("\n");
masukAntrian("Dedi");
layaniAntrian();
layaniAntrian();
layaniAntrian();

console.log("\n\n================================================");
console.log("   SIMULASI 2: GAME OPER BENDA (HOT POTATO)    ");
console.log("================================================");

function gameOperBenda(playerNames) {
    console.log("Pemain yang bergabung: " + playerNames.join(", "));
    console.log("--- Permainan Dimulai! ---\n");

    const lingkaranPemain = new CircularDoublyLinkedList();
    playerNames.forEach(name => lingkaranPemain.append(name));

    let ronde = 1;
    while (lingkaranPemain.size() > 1) {
        const operan = Math.floor(Math.random() * 10) + 1;
        console.log('Ronde ' + ronde + ': Benda dioper sebanyak ' + operan + ' kali...');

        let pemainSial = lingkaranPemain.head;
        for (let i = 0; i < operan; i++) {
            pemainSial = pemainSial.next;
        }
        
        const namaPemainKeluar = pemainSial.value;
        const posisiKeluar = lingkaranPemain.search(namaPemainKeluar);
        lingkaranPemain.removeAt(posisiKeluar);
        
        console.log('>> "' + namaPemainKeluar + '" keluar dari permainan!');
        process.stdout.write("Pemain tersisa: ");
        lingkaranPemain.print();
        console.log("\n");
        ronde++;
    }

    const pemenang = lingkaranPemain.head.value;
    console.log("--- Permainan Selesai! ---");
    console.log('🏆 Pemenangnya adalah: ' + pemenang + '! 🏆');
}

const daftarPemain = ["Eko", "Fara", "Gilang", "Hana", "Indra", "Jeni"];
gameOperBenda(daftarPemain);