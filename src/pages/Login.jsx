import {useContext, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {asset} from "../assets/asset.js";
import Input from "../components/materials/Input.jsx";
import {validateEmail} from "../utils/validation.js";
import axiosConfig from "../utils/axiosConfig.jsx";
import {API_ENDPOINTS} from "../utils/apiEndpoint.js";
import {AppContext} from "../context/AppContext.jsx";
import {LoaderCircle} from "lucide-react";


const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false)
    const {setUser} = useContext(AppContext);

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        if (!validateEmail(email)) {
            setError("please enter your valid email");
            setIsLoading(false)
            return;
        }

        if (!password.trim()) {
            setError("please enter your password");
            setIsLoading(false)
            return;
        }
        setError("")

        //login api
        try{
            const response = await axiosConfig.post(API_ENDPOINTS.LOGIN, {
                email,
                password
            })
            const {token, user} = response.data;
            console.log("Login successfully");
            console.log("Profile data (user):", user);
            console.log("Token:", token);
            if(token){
                localStorage.setItem("token", token);
                setUser(user)
                window.location.href = "/dashboard";
            }

        }catch (error){
            if(error.response && error.response.data.message){
                setError(error.response.data.message)
            }else {
                console.error("error: ", error.message)
                setError(error.message)
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="h-screen w-full relative flex items-center justify-center overflow-hidden">

            <img src={asset.login_bg} alt='bg' className="absolute inset-0 w-full h-full object-cover filter blur-sm"/>

            <div className="relative z-10 w-full max-w-lg px-6">
                <div
                    className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
                    <h3 className="text-2xl font-semibold text-black text-center mb-2">
                        Login to MM App
                    </h3>
                    <p className="text-sm text-slate-700 text-center mb-5">
                        Start tracking your spending by joining us
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <Input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            label="Email"
                            placeHolder="@example.com"
                            type="email"
                        />

                        <Input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            label="Password"
                            placeHolder="*****"
                            type="password"
                        />

                        {error && (
                            <p className="text-red-800 text-sm text-center bg-red-50 p-2 rounded">
                                {error}
                            </p>
                        )}
                        <button
                            disabled={isLoading}
                            type="submit"
                            className={`bg-purple-950 w-full py-3 text-lg font-medium text-white rounded-4xl 
                            hover:bg-purple-900 flex justify-center items-center gap-2 transition 
                            ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
                        >
                            {isLoading ? (<div className="flex items-center justify-center gap-2">
                                <LoaderCircle className="animate-spin w-5 h-5"/>
                                <span>Logging In..</span>
                            </div>) : ("SIGN IN")}
                        </button>
                        <p className="text-sm text-slate-800 text-center mt-6">
                            Dont have an account?
                            <Link to="/register"
                                  className="font-medium text-blue-400 underline hover:text-blue-600 transition-colors ml-1">
                                SignUp
                            </Link>
                        </p>
                    </form>
                </div>

            </div>

        </div>
    );
};

export default Login;
