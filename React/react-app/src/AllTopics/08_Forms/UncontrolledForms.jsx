import { useRef } from "react"

const UncontrolledForms = () => {

      const emailRef = useRef("");
      const passwordRef = useRef("");

      const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted");
      };
        

  return (
    <div>
       <h1 className="text-center text-4xl"> UncontrolledForms</h1>

       <form className="flex flex-col items-center p-5 gap-5 onSubmit={handleSubmit}>">
         <input type="text" placeholder="Enter Email"  />
         <input type="text" placeholder="Enter Password" />
         <button className="bg-blue-500 py-2 px-4">Submit</button>
       </form>
        </div>
  )
}

export default UncontrolledForms