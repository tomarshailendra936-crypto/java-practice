import React from 'react';
// import { useState } from 'react';



 const ControlledForms1 =()=> {


  return (
    <div><h1>ControlledForms1</h1>
    <form>
        <label htmlFor="firstname">First Name :</label>
        <input type = "text" id="firstname" />
        <br /> <br />

        <label htmlFor="lastname">Last Name: </label>
        <input type = "text" id="lastname" />
        <br /> <br />

        <button>Submit</button>
    </form>
    </div>
  )
}

export default ControlledForms1;
