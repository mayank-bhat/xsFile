import { useState } from "react";
import { Cloud, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import Input from "../../components/common/Input";
import Button from "../../components/common/Button";


const ForgotPassword = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);


    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        if (!email.trim()) {

            setError("Email is required.");

            return;

        }


        try {

            setLoading(true);

            /*
             * We will connect this to:
             *
             * POST /otp/forgot-password
             *
             * after creating the OTP service method
             */

            console.log("Forgot password:", email);


            /*
             * For now navigate to OTP verification
             *
             * We will create the actual page next.
             */

            navigate("/reset-password", {
                state: {
                    email: email
                }
            });


        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );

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


                {/* Card */}

                <div className="
                    bg-white
                    rounded-2xl
                    shadow-sm
                    border
                    border-gray-200
                    p-8
                ">


                    {/* Back */}

                    <Link
                        to="/login"
                        className="
                            inline-flex
                            items-center
                            gap-2
                            text-sm
                            text-gray-500
                            hover:text-gray-700
                            mb-6
                        "
                    >

                        <ArrowLeft size={16} />

                        Back to Login

                    </Link>


                    <h1 className="
                        text-2xl
                        font-bold
                        text-gray-900
                    ">

                        Forgot Password?

                    </h1>


                    <p className="
                        mt-2
                        text-gray-500
                        text-sm
                        leading-6
                    ">

                        Enter your registered email address.
                        We'll send you an OTP to verify your identity.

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


                    {/* Form */}

                    <form
                        onSubmit={handleSubmit}
                        className="
                            mt-6
                            space-y-5
                        "
                    >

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


                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >

                            {loading
                                ? "Sending OTP..."
                                : "Send OTP"
                            }

                        </Button>

                    </form>


                    <p className="
                        text-center
                        text-sm
                        text-gray-500
                        mt-6
                    ">

                        Remember your password?

                        <Link
                            to="/login"
                            className="
                                ml-1
                                text-indigo-600
                                font-medium
                                hover:text-indigo-700
                            "
                        >

                            Login

                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

};


export default ForgotPassword;