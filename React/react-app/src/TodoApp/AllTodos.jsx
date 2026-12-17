import {useActionState, useContext} from "react";
import {todoContext} from "./ContextProvider;

const AllTodos = () => {
    let {todos} = useContext(todoContext);

    console.log(todos);

    return<div>
        {todos.length === 0 ? (<p>NO Todos Available</p>) : (
            <div>
                {todos.map((ele,index =>{
                    return(
                        <section>
                            <h3>{ele, index}</h3>
                            <button>edit</button>
                            <button>delete</button>
                        </section>
                    )
                }))}
        )}
    </div>
    
}
