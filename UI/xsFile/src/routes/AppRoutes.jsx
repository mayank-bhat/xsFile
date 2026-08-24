import { Routes, Route } from "react-router-dom";

import IndexPage from "../pages/IndexPage";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyEmail from "../pages/auth/VerifyEmail";
import ForgotPassword from "../pages/auth/ForgotPassword";
// import ResetPassword from "../pages/auth/ResetPassword";

import Dashboard from "../pages/Dashboard";
import MyFiles from "../pages/MyFiles";
// import SharedFiles from "../pages/SharedFiles";
// import RecentFiles from "../pages/RecentFiles";
// import Trash from "../pages/Trash";
// import Settings from "../pages/Settings";
// import SharedFile from "../pages/SharedFile";

import ProtectedRoute from "./ProtectedRoute";


const AppRoutes = () => {

    return (

        <Routes>

            {/* =========================
                PUBLIC ROUTES
            ========================== */}

            
            <Route
                path="/index"
                element={<IndexPage />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route path="/verify-email"
             element={<VerifyEmail />} 
            />

            <Route
                path="/forgot-password"
                element={<ForgotPassword />}
            />

            {/* <Route
                path="/reset-password"
                element={<ResetPassword />}
            /> */}


            {/* =========================
                PROTECTED ROUTES
            ========================== */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                 <Route
                    path="/my-files"
                    element={<MyFiles />}
                />

                {/* <Route
                    path="/shared-files"
                    element={<SharedFiles />}
                />

                <Route
                    path="/recent"
                    element={<RecentFiles />}
                />

                <Route
                    path="/trash"
                    element={<Trash />}
                />

                <Route
                    path="/settings"
                    element={<Settings />}
                />  */}

            </Route>


            {/* =========================
                PUBLIC SHARED FILE
            ========================== */}

            {/* <Route
                path="/shared/:shareId"
                element={<SharedFile />}
            /> */}


            {/* =========================
                DEFAULT
            ========================== */}

            <Route
                path="*"
                element={<IndexPage />}
            />

        </Routes>

    );

};


export default AppRoutes;