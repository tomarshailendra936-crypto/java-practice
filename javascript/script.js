let arr1= [10 ,20 ,30 ,40, ];



// string methods 
//Slice methods
//str.slice  ------ +ve and -ve indexing
//str.substring --- no -ve indexing
//str.substr == similar to slice but the second value is length of string
//str.replace("Python" , "Javascript") ....only first occurance of word replaced
// str.replaceall

//str.trimStart
//str.trimEnd
//str.trim
// str.padEnd(maxLength , FillString)
// hiding half of mobile number ----- phoneNo.slice(0,6).padEnd(10,"X")
//  hiding half of mobile number ----- phoneNo.slice(6).padStart(10,"X")

//str.charAt(index) ----- show character at specific index
// str.charCodeAt(index) ----
//str.toUpperCase()
//str.toLowercase()

//str.includes() ---- check string is present or not .
//str.indexOf()   -- gives -1 if char is not present.


//str.split()    --- convert string into array
///str.split("") ----- character wise
// str.split(" ") --- word wise
// str.split("word") ---- split from word and word is not included


//Promise

// const p1 = new Promise((resolve, reject)=>{

//     if(10>2) {
//         resolve();
//     } else{
//         reject();
//     }
// });
// console.log(p1);


// p1.then((data)=>{
//   document.writeln(`<h3>${data}</h3>`);
  
// });


// p1.catch((err)=>{
//     document.writeln(`<h3>${err}</h3>`);
// });

// p1.finally(()=>{
//     console.log("I am finally block");
    
// });



// const api_url = "https://dummyjson.com/todos";

// let p1=window.fetch(api_url);
// console.log(p1);

// p1.then((response)=>{
//     console.log(response);
// })

// p1.catch((err) =>{
//     console.log(err);
// });

// promise with async - await
// const api_url = "https://dummyjson.com/todos";

// async function getTodos(){
//     try{
//        let response = await fetch (url);
//        let data = await response.json();
//        console.log(data);

//        displayTodos(data.todos);

// } catch(err){
//         console.log(err);
        
// }
// }
// getTodos(api_url);

// function displayTodos(allTodos){
//     console.log(allTodos);
//     allTodos.map((ele)=>{
//         console.log(ele);
//         let {id, userId, todo, completed}=ele;

//         document.writeln(
//             <div>
//                 <h4>
//                     ${todo}
//                 </h4>
//                 <span>${completed ? 'Completed':"pending"}</span>
//             </div>
//         );
//     });
// }



//document.getElement/getElements() 
//document.querySelector()
//document.querySelectorAll()
// convert impure array to pure array -> Array.from()
// HTMLCollection is an array like object not a pure array


// let h3Tags = document.getElementsByClassName("head3");
// console.log(h3Tags);

// console.log(h3Tags[1].textContent);

//document.getElementByClassName()------ we get HTMLCollection

///document.getElementByTagName()------ we get HTMLCollection
// let tagsCollection = document.getElementsByTagName("h2");
// console.log(tagsCollection);

 //document.querySelector() ------ we get NodeList
// let ele1 = document.querySelector("#head2"); // Target By id
// console.log(ele1);

// let ele2 = document.querySelector(".head2"); // Target By class
// console.log(ele2);


// let ele3 = document.querySelector("h3"); // Target By Tag
// console.log(ele3);

//document.querySelectorAll()

// difference between HTMLCollection and NodeList

//---HTMLCollection is Live Collection and NodeList is Static Collection
//---Cannot use Any Of Array Methods In HTMLCollection
//---Can Use forEach() Method on NodeList

// similarity
//--- both are impure array

// ////! Example of Static and live Collection

// const Collection = document.getElementsByTagName("div");
// const list= document.querySelectorAll("div");

// console.log(Collection);
// console.log(list);

// // creating html element dynamically
// const divTag = document.createElement("div");
// divTag.textContent = "div4"
// console.log(divTag);
// document.body.appendChild(divTag)

// //! DOM Manipulation
// mainContainer = document.querySelector("#tableContainer");
// const tableTag = document.createElement("table");

// const trTag1  = document.createElement("tr");
// const trTag2  = document.createElement("tr");
// const trTag3  = document.createElement("tr");

// const thTag1  = document.createElement("th");
// const thTag2  = document.createElement("th");
// const thTag3  = document.createElement("th");

// const tdTag1  = document.createElement("td");
// const tdTag2  = document.createElement("td");
// const tdTag3  = document.createElement("td");
// const tdTag4  = document.createElement("td");
// const tdTag5  = document.createElement("td");
// const tdTag6  = document.createElement("td");


// tableTag.border = "1"

// thTag1.textContent = "ID";
// thTag2.textContent = "FNAME";
// thTag3.textContent = "LNAME";

// tdTag1.textContent = "1";
// tdTag2.textContent = "john";
// tdTag3.textContent = "doe";
// tdTag4.textContent = "2";
// tdTag5.textContent = "james";
// tdTag6.textContent = "doe";

// trTag1.append(thTag1,thTag2,thTag3)
// trTag2.append(tdTag1,trTag2,tdTag3)
// trTag3.append(tdTag4,tdTag5,tdTag6)

// tableTag.append(trTag1,trTag2,trTag3);

// console.log(tableTag);

// mainContainer.append(tableTag)

//topic - event
//create a form in HTML File

// const signupForm = document.getElementById("signup-Form")
// signupForm.addEventListener("submit", (e)=>{
//   e.preventDefault(); // to prevent default behaviour of form submission

//   const usernameInput = document.getElementById("usernameInput");
//   const emailInput = document.getElementById("emailInput");
//   const passwordInput = document.getElementById("passwordInput");

//   const userData = {
//     username: usernameInput.value,
//     email: emailInput.value,
//     password: passwordInput.value
//   };
//   console.log(userData);
  
// });

// // make div for colors of rainbow ,one div for each color in html file
// // on hover the background color of div should be same as the color name written in div and on mouse out background color should be white

// const colorDivs = document.querySelectorAll(".color-div");

// colorDivs.forEach(div => {
//   div.addEventListener("mouseenter", () => {
//     div.style.backgroundColor = div.textContent;
//   });

//   div.addEventListener("mouseleave", () => {
//     div.style.backgroundColor = "white";
//   });
// });

//Import of Function
import {greet, sum } from  './function.js';
greet();



//Import default function
import mul from './function.js';


























