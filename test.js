// const mappedArr = arr.map((num) => num + 1);
// console.log(mappedArr);

// function diKaliTiga(arr) {
//     let sum = 0;
//     for(let i = 0; i < arr.length; i++) {
//         if(arr[i] % 2 === 0) {
//             const kaliTiga = arr[i] * 3;

//             return sum += kaliTiga;
//         }
//     }
    
//     return sum;
// }
// function diKaliTiga(num) {
//     if(num % 2 === 0) {
//         return num * 3;
//     }

//     return num;
// }

// function isOdd(num) {
//     return num % 2 !== 0;
// }
// const mappedArr = arr.filter(isOdd)
// const productOfAllNums = arr.reduce((total, currentItem) => {
//     return total * currentItem;
// }, 1);

function sumOfTripledEvens(arr) {
    return arr
        .map((num) => num % 2 === 0)
        .filter((num) => num * 3)
        .reduce((acc, cur) => acc + cur)
}

const arr = [1, 2, 3, 4, 5];
let productOfAllNums = sumOfTripledEvens(arr);
    
console.log(productOfAllNums);