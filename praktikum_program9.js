// Membuat array dengan cara literal
var buah  = ["Apel", "Mangga", "Pisang", "Jeruk"];
console.log("Daftar Buah: ", buah);

// Membuat array dengan constructor
var angka = new Array(10, 20, 30, 40, 50);
console.log("Daftar Angka: ", angka);

//Membuat array dari string
var sentence = "the quick brown fox jumped over the lazy dog"; //Rubah cokelat yang lincah melompat di atas anjing yang malas.
var words = sentence.split(" ");
for (var i = 0; i < words.length; ++i){
console.log("word " + ": " + words[i]);
}