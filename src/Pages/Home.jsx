import React, { useContext, useState} from 'react'
import Nav from '../Component/Nav'
import Cards from '../Component/Cards'
import { categories } from '../Category'
import {food_items} from '../Food'
import { ImCross } from "react-icons/im";
import { dataContext } from '../Context/UserContext'
import Card2 from '../Component/Card2'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

function Home() {
    
    let {category,setCategory,input,showcart,setShowcart,quantity}= useContext(dataContext)
     
    function filtered(category){
        if(category==="All"){
           setCategory(food_items) 
        }
        else{
            let newList = food_items.filter((item)=>(item.food_category===category|| item.food_category===category.toLowerCase()))
            setCategory(newList)
        }
    }

let items=useSelector(state=>state.card)

let subtotal= items.reduce((total,item)=>(total+ (item.price)*quantity),0)
let deleveryFee=20;
let taxes=(subtotal*0.5)/100
let total= Math.floor(subtotal+deleveryFee+taxes)

  return (
    <div className='bg-slate-300 w-full min-h-screen'>
        <Nav/>

        { !input ? <div className='w-[100%] flex items-center justify-center flex-wrap '>
            {categories.map((items,index)=>{
                return( 
                    <div  key={index} className='w-[100px] h-[100px] bg-white m-1 flex items-center justify-center flex-col rounded-md shadow-xl gap-1 font-bold text-gray-500 p-1 hover:bg-green-200  cursor-pointer transition-all duration-200' onClick={()=>filtered(items.name)} >
                        {items.icon}
                        {items.name}
                    </div>
                )
            })}
       </div>: null}

        <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center  pt-8 pb-8'>
        {category.length>1 ?
        category.map((item ,index)=>{
            return(
                <Cards 
                key={index}
                name={item.food_name}
                image={item.food_image}
                price={item.price}
                id={item.id}
                type={item.food_type}/>
            )
        }):<div className='text-center text-2xl text-green-400 font-semibold pt-5'> No dish found</div>}
       
       </div>


       <div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-7  transition-all duration-700  overflow-y-auto flex items-center flex-col ${ showcart ? 'translate-x-0' : 'translate-x-full'}`}>
        <header className='w-[100%] flex justify-between items-center'>
            <span className='text-green-400 text-[18px] font-semibold' >Ordered items</span>
            <ImCross className='w-[30px] h-[30px] text-green-400 text-[18px] font-semibold cursor-pointer hover:text-gray-400'  onClick={()=>setShowcart(false)}/>
        </header>

        { items.length>0  ? <> <div className='w-full mt-9 flex flex-col gap-8'>
            {items.map((curr,index)=>{
            return(
               <Card2 key={index} name={curr.name} price={curr.price} image={curr.image} id={curr.id} qty={curr.qty}/>
            )
        })
          
        }
        </div>

         <div className='w-full border-t-2 border-b-2 border-gray-500 mt-7 flex flex-col gap-2 p-8'>

          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>subtotal</span>
            <span className='text-green-400 font-semibold text-lg'>Rs {subtotal}/- </span>
          </div>



          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>DeliveryFee</span>
            <span className='text-green-400 font-semibold text-lg'>Rs {deleveryFee}/- </span>
          </div>


          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
            <span className='text-green-400 font-semibold text-lg'>Rs {taxes}/- </span>
          </div>

        </div>
  

        <div className='w-full flex justify-between items-center p-9'>
            <span className='text-2xl text-gray-600 font-semibold'>Total</span>
            <span className='text-green-400 font-semibold text-2xl'>Rs {total}/- </span>
          </div>

          <button className='w-[80%] p-3 bg-green-500 rounded-lg text-white hover:bg-green-400 font-bold transition-all' onClick={()=>{toast.success("Order placed")}}>Place Order</button>
</>:
<div className='text-center text-2xl text-green-400 font-semibold pt-5'> Empty Card</div>}


</div>
        
</div>
      )
}

export default Home