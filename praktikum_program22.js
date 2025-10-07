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

//Uji Program
let dll = new DoublyLinkedList();

dll.append("ARI");
dll.append("BAGUS");
dll.append("CANTIKA");

console.log("Cetak maju: ");
dll.printForward();

console.log("Cetak mundur: ");
dll.printBackward();