const arr=[1,2,3,4,5]
for (const num of arr){
    // console.log(num);
}
//string
const grret="helloworld"
for (const g of grret){
    // console.log(`each char is${g}`);
    
}
const map = new Map()
map.set('IN',"INDIA")
map.set('usa',"UNITED STATES OF AMERICAN")
map.set("fr","FRANCE")
map.set('IN',"INDIA")

// console.log(map);
//map  in for loop

for(const [key,value] of map){
    // console.log(key,':-',value);
    
}
const ayush={
    age:'19',
    city:'aligarh',
    nearcity:'mathura'
}

for(const jain in ayush){
    // console.log(jain,ayush[jain]);
    
}

const ar =["ayush","jain","darguwna","tkg"]

for(const jain in arr){
    // console.log(ar[jain]);
    
}
//for each
const coding=["Ayush","jain","mp","tkg","dar"]

// coding.forEach( function(item){
    // console.log(item);
    
// })
// const coding=["Ayush","jain","mp","tkg","dar"]

coding.forEach( (item)=>{
    // console.log(item);
    
})
function p(item){
    // console.log(item);
    
}
coding.forEach(p)

//jab  sab chiye index array item 
coding.forEach((item,index,arr)=>{
    // console.log(item,index,arr);
    
})