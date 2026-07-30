import { createContext, type Dispatch,type  SetStateAction } from "react"

export interface UserType {
    username: string;
    password?: string;
}

export interface UserContextType {
    user: UserType | null | undefined;
    setUser: Dispatch<SetStateAction<UserType | null | undefined>>;
}

const UserContext = createContext<UserContextType>({
    user: null,
    setUser: () => {}
});

export default UserContext;