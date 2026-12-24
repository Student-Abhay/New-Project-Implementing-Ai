import React from 'react'
import {useAuth} from '../hooks/useAuth'
import "../auth.form.scss"
import {useState} from 'react'
import { Link, useNavigate } from 'react-router'
const Login = () => {

    const {loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
        

    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleLogin({email, password})
        navigate('/')
    }

    if(loading){
        return (<main> <h1>Loading...</h1> </main>)
    }




  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                    onchange = {(e) => setEmail(e.target.value)}
                     type="email" name='email' placeholder='Enter Email Address' />
                </div>

                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input 
                    onchange = {(e) => setPassword(e.target.value)}
                    type="password" name='password' placeholder='Enter Password' />
                </div>

                <button className='button primary-button'>Login</button>

            </form>

            <p>Don't have an account? <Link to={"/register"} >Register</Link></p>
        </div>
    </main>

  )
}

export default Login