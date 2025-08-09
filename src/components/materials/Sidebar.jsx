import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext.jsx";
import { User } from "lucide-react";
import {SIDEBAR_DATA} from "../../assets/asset.js";
import {useNavigate} from "react-router-dom";

const Sidebar = ({activeMenu}) => {
    const { user } = useContext(AppContext);
    const [isZoomed, setIsZoomed] = useState(false);
    const navigate = useNavigate();

    return (
        <>
            {isZoomed && (
                <div
                    onClick={() => setIsZoomed(false)}
                    className="fixed inset-0 bg-opacity-40 z-40"
                />
            )}

            <div className="w-64 h-[calc(100vh-61px)] bg-white border-gray-200/5 p-5 sticky top-[61px] z-50">
                <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-7">
                    {user?.profileImageUrl ? (
                        <>
                            <img
                                src={user.profileImageUrl}
                                alt="profile"
                                className="w-20 h-20 rounded-full cursor-pointer object-cover"
                                onClick={() => setIsZoomed(true)}
                            />

                            {isZoomed && (
                                <div
                                    className="fixed inset-0 bg-black/20 backdrop-blur-sm backdrop-brightness-75 flex items-center justify-center z-50"
                                    onClick={() => setIsZoomed(false)}
                                >
                                    <img
                                        src={user.profileImageUrl}
                                        alt="zoomed"
                                        className="w-[300px] h-[300px] object-cover rounded-full shadow-lg transition-all duration-300"
                                    />
                                </div>
                            )}
                        </>
                    ) : (
                        <User className="w-20 h-20 text-xl"/>
                    )}
                    <h5 className="text-gray-950 font-medium leading-6">
                        {user.name || ""}
                    </h5>
                </div>
                {SIDEBAR_DATA.map((item, index) => (
                    <button
                        onClick={()=> navigate(item.path)}
                        key={`menu_${index}`}
                        className={`w-full flex items-center gap-4 text-[15px] py-3 px-6 rounded-lg mb-3 cursor-pointer ${activeMenu === item.label ? "text-white bg-purple-800" : ""}`}>
                            <item.icon className="text-xl" />
                            {item.label}
                    </button>
                ))}
            </div>
        </>
    );
};

export default Sidebar;
