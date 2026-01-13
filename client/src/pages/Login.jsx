import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

export default function Login() {

    const navigate = useNavigate()
    const [data, setData] = useState({
        email: '',
        password: '',
    })
    
    const loginUser = async (e) => {
        e.preventDefault()

        const {email, password} = data

        if (!email) {
        toast.error("Enter an email address");
        return;
        }
        if (!password) {
        toast.error("Enter a password");
        return;
        }

        try {
          const {data} = await axios.post('/login', {
            email,
            password,
          })
          
          if (data.error) {
            toast.error(data.error)
          } else {
            setData({})
            navigate('/dashboard')
            toast.success('Login Successful')
          }
        } catch (error) {
          console.error(error);
          toast.error("Login failed. Please try again.");
        }
    }

  return (
    <div>
      <form onSubmit={loginUser}>
        <label htmlFor="">Email</label>
        <input type="email" placeholder='Enter Email' value={data.email} onChange={(e) => setData({...data, email: e.target.value})} />
        <label htmlFor="">Password</label>
        <input type="password" placeholder='Enter Password'value={data.password} onChange={(e) => setData({...data, password: e.target.value})} />
        <button type='submit'>Login</button>
      </form>
    </div>
  )
}
