import React, { useState } from 'react'

function Toggle() {
    const[isdark,setdark]=useState(false);
  return (
    <div style={
        {
            backgroundColor:isdark?'#222' : '#fff',
            color:isdark? '#fff':'#222',
            height:'100vh',
            textAlign:'center'
        }
    }>
        <h3 style={{textAlign:'center',paddingTop:'200px',textsize:'100px'}}>{isdark ? 'dark theme' : 'white theme'}</h3>
        
      <button onClick={()=>setdark(!isdark)}>Toggle theme</button>
    </div>
  )
}

export default Toggle
