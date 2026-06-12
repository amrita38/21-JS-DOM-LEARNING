// DOM-------
// 4 pillars of dom

// 1. selection of an element 
// 2.changing in HTML
// 3. changing in css
// event listener

// selection of an element 
// var a = document.querySelector("h1")
// console.log(a)

// // 2.changing in HTML
// var a = document.querySelector("h1")
// a.innerHTML="changed"

// // 3. changing in css
// var a = document.querySelector("h1")
// a.style.color="red"

// // event listener
// var a = document.querySelector("h1")
// // a.innerHTML="hello i am amrita"
// // a.style.backgroundColor="blue"
// a.addEventListener("click",function(){
//     console.log("hey")

// })


// bulb ke liye

// var a = document.querySelector("#bulb")
// var btn = document.querySelector("button")

// var flag=0
// btn.addEventListener("click", function(){
//     if(flag==0){

//     bulb.style.backgroundColor="yellow"
//     console.log("clicked")
//     flag=1
    
//     }else{
//         blub.style.backgroundColor="transparent"
//         console.log("Again clieckdf")
//         flag=0
//     }
    
// })

var h = document.querySelectorAll("h1")
console.log(h)
