import { BiSolidCategory } from "react-icons/bi";
import { MdFreeBreakfast } from "react-icons/md";
import { CiBowlNoodles } from "react-icons/ci";
import { LuSoup } from "react-icons/lu";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { BiSolidDrink } from "react-icons/bi";

export const categories=[
    {
       id:1,
       name:"All",
       icon:<BiSolidCategory  className="h-[150px] w-[150px] text-orange-400"/>
    },

    {
       id:2,
       name:"Breakfast",
       icon:<MdFreeBreakfast className="h-[100px] w-[100px] text-green-400"/>
    },

    {
       id:3,
       name:"Noodles",
       icon:<CiBowlNoodles className="h-[100px] w-[100px] text-green-400" />
    },

    {
       id:4,
       name:"Soups",
       icon:<LuSoup className="h-[100px] w-[100px] text-green-400"/>
    },

    {
       id:5,
       name:"Dinner",
       icon:<MdOutlineFoodBank className="h-[100px] w-[100px] text-green-400" />

    },

    {
       id:6,
       name:"Pizza",
       icon:<GiFullPizza className="h-[100px] w-[100px] text-green-400"/>
    },

    {
       id:7,
       name:"Burger",
       icon:<GiHamburger className="h-[100px] w-[100px] text-green-400" />
    },
    {
       id:8,
       name:"Drink",
       icon:<BiSolidDrink className="h-[100px] w-[100px] text-green-400" />
    },
]