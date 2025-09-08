import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from '../Context/UserContext';
import { useSelector } from 'react-redux';
import { food_items } from '../Food';


function Nav() {

  let {input,setInput,category,setCategory, showcart,setShowcart}= useContext(dataContext)

  useEffect(()=>{
    if(input==""){
      setCategory(food_items)
    }
    else { 
    let newcategory= category.filter((item)=>item.food_name.includes(input)||item.food_name.toLowerCase().includes(input))
     setCategory(newcategory)
    }
  },[input])

  let items=useSelector(state=>state.card)
  
  
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8'>

        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl' >
        <MdFastfood  className='w-[30px] h-[30px] text-green-400'/>
        </div>

        <form className='w-[40%] h-[60px] bg-white flex items-center px-5 gap-4 rounded-md shadow-xl md:w-[70%]' onSubmit={(e)=>(e.preventDefault())}>
          <FaSearch  className='text-green-400 w-[20px] h-[20px]'/>
          <input type="text" placeholder='Search items...' className='w-[100%] outline-none text-[15px] md:text-[20px]' onChange={(e)=>setInput(e.target.value)} value={input}/>
          </form>

        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative cursor-pointer' onClick={()=>setShowcart(true)}>
            <span className='absolute top-0 right-3 text-green-400 font-bold'>{items.length}</span>
        <FiShoppingBag  className='w-[30px] h-[30px] text-green-400'/>
        </div>
    </div>
  )
}

export default Nav