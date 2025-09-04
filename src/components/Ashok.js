
import imga from'../image/bat.jpg'
import React,{useState} from 'react';
function Ashok() {
    const[count,setcount]= useState(0);
  return (
    <div className='container-fluid'>
    <div className='card' style={{margin:'40px',backgroundColor:'#EDDD53', width:'auto'}}>
        <div className='row'>
        <div className='col-md-4'>
      
      <img src={imga} alt='batcoat' style={{width:'400px',textAlign:'center',paddingLeft:'30px',paddingTop:'30px',className:'container-fluid'}}></img>
    <div style={{display:'flex',paddingLeft:'100px', paddingTop:'30px',paddingBottom:'50px' }} >
      <button onClick={() => { if (count > 0) {setcount(count - 1); } } } style={{ padding: "3px", borderRadius: '30%',marginTop:'30px'}}>-</button>
      <input type='number' value={count} style={{paddingBottom:'6px',width:'200px',marginRight:'3px',marginLeft:'3px',marginTop:'30px'}}/> 
      <button onClick={() => setcount(count + 1)} style={{ padding: "3px", marginRight: '10px', borderRadius: '30%',marginTop:'30px' }}>+</button>
      
      </div></div>
      <div className='col-md-3' style={{paddingTop:'40px'}} >
        <h1>Printed Men Track Suit for Men</h1>
        <h3 style={{color:'blue'}}>₹453 <span style={{fontSize:'50%'}}>65% off</span> </h3>
<button className='btn btn-success' style={{marginLeft:'800px',marginTop:'350px'}}>buy</button>
      </div>
    </div>
    </div>
    </div>
  )
}

export default Ashok
