var buah = ["Apel", "Mangga", "Pisang", "Jeruk"];

// Mencari elemen
console.log("Index Pisang: ", buah.indexOf("Pisang")); // 2
console.log("Apakah ada Mangga? ", buah.includes("Mangga")); // true

// mencari elemen dengan 2 variabel
var names = ["David", "Mike", "Cynthia", "Raymond", "Clayton", "Mike", "Jennifer"];
var search = "Mike";
var firstPos = names.indexOf(search);
console.log("First found " + search + " at position " + firstPos);
var lastPos = names.lastIndexOf(search);
console.log("Last found " + search + " at position " + lastPos);