import { useContext } from "react"
import UserContext from "./9_1_UserContext"

function Profile()
{
    const {user} = useContext(UserContext)
    if(!user)
    {
        return (
            <div>Please Login First</div>
        )
    }
    return (
        <div>
            Welcome {user.username}
        </div>
    )
}

export default Profile     