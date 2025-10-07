var angkaAcak = [40, 10, 5, 80, 20];
console.log("Sebelum sort: ", angkaAcak);

angkaAcak.sort((a,b) => a - b); //Ansending atau dari kecil ke besar    
console.log("Setelah sort ascending: ", angkaAcak);

angkaAcak.sort.apply((a,b) => b - a); //Descending atau dari besar ke kecil
console.log("Setelah sort descending: ", angkaAcak);

var nums = [1, 2, 3, 4, 5];
nums.reverse(); //Pembalikan urutan array
console.log(nums); // Output: [5, 4, 3, 2, 1]