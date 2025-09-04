'use client'
import axios from 'axios';
import React, { useState } from 'react';


const Login = () => {
    const [isActive, setIsActive] = useState('login');
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }


    const handleSignUpSibmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const response = await axios({
            url: '/api/signup',
            method: 'POST',
            data: {
                name: form.name,
                email: form.email,
                password: form.password
            }
        })

        console.log(response.data);
        setForm({name:'', email:'', password:''});
    }

    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const response = await axios({
            url: '/api/login',
            method: 'POST',
            data: {
                email: form.email,
                password: form.password
            }
        })

        console.log(response.data.token);
        setForm({email:'', password:'', name:''});
        localStorage.setItem( 'token', response.data.token);
    }

    return (
        <div className='bg-[#AEA9A2]'>
            <h1 className='text-green-500 font-medium text-3xl'>ChatApp</h1>
            <div className='flex flex-row gap-4'>
                <button onClick={() => {setIsActive('signup')}} className={`${isActive === 'signup' && 'bg-blue-500'}`}>Sign Up</button>
                <button onClick={() => {setIsActive('login')}} className={`${isActive === 'login' && 'bg-blue-500'}`}>Log In</button>
            </div>
            {
                isActive === 'signup' &&
                <form onSubmit={handleSignUpSibmit}>
                    <div>
                        <input onChange={handleChange} name='name' placeholder='enter name' value={form.name} type='text' required />
                        <input onChange={handleChange} name='email' placeholder='enter email' value={form.email} type='email' required />
                        <input onChange={handleChange} name='password' placeholder='enter password' value={form.password} type='password' required />
                    </div>
                    <button type='submit'>Sign Up</button>
                </form>
            }
            {
                isActive === 'login' &&
                <form onSubmit={handleLoginSubmit}>
                    <div>
                        <input onChange={handleChange} name='email' placeholder='enter email' value={form.email} type='email' required />
                        <input onChange={handleChange} name='password' placeholder='enter password' value={form.password} type='password' required />
                    </div>
                    <button type='submit'>Log In</button>
                </form>
            }
        </div>
    )
}

export default Login