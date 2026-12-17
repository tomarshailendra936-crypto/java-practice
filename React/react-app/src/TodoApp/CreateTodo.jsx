import React from 'react'
import { useContext } from 'react'
import { todoContext } from './ContextProvider';



const CreateTodo = () => {
let {newTodo, setNewTodo, addTodo} = useContext(todoContext);



  return (
    <div>
        <h1>Create Todo</h1>
        <form>
            <input type="text" name ="todo" id="todo" required placeholder="Enter Todo..." value={newTodo} onChange={(e) => {setNewTodo(e.tardet.value)}}/>

            <button>Add</button>
        </form>
    </div>
  )
};

export default CreateTodo;