function say (){
    console.log("a");
    
}
say()

function add (num1,num2){
    console.log(num1+num2);
    
}
add(3,5)

// function addnum(num1,num2){
//     let result = num1+num2
//     return result
// }
// const result=addnum(3,5)
// console.log("result",result);

function addnum(username){
    return`${ username} just loogin`
    
}

console.log(addnum("A"))