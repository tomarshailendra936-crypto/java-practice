import React from 'react'
import {useState, useMemo} from 'react'

const MemoExample = () => {
    const [add, setAdd] = useState (0);
    const [subtract, setSubtract] = useState (100);


    let multiply = useMemo(()=>{
        console.log("i am multiply");
        return add*5;
        
    }, [add]);
  return (
    <div className="text-center p-5">
        <h1 className="text-4xl font-bold">
            Learn useMemo and Callback
        </h1>
        <article>
            Addition :0
            <button className="ms-5 bg-amber-500 px-4 rounded onClick = {()=>setAdd((prev)=>prev+1)}>increment</button>
        </article>
         <article>
            Subtraction :100
            <button className="ms-5 bg-amber-500 px-4 rounded">decrement</button>
        </article>
        </div>

        
  )
}

export default MemoExample