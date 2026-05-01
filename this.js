
const user={
    username:"ayush",
    price:999,
    welcoeMessage:function(){
        console.log(`${this.username},welcome towebsite`);
         console.log(this);
                 

    }
}
user.welcoeMessage()
user.username="chhotu"
console.log(this);

function chai(){
    console.log(this);
    
}
chai()

//arrow+++++++++++++++++++++++++++arrow+++++++++++++++

const ch=()=>{
    let name="ayush"
    console.log(this);
    
}
ch()


const add=(num1,num2)=>{
    return num1+num2
}
// console.log(add(3,4));



//dosraway arrow function
const add1=(num1,num2)=>num1+num2
console.log(add1(3,4));
//object me run
const add2=(num1,num2)=>({username:"ayush"})
console.log(add2(3,4));
