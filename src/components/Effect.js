import React, { useEffect, useState } from 'react'
function Effect() {
      const [name,setname]=useState('');
    useEffect(()=>{ const saved=localStorage.getItem('name');
        if(saved) setname(saved);
    }, [])
    const handleChange=(e) => {
        setname(e.target.value);
        //store value
        localStorage.setItem('name',e.target.value);
    }
  return (
  
    <div>
        <input type='text' placeholder='enter a name' value={name} onChange={handleChange}></input>
      <p>hello,{name|| 'stranger'}</p>
    </div>
  )
}

export default Effect
