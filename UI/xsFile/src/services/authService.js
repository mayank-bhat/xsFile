import api from "./api";


// Register user
export const registerUser = async (form) => {
    const response = await api.post(
        "/auth/register",
        form
    );
    return response.data;
};

// Login
export const loginUser = async (loginData) => {
    const response = await api.post(
        "/auth/login",
        loginData
    );
    return response.data;
};

// Logout
export const logoutUser = async () => {
    const response = await api.post(
        "/auth/logout"
    );
    return response.data;
};

// Send registration OTP
export const sendRegisterOtp = async (email) => {
    const response = await api.post(
        "/api/otp/register-verification",
        {
            email: email,
            otp_purpose: "REGISTER_EMAIL_VERIFICATION"
        }
    );
    return response.data;
};


// Verify registration OTP
export const verifyRegisterOtp = async (
     email,
     otp
    ) => {
    const response = await api.post(
        "/api/otp/verify-otp",
        {
            email: email,
            otp: otp,
            otp_purpose: "REGISTER_EMAIL_VERIFICATION"
        }
    );
    return response.data;
};