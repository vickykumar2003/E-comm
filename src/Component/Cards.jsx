import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../Redux/Cardslice';
import { toast } from 'react-toastify';
function Cards({name,image,id,price,type}) {
  
  let dispatch=useDispatch()

  return (
    <div className='w-[300px] h-[400px] bg-white p-3  flex flex-col gap-3 rounded-xl shadow-lg hover:border-3 border-green-300 ' >
        <div className='w-[100%] h-[70%] overflow-hidden'> 
            <img src={image} alt="" className='object-cover rounded-lg' />
         </div>
            
         <div className='text-2xl font-semibold'>
                {name}
         </div>
             
         <div className='w-full flex justify-between items-center'>
              <div className=' text-xl font-semibold text-green-400'>Rs {price}</div>
              <div className='flex justify-center items-center gap-2 text-green-400 text-lg font-semibold'>{(type=="veg")?<LuLeafyGreen />: <GiChickenOven />} <span>{type}</span></div> 
         </div>

         <button className='w-full p-3 bg-green-500 rounded-lg text-white hover:bg-green-400 font-bold transition-all' onClick={()=>{dispatch(AddItem({id:id,name:name, price:price,image:image,qty:1}))
        toast.success("Item added") 
        }}>Add to dish</button>
    </div>
  )
}

export default Cards