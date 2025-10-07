// Node
class Node{
    constructor(value){
        this.value = value; // data yang disimpan
        this.next = null; // pointer ke node berikutnya
    }
}

// Linked List
class LinkedList{
    constructor(){
        this.head = null; // awal linked list
        this.length = 0; // jumlah node
    }

    // perintah fungsi operasi

    //Tambah node di akhir
    append(value){
        const newNode = new Node (value);

        if(!this.head){
            this.head = newNode;
        } else{
            let current = this.head;
            while (current.next){
                current = current.next;
            }
            current.next = newNode;
        }

        this.length++;
    }

    // insert pada posisi tertentu
    insert(position, value){
        if(position < 0 || position > this.length) return false;

        const newNode = new Node (value);

        if (position === 0){
            newNode.next = this.head;
            this.head = newNode;
        }else{
            let current = this.head;
            let prev = null;
            let index = 0;
            while (index < position){
                prev = current;
                current = current.next;
                index++;
            }

            newNode.next = current;
            prev.next = newNode;
        }

        this.length++;
        return true;
    }

    // Hapus node berdasarkan posisi
    removeAt(position){
        if (position < 0 || position >= this.length) return null;

        let current = this.head;

        if (position === 0){
            this.head = current.next;
        }else{
            let prev = null;
            let index = 0;

            while (index < position){
                prev = current;
                current = current.next;
                index++;
            }

            prev.next = current.next;
        }

        this.length--;
        return current.value;
    }

    // Hapus berdasarkan nilai
    remove (value){
        const index = this.indexOf(value);
        return this.removeAt(index);
    }

    // Cari index dari nilai
    indexOf(value){
        let current = this.head;
        let index = 0;

        while (current){
            if (current.value === value) return index;
            current = current.next;
            index++;
        }

        return -1;
    }

    // Mengecek apakah kosong
    isEmpty(){
        return this.length === 0;
    }


    //konversi ke string
    toString(){
        let current = this.head;
        let result = "";

        while (current){
            result += current.value + (current.next ? " -> ": "");
            current = current.next;
        }
        return result;
    }
    
    // Cetak ke console
    print(){
        console.log(this.toString());
    }
}

// Contoh penggunaan untuk melihat output
const list = new LinkedList();
list.append(10);
list.append(20);
list.insert(1, 15);
list.print(); // output: 10 -> 15 -> 20
console.log('isEmpty:', list.isEmpty()); // output: false