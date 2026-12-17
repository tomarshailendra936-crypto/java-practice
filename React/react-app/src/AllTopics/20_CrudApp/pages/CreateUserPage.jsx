/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import React from "react";
import { useState } from "react";
import axios from "axios"

const CreateUserPage = () => {

            const [formData, setData] = useState({
                username:"",
                email: "",
                password: "",
            });

        const handleChange = (e) => {
            let {name, value} = e.target;
            setFormData({...formData, [name]: value});

        const handleCreateUser = async (e) => {
            e.preventDefault();
            console.log(formData);

        }
        };
  return (
    <email className="pt-20 px-4 bg-gray-100 min-h-screen">
      <header>
        <h1>Create User Form</h1>
      </header>

      <article>
        <form>
            <div>
                <label htmlFor="username">Username</label>
                <input type="text" name="username" id="username" placeholder="Enter username"></input>
            </div>
             <div>
                 u ujhnn   vcxxxxxxsx3<label htmlFor="email">Email</label>
                <input type="text" name="email" id="email" placeholder="Enter email"></input>
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" placeholder="Enter password"></input>
            </div>
        </form>
      </article>
    </email>
  );
};

export default CreateUserPage;
