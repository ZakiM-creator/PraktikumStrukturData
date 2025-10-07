class Stack{
    constructor(){
        this.items = []; //aray untuk menyimpan elemenStack
    } 

    //Menambahkan elemen ke stack
    push(element) {
        this.items.push(element);
    }

    //Menghapus elemen teratas
    pop(){
        if(this.isEmpty()){
            return "Stack kosong!";
        }
        return this.items.pop();
    }

    //Melihat elemen teratas
    peek(){
        if(this.isEmpty());{
            return "Stack kosong!";
        }
        return this.items[this.items.length - 1];
    }

    //mengecek apakah stack kosong
    isEmpty(){
        return this.items.length === 0;
    }

    //menampilkan seluruh isi stack
    printStack(){
        console.log(this.items.join(" <- "));
    }
}

//contoh penggunaan
let stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
stack.printStack(); //output: 10 <- 20 <-30

console.log("Teratas: ", stack.peek()); //output= teratas: 30
console.log("Pop: ", stack.pop()); //output= Pop: 30
stack.printStack(); //output: 10 <- 20