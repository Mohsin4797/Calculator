let input=document.getElementById("inputBox")
let buttons=document.querySelectorAll("button")
let String="";
let arr=Array.from(buttons);
arr.forEach(button => {
    button.addEventListener(`click`,(e)=>{
        if(e.target.innerHTML == "="){
            string=eval(string);
            input.value=String;
        }
        else if(e.target.innerHTML=="Cal"){
            String="";
            input.value=string
        }
        else if(e.target.innerHTML=="Del"){
            String=string.substring(0,string.length-1);
            input.value=tring;
        }
        else{
            String += e.target.innerHTML;
            input.value-String;
        }
     
    });
});

// let input = document.querySelector(".input");
// let buttons = document.querySelectorAll("button");
// let string = "";
// // All buttons ko array me convert karna
// let arr = Array.from(buttons);
// // Har button pe click event lagana
// arr.forEach(button => {
//     button.addEventListener("click", (e) => {
//         if (e.target.innerHTML == "=") {
//             string = eval(string);
//             input.value = string;
//         }
//         else if (e.target.innerHTML == "Cal") {
//             string = "";
//             input.value = string;
//         }
//         else if (e.target.innerHTML == "Del") {
//             string = string.substring(0, string.length - 1);
//             input.value = string;
//         }
//         else {
//             string += e.target.innerHTML;
//             input.value = string;
//         }

//     });

// });
