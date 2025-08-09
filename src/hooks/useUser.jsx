import {AppContext} from "../context/AppContext.jsx";
import {useContext, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import axiosConfig from "../utils/axiosConfig.jsx";
import {API_ENDPOINTS} from "../utils/apiEndpoint.js";


export const useUser = () => {
    const {user, setUser, clearUser} = useContext(AppContext);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token || user) return;

        let isMounted = true;

        const fetchUserInfo = async () => {
            try {
                const response = await axiosConfig.get(API_ENDPOINTS.GET_USER_INFO)

                if (isMounted && response.data) {
                    setUser(response.data);
                }
            } catch (error) {
                console.log("failed to fetch user info data, ", error)
                if(isMounted){
                    clearUser();
                    navigate("/login")
                }
            }
        }

        fetchUserInfo()
        return () =>{
            isMounted = false;
        }
    }, [setUser, clearUser, navigate])
}