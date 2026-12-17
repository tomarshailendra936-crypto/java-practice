import React, { useState } from 'react'


const Form = ({ addUser }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.username && formData.email && formData.password) {
            addUser(formData);
            setFormData({ username: '', email: '', password: '' });
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <h1>Create User</h1>
                <input 
                    type='text' 
                    name='username' 
                    placeholder='username' 
                    value={formData.username}
                    onChange={handleChange}
                />
                <input 
                    type='email' 
                    name='email' 
                    placeholder='email' 
                    value={formData.email}
                    onChange={handleChange}
                />
                <input 
                    type='password' 
                    name='password' 
                    placeholder='password' 
                    value={formData.password}
                    onChange={handleChange}
                />
            </div>
            <div>
                <button type="submit">Submit</button>
            </div>
        </form>
    )
}

export default Form;