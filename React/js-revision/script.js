import App from "./functions.js";
import {Navbar} from "./functions.js"; 


console.log(App());
console.log(Navbar());





// Explicit function
const greet = ()=> {
    return "Welcome";
};
console.log(greet());


// implicit function
const add = (n1, n2) => n1+n2;

console.log(add(10,5));

function useState(initialState ) {
    return [initialState, () => {}];
}
const [state , setState] = useState("hello");

let arr = [10,20,30,40,50];

arr.forEach((ele,idx,array)=>{
    console.log(ele,idx,array);
})