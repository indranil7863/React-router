import React from 'react'
import Jobs from '../pages/Jobs'
import { Outlet } from 'react-router-dom'

function JobLayout() {
  return (
    <div>
         <h2>Job Openings</h2>
         <p>List of current job opening in our company</p>
        <Outlet/>
    </div>
  )
}

export default JobLayout