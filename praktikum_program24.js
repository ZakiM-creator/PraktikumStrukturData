//Stack dengan class
class Stack{
    constructor(){
        this.items = [];
    }

    //Tambah elemen kestack
    push(element){
        this.items.push(element);
    }

    //Hapus elemen teratas
    pop(){
        if(this.isEmpty()){
            return "stack kosong!";
        }
        return this.items.pop();
    }

    //Lihat elemen teratas
    peek(){
        if(this.isEmpty()){
            return "stack kosong!";
        }
        return this.items[this.items.length - 1];
    }

    //Cek apakah stack kosong
    isEmpty(){
        return this.items.length === 0;
    }

    //Ukuran stack
    size(){
        return this.items.length;
    }

    //menghapus semua elemen stack
    clear(){
        this.items = [];
    }

    //Tampilkan isi stack
    print(){
        return this.items.join("-> ");
    }
}

const stack = new Stack();
stack.push(10);
stack.push(20);
stack.pop();
console.log(stack);
console.log(stack.pop());