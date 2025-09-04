import React, { useState } from 'react'

function Counter() {
    const[count,setcount]= useState(0);

    /*const increment=()=>{
        setcount(count+1);
    }*/
    // const decrement =()=>{
    //     if(count>0)
    //     setcount(count-1);
    // }
  return (
    <div style={{ padding: "20px 50px 20px 700px",display:'flex' }}>
      <button onClick={() => { if (count > 0) { setcount(count - 1); } } } style={{ padding: "40px", borderRadius: '50%' }}>dec</button>
      <input type='number' value={count} /> 
      <h1>count: {count} </h1>
      <button onClick={() => setcount(count + 1)} style={{ padding: "40px", marginRight: '10px', borderRadius: '50%' }}> inc</button>
      
    </div>
     )
}

export default Counter
