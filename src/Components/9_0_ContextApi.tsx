import UserContextProvider from "./9_2_UserContextProvider"
import Login from "./9_3_Login"
import Profile from "./9_4_Profile"

function ContextApi()
{
    return (
        <UserContextProvider>
            <h1>Context Api</h1>
            <Login/>
            <Profile/>
        </UserContextProvider>
    )
}

export default ContextApi