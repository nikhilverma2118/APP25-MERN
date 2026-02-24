import { createContext, useState } from "react";

export const AppContext=createContext();

export const AppProvide=({children})=>{

    const[data,setData]=useState({name:"nikhil",age:43})

    return(
        <AppContext.Provider value={{data,setData}}>
            {children}
        </AppContext.Provider>
    )


}
