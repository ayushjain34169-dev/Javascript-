//kis tarh data ko memory me rakha jata or acces kiya jata j iske liye do categriy h
//primitve
//non-primitive (refrence type)
//primitve 
const score=100
const scorevalue=100.3//esme float nhi hota number hi chalta h
const isloggedIn=false
const outsideTemp=null
let userEmail;
const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id===anotherId)
// const  bigNumber=87879809569685656464656564646
// console.log(bigNumber)

//non-primitive
//array
const heros=["shaktiman","doga","hahh"];
// console.log(heros)
//object
let myobj = {
     name:"ayush jain",
     age:21,
}
// console.log(myobj)
//function
const myFunction=function(){
    console.log("hellow world")
}
//non-primitive
 console.log(typeof id )
 //+++++++++++++++++++++++++++++++++++++++++++
//stack (primitive),heap(non-primitive)
let myyoutubechannel="ayushjainshastri"
  let anotherechannel=myyoutubechannel
  anotherechannel="ayushjain" 
  console.log(myyoutubechannel)
  console.log(anotherechannel)

  let userone={
emil:"ayush@.com",
upi:"user@ybl"
  }
  let userTwo=userone
  userTwo.email="cho@anotherId.com"
  console.log(userone.useremail)
  console.log(userTwo.email)