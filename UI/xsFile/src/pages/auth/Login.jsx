import { useState } from "react";
import { Cloud } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

import useAuth from "../../hooks/useAuth";

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // ========================================
    // Login
    // ========================================

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        // -----------------------------
        // Frontend validation
        // -----------------------------
        if (!email.trim()) {
            setError("Email is required.");
            return;
        }

        if (!password) {
            setError("Password is required.");
            return;
        }

        try {
            setLoading(true);

            // -----------------------------
            // Call Login API
            // -----------------------------

            const response = await login(
                email,
                password
            );

            console.log(
                "Login successful:",
                response
            );

            // -----------------------------
            // Go to Dashboard
            // -----------------------------

            navigate("/dashboard");

        } catch (error) {
            console.error(
                "Login error:",
                error
            );

            if (error.response?.status === 401) {
                setError(
                    "Invalid email or password."
                );
            } else {
                setError(
                    error.response?.data?.message ||
                    "Login failed. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }

    };

    

    return (
        <div className="
            min-h-screen
            bg-gray-50
            flex
            items-center
            justify-center
            px-4
        ">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="
                    flex
                    justify-center
                    mb-8
                ">
                    <Link
                        to="/login"
                        className="
                            flex
                            items-center
                            gap-2
                        "
                    >
                        <div className="
                            w-10
                            h-10
                            bg-indigo-600
                            rounded-xl
                            flex
                            items-center
                            justify-center
                        ">
                            <Cloud
                                className="text-white"
                                size={24}
                            />
                        </div>
                        <span className="
                            text-2xl
                            font-bold
                            text-gray-900
                        ">
                            xsFile
                        </span>
                    </Link>
                </div>

                {/* Login Card */}
                <div className="
                    bg-white
                    rounded-2xl
                    shadow-sm
                    border
                    border-gray-200
                    p-8
                ">
                    <h1 className="
                        text-2xl
                        font-bold
                        text-gray-900
                        text-center
                    ">

                        Welcome back

                    </h1>
                    <p className="
                        mt-2
                        text-gray-500
                        text-center
                    ">
                        Sign in to your xsFile account
                    </p>

                    {/* Error */}
                    {error && (
                        <div className="
                            mt-5
                            p-3
                            rounded-lg
                            bg-red-50
                            border
                            border-red-200
                            text-red-600
                            text-sm
                        ">

                            {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleLogin}
                        className="
                            mt-8
                            space-y-5
                        "
                    >

                        {/* Email */}
                        <Input
                            label="Email"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />

                        {/* Password */}
                        <Input
                            label="Password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />

                        {/* Forgot Password */}
                        <div className="
                            flex
                            justify-end
                        ">
                            <Link
                                to="/forgot-password"
                                className="
                                    text-sm
                                    text-indigo-600
                                    hover:text-indigo-700
                                "
                            >
                                Forgot password?
                           </Link>
                        </div>

                        {/* Login */}
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading
                                ? "Signing in..."
                                : "Login"
                            }
                        </Button>
                    </form>

                    {/* Register */}
                    <p className="
                        text-center
                        text-sm
                        text-gray-500
                        mt-6
                    ">
                        Don't have an account?
                        <Link
                            to="/register"
                            className="
                                ml-1
                                text-indigo-600
                                font-medium
                                hover:text-indigo-700
                            "
                        >
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );

};

export default Login;