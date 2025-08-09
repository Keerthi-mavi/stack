import React, { useState } from 'react';
import { useNavigate } from "react-router-dom"


const Login = (props) => {
    const [name, setName] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const nameHandler = (e) => {
        setName(e.target.value)
    }

    const passwordHandler = (e) => {
        setPassword(e.target.value)
    }

    const submitHandler = (e) => {
        e.preventDefault();
        console.log("In Submit")
        navigate('/gridPage')
    }

    return (
        <div class="h-screen items-center justify-center flex bg-[#d5d8de]">
            <div class="bg-[white] shadow-md rounded px-12 pt-8 pb-8 mb-4">
                <form onSubmit={submitHandler}>
                    <div class="mb-4">
                        <label class="block text-grey-darker text-sm font-bold mb-2" htmlFor="username">
                            Username
                        </label>
                        <input class="shadow appearance-none border rounded w-64 py-2 px-3 text-grey-darker" id="username" type="text" onChange={nameHandler} value={name} placeholder="Username" />
                    </div>
                    <div class="mb-6">
                        <label class="block text-grey-darker text-sm font-bold mb-2" htmlFor="password">
                            Password
                        </label>
                        <input class="shadow appearance-none border border-red rounded w-64 py-2 px-3 text-grey-darker mb-3" id="password" type="password" placeholder="******************" onChange={passwordHandler} value={password} />
                        <p class="text-xs italic">Forgot Password?</p>
                    </div>
                    <div class="flex items-center justify-center">
                        <button class="bg-white hover:bg-[#d5d8de] text-gray-800 font-bold py-2 px-4 border border-gray-400 rounded shadow" type="submit" value="Submit" >
                            Sign In
                        </button>
                    </div>
                    <div class="flex items-center justify-center">
                        <div class="py-3"><p class="text-xs">New User? <a class='px-2'>Sign Up</a></p></div>
                    </div>
                </form>
            </div>
        </div>
    );
};


export default Login;