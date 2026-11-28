import { createContext } from "react";
import { useState, useContext, useEffect } from "react";
import api from "../api/api"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom";

const AppContext = createContext();

export const AppContextProvider = ({children}) => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null); 
    const [isLoading, setIsLoading] = useState(true);

    const checkSession = async () => {
        try {
            const {data} = await api.get("/api/auth/me")
            setUser(data.user);
            
        } catch (error) {
            setUser(null);
                       
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        checkSession();
    }, [checkSession]);

    const login = async (email,password) => {
        try {
            const {data} = await api.post("/api/auth/login", {email,password});
            setUser(data.user);
            toast.success("Welcome back!")            
            navigate("/")

        } catch (error) {
            console.log("Login failed: ", error)
            const errMsg = error?.response?.data?.error || "Invalid email or password"
            toast.error(errMsg);
            throw new Error(errMsg);
        }
    }

    const register = async (name, email, password) => {
        try {
            const {data} = await api.post("/api/auth/register", {name, email, password});
            setUser(data.user);
            toast.success("Account created successfully!")            
            navigate("/")

        } catch (error) {
            console.log("Login failed: ", error)
            const errMsg = error?.response?.data?.error || "Invalid email or password"
            toast.error(errMsg);
            throw new Error(errMsg);
        }
    }

    return (
        <AppContext.Provider value= {{user, setUser, isLoading, setIsLoading, login, register}}>
            {children}
        </AppContext.Provider>
    )
}

export function useAppContext() {
    const context = useContext(AppContext);
    if(context === undefined) {
        throw new Error("useAppContext must be used within a AppContextProvider");
    }

    return context;
}