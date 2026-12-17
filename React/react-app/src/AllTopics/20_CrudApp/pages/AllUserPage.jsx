import React from 'react'
import { useState,useEffect } from 'react'
import axios from "axios"


const AllUserPage = () => {
    const [allUsers, setAllUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    async function getUsers(){
        setLoading(true)
        try{
            let resp = await axios.get("http://localhost:9000/user");
            console.log(resp);
            setAllUsers(resp.data);
            setLoading(false);

        }
        catch (error){
            console.log(error);
            setAllUsers([]);
        } finally{
           // setLoading(false);
        }
    }

    async function deleteUser(id) {
        try {
            let resp = await axios.delete(`http://localhost:9000/user/${id}`);
        }
    }

 useEffect(()=>{
    getUsers();
 }, [])
 
 if (loading) {
    return <Loader />
 }
    return (
    <section className='pt-20 px-4 bg-gray-100 min-h-screen'>
        {allUsers.length === 0 ? <p>No Users Available</p> : allUsers.map((users)=>{
            return (
                <div key={users.id}>
                    <p>
                        <strong>Username: </strong>
                        {users.username}
                    </p>
                    <p>
                        <strong>Email :</strong>
                        {users.email}
                    </p>
                    `<div>
                    <button>Edit</button>
                    <button onClick= {()=>deleteUser(users.id)}>Delete </button>
                </div>
                </div>
                
            )
        })}
    </section>
  )
}

export default AllUserPage