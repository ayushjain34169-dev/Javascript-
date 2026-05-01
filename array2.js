const marvel_heros=["thor","ironmen","spiderman"]
const dc_heros=["superman","flash","batman"]
marvel_heros.push(dc_heros)
// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);
//concat method
marvel_heros.concat(dc_heros)
// console.log(marvel_heros);
//ek sath  lane ke liye new variable crate karna padega
const allheros=marvel_heros.concat(dc_heros)
// console.log(allheros);
//[...]=spread method used 
const all_new_heros=[...marvel_heros,...dc_heros]
// console.log(all_new_heros);
// ek sath lane ke liye

const another_array=[1,2,3,[4,5,6,],7,[6,7,[4,5]]]
const real_another_array=another_array.flat(Infinity)
// console.log(real_another_array);

const a= marvel_heros.flat(Infinity)
// console.log(a);

console.log(Array.isArray("ayush"));
console.log((Array.from("ayush")));
//+++++++++++++
console.log(Array.from({name: "Ayush"}));
console.log(Array.from(Object.values({name: "Ayush"})));

const obj={ayush:"value"};
console.log(Array.from(Object.keys(obj)));
//+++ of Array.of  {3 ko jodne ke liye}
let s1=100
let s2=200
let s3=300
console.log(Array.of(s1,s2,s3));








 

