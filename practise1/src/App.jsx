import React from 'react'
import { useState } from 'react'
const App = () => {

  const [counter,setcounter]=useState(0)
  const increment=()=>{
   setcounter((e)=>e+=1)
  }
  const decrement=()=>{
  setcounter((counter)=>(counter>0?counter-=1:0))
  }

  return (
  
  <div className='main'>

    <div className='outer'>
      <h1>Make a counter APP</h1>
      <p>counter:{counter}</p>
      <div className='div-btn'>
        <button onClick={increment}>Add</button>
        <button onClick={decrement}>Minus</button>
      </div>
    </div>

  </div>
  )
}

export default App
