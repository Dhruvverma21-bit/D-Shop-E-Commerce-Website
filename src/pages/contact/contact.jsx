import React from 'react'
import "./Contact.css"

function contact() {
  return (
    <div className='contact'>
        <form action="https://formspree.io/f/meozwjqe " method='POST'>
            <input type="text" placeholder='Enter Your Name...' name='username' required />
            
            <input type="email" placeholder='Email' name='email' required />
            <textarea name="message" placeholder='Message'></textarea>
            <button>Submit</button>
        </form>
      
    </div>
  )
}

export default contact
