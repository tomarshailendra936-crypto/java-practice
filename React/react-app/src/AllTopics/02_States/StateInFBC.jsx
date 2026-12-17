import { useState } from "react";
const StatesInFBC = ()=>{

    const [data, setData] = useState("Hello Everyone  ");

    const handleBtn = () => {
        setData("Bye Everyone");
    }


        const [btn, setBtn] = useState("Add to Cart ");

        const button = ()=>{
            setBtn("Go to Cart");
        }

    

    return (
        <>
        <h1>Learn States in Function Based </h1>
        <h2>{data}</h2>
        <button onClick = {handleBtn}>update</button>
        <button onClick = {button}>{btn}`</button>
        </>
    )
}

export default StatesInFBC;
