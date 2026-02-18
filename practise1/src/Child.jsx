import React, { useMemo } from 'react'

const Child = ({value}) => {
 
    const sum=useMemo(()=>{
    let sum=0;
    for(let i=0;i<1000+value;i++)
        sum+=i
    console.log("child render")
    return sum
},[value])


  return (
    <div>
      <h1> sum value is {sum}</h1>
    </div>
  )
}

export default Child
