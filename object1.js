
const mysym=Symbol("key1")
const j ={
    name:"ayush",
    "full name":"ayush jain",
    [mysym]:"mykey1",
    age:15,
    location:"jaipur",
    email:"ayushjao99@.com",
    isloggedIn:false,
    lastloindays:["monday","saturday"]

 }
// console.log(j)
// console.log(j["full name"]);
console.log(j[mysym]);

//+++++++++++change k liye
j.email="chho@.com"
// Object.freeze(j)
j.email="piyus.com"
console.log(j);

//++++++++++function create in object++++++
j.greeting=function(){
    console.log("hell ");
    
};
console.log(j.greeting())

j.greetingt=function(){
    console.log(`hello j ,${this.name}`)
};
console.log(j.greetingt())
