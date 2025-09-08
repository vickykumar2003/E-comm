import { configureStore } from "@reduxjs/toolkit";
import Cardslice from './Cardslice'

export const store=configureStore({
    reducer:{
        card:Cardslice
    }
})