import React, { useState } from "react";

const Multiselector = () => {
const [product,setProduct]=useState("")

  return (
    <div>
      <div>
        <select name="" onChange={()=>setProduct(e.target.value)} id="">
          <option value="shoes">electronics</option>
          <option value="tshirt">tshirt</option>
          <option value="shirt">shirt</option>
          <option value="jeans">jeans</option>
        </select>
      </div>
      <ul>
        <li></li>
      </ul>
    </div>
  );
};

export default Multiselector;
