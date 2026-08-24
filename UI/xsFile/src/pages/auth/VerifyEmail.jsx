import { useEffect, useRef, useState } from "react";
import { Cloud, ArrowLeft } from "lucide-react";
import {
    Link,
    useLocation,
    useNavigate
} from "react-router-dom";

import Button from "../../components/common/Button";

import {
    verifyRegisterOtp,
    sendRegisterOtp
} from "../../services/authService";


const OTP_LENGTH = 6;
const RESEND_TIME = 60;


const VerifyEmail = () => {

    const location = useLocation();
    const navigate = useNavigate();


    /*
     * Email comes from Register.jsx
     *
     * navigate("/verify-email", {
     *     state: {
     *         email: form.email
     *     }
     * });
     */
    const email = location.state?.email;
    const otp_purpose = location.state?.otp_purpose;


    const [otp, setOtp] = useState(
        Array(OTP_LENGTH).fill("")
    );

    const [loading, setLoading] = useState(false);

    const [resending, setResending] = useState(false);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");

    const [countdown, setCountdown] = useState(
        RESEND_TIME
    );


    const inputRefs = useRef([]);


    /*
     * Countdown
     */
    useEffect(() => {

        if (countdown <= 0) {
            return;
        }

        const timer = setInterval(() => {

            setCountdown((previous) =>
                previous - 1
            );

        }, 1000);


        return () => clearInterval(timer);

    }, [countdown]);


    /*
     * If user directly opens /verify-email
     * without coming from Register page.
     */
    if (!email) {

        return (
            <div className="
                min-h-screen
                bg-gray-50
                flex
                items-center
                justify-center
                px-4
            ">

                <div className="
                    bg-white
                    border
                    border-gray-200
                    rounded-2xl
                    shadow-sm
                    p-8
                    text-center
                    max-w-md
                    w-full
                ">

                    <h1 className="
                        text-xl
                        font-semibold
                        text-gray-900
                    ">
                        Verification session expired
                    </h1>

                    <p className="
                        mt-2
                        text-gray-500
                    ">
                        Please return to registration
                        and try again.
                    </p>


                    <button
                        onClick={() =>
                            navigate("/register")
                        }
                        className="
                            mt-6
                            text-indigo-600
                            font-medium
                            hover:text-indigo-700
                        "
                    >
                        Go to Register
                    </button>

                </div>

            </div>
        );
    }


    /*
     * Handle OTP input
     */
    const handleChange = (
        index,
        event
    ) => {

        const value = event.target.value;


        /*
         * Only allow numbers
         */
        if (!/^\d*$/.test(value)) {
            return;
        }


        /*
         * Only one digit per box
         */
        const digit = value.slice(-1);


        const newOtp = [...otp];

        newOtp[index] = digit;

        setOtp(newOtp);


        /*
         * Move to next box
         */
        if (
            digit &&
            index < OTP_LENGTH - 1
        ) {

            inputRefs.current[index + 1]?.focus();
        }


        /*
         * Clear error when user starts typing
         */
        if (error) {
            setError("");
        }
    };


    /*
     * Handle backspace
     */
    const handleKeyDown = (
        index,
        event
    ) => {

        if (
            event.key === "Backspace" &&
            !otp[index] &&
            index > 0
        ) {

            inputRefs.current[index - 1]?.focus();
        }


        /*
         * Arrow navigation
         */
        if (
            event.key === "ArrowLeft" &&
            index > 0
        ) {

            inputRefs.current[index - 1]?.focus();
        }


        if (
            event.key === "ArrowRight" &&
            index < OTP_LENGTH - 1
        ) {

            inputRefs.current[index + 1]?.focus();
        }
    };


    /*
     * Handle paste
     */
    const handlePaste = (event) => {

        event.preventDefault();


        const pastedData =
            event.clipboardData
                .getData("text")
                .replace(/\D/g, "")
                .slice(0, OTP_LENGTH);


        if (!pastedData) {
            return;
        }


        const newOtp = Array(OTP_LENGTH).fill("");


        pastedData
            .split("")
            .forEach((digit, index) => {
                newOtp[index] = digit;
            });


        setOtp(newOtp);


        /*
         * Focus last entered box
         */
        const focusIndex =
            Math.min(
                pastedData.length,
                OTP_LENGTH
            ) - 1;


        if (focusIndex >= 0) {

            inputRefs.current[
                focusIndex
            ]?.focus();
        }
    };


    /*
     * Verify OTP
     */
    const handleVerify = async (event) => {

        event.preventDefault();

        setError("");
        setMessage("");


        const enteredOtp =
            otp.join("");


        /*
         * Validate OTP
         */
        if (enteredOtp.length !== OTP_LENGTH) {

            setError(
                "Please enter the complete 6-digit OTP."
            );

            return;
        }


        try {

            setLoading(true);
            const response =
                await verifyRegisterOtp(
                    email,
                    enteredOtp,
                    otp_purpose
                );


            console.log(
                "OTP verification response:",
                response
            );


            if (response.isOtpVerified) {
                /*
                 * Registration is now complete.
                 *
                 * Login-Service has created
                 * the real User.
                 */

                console.log(
                "Login navigation");
                navigate("/login", {
                    state: {
                        message:
                            "Email verified successfully. Your account has been created."
                    }
                });

                return;
            }

            setError(
                "Invalid or expired OTP. Please try again."
            );


        } catch (error) {

            console.error(
                "OTP verification error:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to verify OTP. Please try again."
            );


        } finally {

            setLoading(false);
        }
    };


    /*
     * Resend OTP
     */
    const handleResend = async () => {

        if (countdown > 0) {
            return;
        }


        setError("");
        setMessage("");


        try {

            setResending(true);


            await sendRegisterOtp(email);


            /*
             * Start countdown again
             */
            setCountdown(RESEND_TIME);


            /*
             * Clear previous OTP
             */
            setOtp(
                Array(OTP_LENGTH).fill("")
            );


            /*
             * Focus first box
             */
            inputRefs.current[0]?.focus();


            setMessage(
                "A new verification code has been sent to your email."
            );


        } catch (error) {

            console.error(
                "Resend OTP error:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Unable to resend OTP. Please try again."
            );


        } finally {

            setResending(false);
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
            py-10
        ">

            <div className="w-full max-w-md">


                {/* Logo */}

                <div className="
                    flex
                    justify-center
                    mb-8
                ">

                    <Link
                        to="/register"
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
                    border
                    border-gray-200
                    shadow-sm
                    p-8
                ">


                    {/* Back */}

                    <Link
                        to="/register"
                        className="
                            inline-flex
                            items-center
                            gap-2
                            text-sm
                            text-gray-500
                            hover:text-gray-700
                        "
                    >

                        <ArrowLeft size={16} />

                        Back to registration

                    </Link>


                    {/* Heading */}

                    <div className="mt-6">

                        <h1 className="
                            text-2xl
                            font-bold
                            text-gray-900
                        ">
                            Verify your email
                        </h1>


                        <p className="
                            mt-2
                            text-gray-500
                            leading-relaxed
                        ">
                            We've sent a 6-digit
                            verification code to
                        </p>


                        <p className="
                            mt-1
                            font-medium
                            text-gray-900
                            break-all
                        ">
                            {email}
                        </p>

                    </div>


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


                    {/* Success */}

                    {message && (

                        <div className="
                            mt-5
                            p-3
                            rounded-lg
                            bg-green-50
                            border
                            border-green-200
                            text-green-600
                            text-sm
                        ">
                            {message}
                        </div>

                    )}


                    {/* OTP */}

                    <form
                        onSubmit={handleVerify}
                        className="mt-8"
                    >

                        <label className="
                            block
                            text-sm
                            font-medium
                            text-gray-700
                            mb-3
                        ">
                            Verification code
                        </label>


                        <div
                            className="
                                flex
                                justify-between
                                gap-2
                            "
                            onPaste={handlePaste}
                        >

                            {otp.map(
                                (digit, index) => (

                                    <input
                                        key={index}
                                        ref={(element) => {
                                            inputRefs.current[
                                                index
                                            ] = element;
                                        }}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(event) =>
                                            handleChange(
                                                index,
                                                event
                                            )
                                        }
                                        onKeyDown={(event) =>
                                            handleKeyDown(
                                                index,
                                                event
                                            )
                                        }
                                        className="
                                            w-12
                                            h-14
                                            text-center
                                            text-xl
                                            font-semibold
                                            border
                                            border-gray-300
                                            rounded-xl
                                            outline-none
                                            text-gray-900
                                            focus:border-indigo-500
                                            focus:ring-2
                                            focus:ring-indigo-100
                                        "
                                        aria-label={
                                            `OTP digit ${index + 1}`
                                        }
                                    />

                                )
                            )}

                        </div>


                        {/* Verify */}

                        <Button
                            type="submit"
                            className="
                                w-full
                                mt-7
                            "
                            disabled={loading}
                        >

                            {loading
                                ? "Verifying..."
                                : "Verify Email"
                            }

                        </Button>

                    </form>


                    {/* Resend */}

                    <div className="
                        text-center
                        mt-6
                    ">

                        <p className="
                            text-sm
                            text-gray-500
                        ">
                            Didn't receive the code?
                        </p>


                        {countdown > 0 ? (

                            <p className="
                                mt-2
                                text-sm
                                text-gray-400
                            ">
                                Resend code in{" "}
                                <span className="
                                    font-medium
                                    text-gray-600
                                ">
                                    {countdown}s
                                </span>
                            </p>

                        ) : (

                            <button
                                type="button"
                                onClick={handleResend}
                                disabled={resending}
                                className="
                                    mt-2
                                    text-sm
                                    font-medium
                                    text-indigo-600
                                    hover:text-indigo-700
                                    disabled:opacity-50
                                "
                            >

                                {resending
                                    ? "Sending..."
                                    : "Resend OTP"
                                }

                            </button>

                        )}

                    </div>


                </div>

            </div>

        </div>
    );
};


export default VerifyEmail;