    import { useState, type ReactNode } from "react"
    import UserContext, { type UserType } from "./9_1_UserContext"

    const UserContextProvider = ({children}:{children:ReactNode}) => {
        const [user,setUser] = useState<UserType | null | undefined>()
        return(
            <UserContext.Provider value={{user,setUser}}>
                {children}
            </UserContext.Provider>
        )
    }
    export default UserContextProvider