import { createContext, useState } from "react";


export const AppContext = createContext()



export const AppProvide = ({ children }) => {
  const [user, setUser] = useState({ name: "text", email: ",m@gmail.com" })
  return (

    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>

  )

}
