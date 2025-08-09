import {Link, useNavigate} from "react-router-dom";
import {useState} from "react";
import {asset} from "../assets/asset.js";
import Input from "../components/materials/Input.jsx";
import {validateEmail} from "../utils/validation.js";
import axiosConfig from "../utils/axiosConfig.jsx";
import {API_ENDPOINTS} from "../utils/apiEndpoint.js";
import toast from "react-hot-toast";
import {LoaderCircle} from "lucide-react";
import ProfilePhotoSelector from "../components/materials/ProfilePhotoSelector.jsx";
import uploadProfileImage from "../utils/uploadProfileImage.js";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [profilePhoto, setProfilePhoto] = useState(null);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        let profileImageUrl = ""
        setIsLoading(true)

        if (!name.trim()) {
            setError("please enter your name");
            setIsLoading(false)
            return;
        }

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

        //sign up api
        try {
            if(profilePhoto){
                const imageUrl = await uploadProfileImage(profilePhoto)
                profileImageUrl = imageUrl || ""
            }
            const response = await axiosConfig.post(API_ENDPOINTS.REGISTER, {
                name, email, password, profileImageUrl
            })

            console.log("📦 Response from server: ", response);

            if (response.status === 201) {
                toast.success("profile created successfully");
                navigate("/login");
            }

        } catch (e) {
            console.error(e);
            setError(e.message)
        } finally {
            setIsLoading(false)
        }
    }

    return (<div className="h-screen w-full relative flex items-center justify-center overflow-hidden">

            <img src={asset.login_bg} alt='bg' className="absolute inset-0 w-full h-full object-cover filter blur-sm"/>

            <div className="relative z-10 w-full max-w-lg px-6">
                <div
                    className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
                    <h3 className="text-2xl font-semibold text-black text-center mb-2">
                        Create An Account
                    </h3>
                    <p className="text-sm text-slate-700 text-center mb-8">
                        Start tracking your spending by joining us
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="flex justify-center mb-6">
                            <ProfilePhotoSelector
                                image = {profilePhoto}
                                setImage = {setProfilePhoto}
                            />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                            <Input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                label="name"
                                placeHolder="your name"
                                type="text"
                            />

                            <Input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                label="email"
                                placeHolder="@example.com"
                                type="email"
                            />

                            <div className="col-span-2">
                                <Input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    label="password"
                                    placeHolder="*****"
                                    type="password"

                                />
                            </div>
                        </div>
                        {error && (<p className="text-red-800 text-sm text-center bg-red-50 p-2 rounded">
                                {error}
                            </p>)}
                        <button
                            disabled={isLoading}
                            type="submit"
                            className={`bg-purple-950 w-full py-3 text-lg font-medium text-white rounded-4xl 
                            hover:bg-purple-900 flex justify-center items-center gap-2 transition 
                            ${isLoading ? 'opacity-60 cursor-not-allowed' : ''}`}
                        >
                            {isLoading ? (<div className="flex items-center justify-center gap-2">
                                    <LoaderCircle className="animate-spin w-5 h-5"/>
                                    <span>Signing Up..</span>
                                </div>) : ("SIGN UP")}
                        </button>
                        <p className="text-sm text-slate-800 text-center mt-6">
                            Already have an account?
                            <Link to="/login"
                                  className="font-medium text-blue-400 underline hover:text-blue-600 transition-colors ml-1">
                                SignIn
                            </Link>
                        </p>
                    </form>
                </div>

            </div>

        </div>);
};

export default Register;
