import { createContext, useState } from "react";

export const todoContext = createContext();

const contextProvider = (props)=>{

    const [newTodo, setNewTodo] = useState("");
    const [todos, setAllTodos] = useState([{id:1, text: "DefaultTodo"}]);

    const addTodo = (e)=>{
e.preventDefault();
console.log(newTodo);

if (newTodo.trim() === "") {
    alert("NO todo available");
    setNewTodo("");
    return;
};

let todo = {
    id: Date.now(),
        text: newTodo.trim(),
    
};
console.log(todo);

  setAllTodos((prev) => [...prev, todo]);
  

     setNewTodo("");


    };
    const removeTodo = ()=>{};

    return <todoContext.Provider
        value={{newTodo, setNewTodo, todos, setAllTodos, addTodo, removeTodo}}>
        {props.children}
    </todoContext.Provider>

};
export default contextProvider;