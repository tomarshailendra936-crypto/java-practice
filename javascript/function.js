// export of function
//Two types ---> Named and Default
//named function
export function greet(){
    console.log("hi");

    
}
export function sum(a,b){
    console.log(a+b);
    
}
//way 2
// export {greet, sum}

// default export of a function ---- valid only for single function export

export default function mul(a,b){
    return a*b;
}
//way 2
// export default mul;



