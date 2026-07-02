import { useState } from 'react'

import './App.css'

function App() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [country, setCountry] = useState("");

  return(
    <div>
      <div className='form-group'>
        <h2>User Profile Form</h2>
        <label>Name:</label>
        <input type="text" placeholder='Enter Name' value={name} onChange={(e) => setName(e.target.value)}/>

        <label>Role:</label>
        <input type="text" placeholder='Enter Role' value={role} onChange={(e) => setRole(e.target.value)}/>
        
        <label>Country:</label>
        <input type="text" placeholder='Enter Country' value={country} onChange={(e) => setCountry(e.target.value)}/>
      </div>
      
      <div className='preview'>
        <h2>Profile Preview</h2>
        <h3>Name: {name}</h3>
        <h3>Role: {role}</h3>
        <h3>Country: {country}</h3>
      </div>
      
    </div>
  )
}

export default App
