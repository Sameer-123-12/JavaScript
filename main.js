// // let score = prompt("Enter the score");
// // if( score >= 80){
// //     console.log("A");
// // } 
// // else if(score >= 70)
// //    {
// //     console.log("B");
// //  }else if ( score >= 60){
// //     console.log("C");
// //  }
// //  else if ( score >= 50)
// //  {
// //     console.log("D");
// //  }
// //  else {
// //     console.log("F");
// //  }
// let h2 = document.querySelector("h2")
// console.dir(h2.innerText);
//  h2.innerText = h2.innerText + "From Sameer Shoukat";
//  let divs = document.querySelectorAll(".box");
// //  divs[0].innerText = "box 1"
// //  divs[1].innerText = "box 2"
// //  divs[2].innerText = "box 3"
// let index=1;
// for(div of divs){
//     div.innerText=`new value ${index}`;
//     index++;
// }
// let newbtn = document.createElement("button");
// newbtn.innerText = "click me !";
//  newbtn.style.color= "White";
//  newbtn.style.backgroundColor = "red";
//  newbtn.onclick = () =>{
//    console.log(" button is click")
//    newbtn.style.backgroundColor = "yellow";

//  }
// let body = document.querySelector("body");
// body.prepend(newbtn);
// let para = document.querySelector("p");
// para.classList.add("newclass");
// let btn= document.querySelector(".btn");
// btn.addEventListener("click",()=>{
//    btn.style.backgroundColor="red";
// });
    let modbtn = document.querySelector("#Mode");
    let currmmode="light";
    let body = document.querySelector("body");
    modbtn.addEventListener("click", () => {
       if( currmmode === "light"){
         currmmode = "drak";
        body.classList.add("dark");
        body.classList.remove("light");
       }else{
         currmmode = "light";
         body.classList.add("light");
         body.classList.remove("dark");
          
       }
       console.log(currmmode);
    }) 