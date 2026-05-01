/*45 T R  V t r v F f G b $  */

function s(un){
   this.un=un 
   console.log("called")
}
function cu(use,email,pass){
    s.call(this,use)
    this.email=email
    this.pass=pass
    
}
const c=new cu("c","c@.com","123")
console.log(c)
