import {useContext} from "react";
import { AuthContext } from "../auth.context.jsx";

import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const {user, setUser, loading, setLoading} = context

    const handleLogin = async (email, password) => {
        setLoading(true)
        
        try {
            const data = await login({email, password})
            setUser(data.user)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }

        const data = await login({email, password})
        setUser(data.user)
        setLoading(false)
    }

    const handleRegister = async (email, password) => {
        setLoading(true)

        try {
            const data = await register({email, password})
            setUser(data.user)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
        const data = await register({email, email, password})
        setUser(data.user)
        setLoading(false)
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            const data = await logout()
            setUser(null)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
        const data = await login()
        setUser(null)
        setLoading(false)
    }



    return { user, loading, handleLogin, handleRegister, handleLogout }
}