import React from 'react'
import { Link , useNavigate } from 'react-router-dom'

const Navbar = () => {

let token = sessionStorage.getItem("token")
const navigate = useNavigate()

const handleLogout = ()=>{
    let confirmMessage = confirm("Are You Sure ?")
    if(confirmMessage){
            // remove token
            sessionStorage.removeItem("token")


            // navigate to login
            navigate("/login")
    }
}

  return (
   <header className='p-5 flex justify-between items-center shadow fixed top-0 w-full bg-white'>
        <figure className='text-3xl font-bold'>QManager</figure>

        <nav className='flex  items-center gap-10 font-semibold'>

        {token ? <>
            <Link to = {"/"}>Dashboard</Link>
            <div onClick={handleLogout}>
                Logout
            </div>
        </> : <>
            <Link to = {"/Login"}>Login</Link>
        </>}



        </nav>
   </header>
  )
}

export default Navbar

