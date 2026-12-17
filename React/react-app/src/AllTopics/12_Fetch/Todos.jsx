import React, { useEffect, useState } from 'react'

const Todos = () => {

    const [allTodos, setAllTodos] = useState([]);
   // to Call todo API
   async function Todos() {
    try{
        let resp = await fetch ("site");
        let data = await resp.json();
        console.log(data);

    }
    catch(err){
        console.log(err.response);

    }
   }
        useEffect(()=> {
            getTodos(); // invokes during mounting phase
        }, []);
  return (
    <div><h1>All Todos</h1></div>
       {allTodos.length === 0? (<> 
        <p>No Todos Available</p></>) : (<>
            <section>
            </section></>)}
  );
}

export default Todos;