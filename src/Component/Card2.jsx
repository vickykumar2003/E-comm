import { removeListener } from '@reduxjs/toolkit';
import React, { useContext } from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { RemoveItem } from '../Redux/Cardslice';
import { dataContext } from '../Context/UserContext';
import { food_items } from '../Food';



function Card2({name,price,id,image}) {

  let{quantity,setQuantity}=useContext(dataContext)

  
   
let dispatch = useDispatch()
  return (
    <div className='w-full h-[120px] p-2 shadow-xl flex justify-between rounded-md'>
         <div className='w-[60%] h=full flex gap-5'>
             <div className='w-[60%] h-full overflow-hidden rounded-lg'>
                <img src={image} alt=""  className='object-cover '/>
             </div>

             <div className='w-[40%] h-full flex flex-col gap-5'>
                <div className='text-lg text-gray-600 font-semibold'>{name}</div>

                <div className='w-[100px] h-[45px] bg-slate-400 flex rounded-xl overflow-hidden shadow-lg text-green-400 font-semibold border-2 border-green-400'>
                    <button className='w-[30%] h-full bg-white flex justify-center items-center hover:bg-gray-400' onClick={()=>(quantity>1?setQuantity(quantity-1):1)}>-</button>
                    <span className='w-[40%] h-full bg-slate-200 flex justify-center items-center'>{quantity}</span>
                    <button className='w-[30%] h-full bg-white flex justify-center items-center  hover:bg-gray-400' onClick={()=>{setQuantity(quantity+1)}}>+</button>
                </div>
             </div>
             </div>

             <div className='flex flex-col justify-start item-end gap-6'>
                <span className='text-xl  text-green-400 font-semibold'>{price*quantity}{"/-"}</span>
                <RiDeleteBin6Line className='w-[30px] h-[30px] text-red-500 cursor-pointer' onClick={()=>dispatch(RemoveItem(id))}/>
             </div>
         
    </div>
  )
}

export default Card2