const myarr=[0,1,2,3,4,5]
const myheros=["shaktiman","nagraj"]
const myarr2=new Array(1,2,3,4)
// console.log(myarr[1])
// console.log(myheros)
// console.log(myarr2);
//array methods
myarr.push(6)//jodta h 
console.log(myarr)
myarr.pop()
console.log(myarr);//hatata h
myarr.unshift(7)//aage jodta h
console.log(myarr);
myarr.shift()//hatata h
console.log(myarr);
console.log(myarr.includes(3));
console.log(myarr.indexOf(2));
//+++++join++++type of change karta h output bhi aayega
const newarr=myarr.join()
console.log(myarr);
console.log(newarr);
console.log(typeof myarr)//typeof object
console.log(typeof newarr);//typeof string;

console.log("A",myarr);
const myn1=myarr.slice(1,3)
console.log(myn1);
console.log("B",myarr);
const myn2=myarr.splice(1,3);
console.log("C",myarr);//original array dega kyoli splice ke andar h 

console.log(myn2);
//slice and splice me yha difference h ki slice ko diya 1 se 3 output me 1 se 2 degi or splice ko diya 1 se 3 to output me 1 se 3 dega










