
//constructor base
/*class user{
    constructor(email,password){
    this.email=email;
    this.password=password
}
get email(){
    return this._email.toUpperCase()

}
set email(value){
    this._email=value
}
get password(){
    return this._password.toUpperCase()

}
set password(value){
    this._password=value
}
}
const ayush = new user("ayush@.co","abc")
console.log(ayush.password);*/


////function base
/*function user(email,password){
    this.email=email;
    this.password=password

 Object.defineProperty(this,'email',{
    })
Object.defineProperty(this,'password',{

})

}  
const chai=new user("ayush@155.com",'abc')
console.log((chai.password));*/



///object based
const user={
    _email:'ayuah@.com',
    _password:'abc',

    get email(){
        return this._email.toUpperCase()
    },
    set email(value){
        this._email=value
    }
}
const tea =Object.create(user)
console.log(tea.email)
 
