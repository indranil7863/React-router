import React from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {

    const navigate = useNavigate()
  return (
    <div>
        <h2>404 | Page Not Found!</h2>
        <br />
        <button onClick={()=> navigate('/') }>go to Homepage</button>
    </div>
  )
}

export default NotFound