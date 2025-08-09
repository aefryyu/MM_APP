import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Income from "./pages/Income.jsx";
import Expanse from "./pages/Expanse.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Filter from "./pages/Filter.jsx";
import Category from "./pages/Category.jsx";
import {Toaster} from "react-hot-toast";
import Home from "./pages/Home.jsx";

const App = () => {
    const isAuthenticated = !!localStorage.getItem("token")
    const Root = () => {
        return isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />;
    };

    return (
        <>
            <Toaster/>
            <Routes>
                <Route path="/" element={<Root />} />
                <Route path="/dashboard" element={isAuthenticated ? <Home /> : <Navigate to="/login" />} />
                <Route path="/income" element={isAuthenticated ? <Income /> : <Navigate to="/login" />} />
                <Route path="/expanse" element={isAuthenticated ? <Expanse /> : <Navigate to="/login" />} />
                <Route path="/filter" element={isAuthenticated ? <Filter /> : <Navigate to="/login" />} />
                <Route path="/category" element={isAuthenticated ? <Category /> : <Navigate to="/login" />} />
                <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
                <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
            </Routes>
        </>
    );
};

export default App;
