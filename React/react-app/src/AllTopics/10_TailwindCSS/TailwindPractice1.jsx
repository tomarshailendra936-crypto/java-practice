import React from 'react'

const TailwindPractice1 = () => {
  return (
    <div>
    {/* <h1 className="bg-orange-500 text-white text-[50px]">TailwindPractice1</h1> */}
    <nav className="bg-violet-600 p-2 text-white font-semibold md:bg-yellow-300 md:text-3xl md:text-black flex justify-between">
         <div>Navbar</div>
         <ul className=" gap-10 hidden md:flex">
            <li>Home</li>
            <li>About</li>
            <li >Contact</li>
            <li >Services</li>
         </ul>
    </nav>
   
  </div>
  )
}

export default TailwindPractice1;