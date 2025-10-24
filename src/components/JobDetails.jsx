import React from 'react'
import { useLoaderData } from 'react-router-dom'


function JobDetails() {

    const jobDetails = useLoaderData();

  return (
    <div className='job-details'>
       <p><b>Job Title: </b>{jobDetails.title}</p>
       <p><b>Salary: </b>{jobDetails.salary}</p>
       <p><b>Job Location: </b>{jobDetails.location}</p>
       <p><b>Description: </b> Are you passionate about creating exiciting
       and user-friendly websites? we're looking for a friendly and talented web
       Developer to join our vibrant team! In this role, you'll collaborate 
       closely wit hdesigners and other developers to bring innovative web 
       solutions to life. Your expertise will play a crucial role in enhanceing our
       online presence and creating engaging user experiences.
       </p>
       <button>Apply Now</button>
    </div>
  )
}

export default JobDetails

export const jobDetailsLoader = async ({params}) =>{
    const {id} = params;
    const res = await fetch("http://localhost:5000/jobs/" + id);
    if(!res.ok) {
        throw Error("Could not found job details")
    }
    return res.json();
}