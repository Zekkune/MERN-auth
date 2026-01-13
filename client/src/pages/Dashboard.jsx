import React from 'react'
import { useContext } from 'react'
import { UserContext } from '../../context/userContext'

export default function Dashboard() {
  const { user } = useContext(UserContext)
  return (
    <div>
      {user ? (
        <div>
          <h1>Welcome, {user.name}!</h1>
          <p>Email: {user.email}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}
