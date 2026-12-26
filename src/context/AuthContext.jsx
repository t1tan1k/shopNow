import { createContext, useState } from "react";


export const AuthContext = createContext()

function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem('currentUser')) || null
    })

    return (
        <AuthContext.Provider value={{ user, setUser}}>
            {children}
        </AuthContext.Provider>
    )

}

export default AuthProvider