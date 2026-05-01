// const mynums=[1,2,3,4,5,6,7,8,9,10]
// const newNums = mynums.filter((num)=>num>4)
// console.log(newNums);

// const mynums=[1,2,3,4,5,6,7,8,9,10]
// const newNums=mynums.filter((num)=>{
//     return num>4
// })
// console.log(newNums);

// forEach me karane ke liye
// const mynums=[1,2,3,4,5,6,7,8,9,10]
// const newNums=[]
// mynums.forEach((num)=>{
//     if (num>4){
//         newNums.push(num)
//     }
// })
// console.log(newNums);

//jab bahut sare object ho osme value nikalne ke liye
const books=[
    {
        title:'book one',genre:"ayush",publish:1981,edition:2004
    },
    {
        title:'book two',genre:"non-ayush",publish:1992,edition:2008
    },
    {
        title:'book three',genre:"chhotu",publish:1999,edition:2007
    },
    {
        title:'book four',genre:"non-ayush",publish:1989,edition:2010
    },
    {
        title:'book five',genre:"jain",publish:2009,edition:2014
    },
    {
        title:'book six',genre:"ayush",publish:1987,edition:2010
    },
    {
        title:'book seven',genre:"chhotu",publish:1986,edition:2096
    },
    {
        title:'book eight',genre:"jain",publish:2011,edition:2016
    },
    {
        title:'book nine',genre:"non-ayush",publish:1981,edition:1989
    }

]
let piyush=books.filter((ay)=>ay.genre==="jain")
   piyush=books.filter((ay)=>{
    return ay.publish<= 2000 && ay.genre==="ayush"
 })
// console.log(piyush)


//jabv no add karna ho to[map se]
// const a=[1,2,3,4,5,6,7,8,9,10] 

// const b=a.map((c)=>{ return c+10})
// console.log(b);
/*for each se */
const a=[1,2,3,4,5,6,7,8,9,10] 
let b=[]

a.forEach((c)=>{
    b.push(c+10)
})
// console.log(b);
const myno=[1,2,3,4,5,6,7,8,9,10]
const no=myno.map((n)=>n*10)
             .map((n)=>n+1)
             .filter((n)=>n>=40)

// console.log(no);
//reduce method
const x=[1,2,3,4]

// const y=x.reduce(function(z,i){
//     console.log(`z val${z} value${i}`);
    
//     return z+i

// },0)
// console.log(y);
//arrow function se 
const j=x.reduce((acc,curr)=>acc+curr,0)
// console.log(j);
const shoppingcart=[

    {
        itemname:"ja course",
        price:2999
    },
       {
        itemname:"py course",
        price:999
    },
       {
        itemname:"data course",
        price:5999
    },
       {
        itemname:" ruby course",
        price:12999
    }
]

const n=shoppingcart.reduce((acc,item)=>acc+item.price,0)
console.log(n);
