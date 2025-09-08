import React, { createContext, useState } from 'react'
import { food_items } from '../Food'

export const dataContext=createContext()

function UserContext({children}) {

   const [category ,setCategory]=useState(food_items)
   const [input,setInput]=useState("")
   const [showcart,setShowcart]=useState(false)
   const[quantity,setQuantity]=useState(1)


  let data={
   input,
   setInput,
   category,
   setCategory,
   showcart,
   setShowcart,
   quantity,
    setQuantity
   }
  return (
    <div>
      <dataContext.Provider value={data}>
        {children}
      </dataContext.Provider>
    </div>
  )
}

export default UserContext