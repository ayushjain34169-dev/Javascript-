const name ="ayush"
const repocount=50
// console.log(name + repocount+"value")//USE NHI KARNA CHAIYE
console.log(`hello my name is ${name} and my repocount is ${repocount}`);
const gameName= new String ('ayush-jain')
console.log(gameName[1]);//1 NUMBER KA PRINT HOGA 1 [Y]

console.log(gameName.__proto__);//FUNCTON BRACKET{} DETA H
console.log(gameName.length);//LENGTH DETA (5)
console.log(gameName.toUpperCase());//uppercase me deta h output AYUSHJAIN
console.log(gameName.charAt('2'));//2 number -pr kya h such as (u)
console.log(gameName.indexOf('y'));//index me kitne number or y
const newString=gameName.substring(0,4)//starting ke birds print
console.log(newString);
const anotherString = gameName.slice(-8,4)//slice peeche se - karta h 
console.log(anotherString);
const puraniString="       ayush     "
console.log(puraniString);
console.log(puraniString.trim());//space hat jata h
const url="https://ayush.com/ayush%20india"
console.log(url.replace('%20','-'))//replace karta h %20 ki jagah - kar dega
console.log(url.includes('ayush'))//yh batata h url me ayush h ya nhi h to tru nhi to false
console.log(gameName.split('-'));//string  type me aa jata 