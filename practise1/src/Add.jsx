import React from "react"

const Add=React.memo(({value})=>{
   console.log("Add page render")
   return (
    <>
    <span>Name :{value.name}</span>
    <span>age :{value.age}</span>

    </>
   )

})
export default Add