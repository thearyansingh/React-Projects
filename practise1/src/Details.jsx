import React, { useMemo } from 'react'

const Details = ({value}) => {
  const data=useMemo(()=>{
   return value()
  },[value])
  console.log("details page render")
  return (
    <div>
      <h1>product name:{data.product}</h1>
      <h1>product price:{data.price}</h1>
    </div>
  )
}

export default Details
