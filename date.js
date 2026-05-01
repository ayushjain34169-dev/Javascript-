let mydate= new Date()
console.log(mydate.toString())
console.log(mydate.toDateString())
console.log(mydate.toLocaleString())
console.log(typeof mydate)

let mycreatedate= new Date(2025,0,27)
let mycreatedat=new Date(2025,0,27,8,48)
let myd=new Date("2026-01-1")
let my=new Date("2-01-2026")

// console.log(my.LocaleString())
//++++++++++++++mili second compare ke liye date
let mytimestamp=Date.now()
console.log(mytimestamp);
console.log(mycreatedat.getTime())
 console.log(Math.floor(Date.now()/1000))
 let newdate= new Date()
 console.log(newdate.getDate())
 console.log(newdate.getMonth())
  console.log(newdate.getHours())
console.log(newdate.getMinutes());
console.log(newdate.getFullYear());
// dosra way
console.log(`hello ${newdate.getMonth()} `)
// dosra wAY EK  SATH KE LIYE
// newdate.toLocaleString('default',{
//     weekday:"long"
// })


  
  