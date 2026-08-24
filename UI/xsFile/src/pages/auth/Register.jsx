import { useState } from "react";
import { Cloud } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser, sendRegisterOtp } from "../../services/authService";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

const Register = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        description: ""
    });

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value
        }));

    };


const handleRegister = async (e) => {

    e.preventDefault();
    setError("");

    // Basic frontend validation
    if (!form.name.trim()) {
        setError("Name is required.");
        return;
    }

    if (!form.email.trim()) {
        setError("Email is required.");
        return;
    }

    if (!form.password) {
        setError("Password is required.");
        return;
    }

    try {

        setLoading(true);

        // 1. Create/Update PendingRegistration
        const response = await registerUser(form);

        console.log("Registration response:", response);

        // 2. Check if user already exists
        if (response.isUserAlreadyExist) {

            setError("Email is already registered.");
            return;
        }

        // 3. Check if registration was successful
        if (!response.registrationSuccess) {

            setError(
                "Unable to start registration. Please try again."
            );
            return;
        }

        // 4. Send OTP
        await sendRegisterOtp(form.email);

        // 5. Move to OTP verification page
        navigate("/verify-email", {
            state: {
                email: form.email,
                otp_purpose: "REGISTER_EMAIL_VERIFICATION"
            }
        });

    } catch (error) {

        console.error("Registration error:", error);

        setError(
            error.response?.data?.message ||
            "Registration failed. Please try again."
        );

    } finally {

        setLoading(false);
    }
};


    return (

        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10 pt-5">

            <div className="w-full max-w-md">

                {/* Logo */}

                <div className="flex justify-center mb-5">

                    <Link
                        to="/login"
                        className="flex items-center gap-2"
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


                {/* Register Card */}

                <div className="
                    bg-white
                    rounded-2xl
                    border
                    border-gray-200
                    shadow-sm
                    pt-5
                    pl-8
                    pr-8
                    pb-5
                ">

                    <h1 className="
                        text-2xl
                        font-bold
                        text-gray-900
                        text-center
                    ">
                        Create your account
                    </h1>


                    <p className="
                        mt-2
                        text-gray-500
                    ">
                        Create your xsFile account to start
                        storing and sharing files.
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
                        onSubmit={handleRegister}
                        className="mt-4 space-y-5"
                    >

                        {/* Name */}

                        <Input
                            label="Name"
                            name="name"
                            placeholder="Enter your name"
                            value={form.name}
                            onChange={handleChange}
                        />


                        {/* Email */}

                        <Input
                            label="Email"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                        />


                        {/* Password */}

                        <Input
                            label="Password"
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={form.password}
                            onChange={handleChange}
                        />


                        {/* Description */}

                        <div>

                            <label className="
                                block
                                mb-2
                                text-sm
                                font-medium
                                text-gray-700
                            ">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Tell us something about yourself..."
                                rows={4}
                                className="
                                    w-full
                                    px-4
                                    py-3
                                    border
                                    border-gray-300
                                    rounded-lg
                                    outline-none
                                    resize-none
                                    focus:ring-2
                                    focus:ring-indigo-500
                                    focus:border-indigo-500
                                "
                            />

                        </div>


                        {/* Register Button */}

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >

                            {loading
                                ? "Creating account..."
                                : "Create Account"
                            }

                        </Button>

                    </form>


                    {/* Login */}

                    <p className="
                        text-center
                        text-sm
                        text-gray-500
                        mt-3
                    ">

                        Already have an account?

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

export default Register;