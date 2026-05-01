const tinderuser={}
// console.log(tinderuser)
tinderuser.id="123abc"
tinderuser.name="ayush"
tinderuser.isloggedin=false
console.log(tinderuser);

const regularuser={
    email:"soll.com",
    fullname:{
        username:{
            firstname:"ayush",
            lastname:"jain"
        }

    }
}
console.log(regularuser.fullname.username.firstname.lastname);

const obj1={1:"a",2:"b"}
const obj2={3:"c",4:"d"}
const  obj3={5:"e",6:"f"}

// const obj4=Object.assign({},obj1,obj2,obj3)
//2 way spread 
const obj4={...obj1,...obj2,...obj3}
console.log(obj4);

console.log(Object.keys(tinderuser));
console.log(Object.values(tinderuser));
console.log(Object.entries(tinderuser));
console.log(tinderuser.hasOwnProperty('isloggedin'));



