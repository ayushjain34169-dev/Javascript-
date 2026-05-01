//oject
/*45 T R  V t r v F f G b $  */
const user={
    username:"ayush",
    l:6,
    s:true,
   getUserDetails:function(){
    // console.log("jain");
    //console.log(`usen:${this.username}`);
    console.log(this);
    
   }

}
console.log(user.username);
//console.log(user.getUserDetails());
console.log(this);

function User(username,lo,islo){
  
    this.username=username;
    this.lo=lo;
    this.islo=islo;
     this.j=function(){
        console.log(`w${this.username}`);
        
     }
    return this



}
const u=User("ayush",12,true)
const u2=User("jain",11,false)
console.log(u);





