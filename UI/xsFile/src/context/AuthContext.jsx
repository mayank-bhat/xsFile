import {
    createContext,
    useContext,
    useState
} from "react";

import { jwtDecode } from "jwt-decode";

import {
    loginUser,
    logoutUser
} from "../services/authService";


// ========================================
// Create Context
// ========================================

const AuthContext = createContext(null);


// ========================================
// Decode JWT
// ========================================

const getUserFromToken = (token) => {

    if (!token) {
        return null;
    }

    try {

        const decodedToken = jwtDecode(token);

        return {
            userId: decodedToken.userId,
            email: decodedToken.sub,
            roles: decodedToken.roles || []
        };

    } catch (error) {

        console.error(
            "Failed to decode JWT:",
            error
        );

        return null;
    }
};


// ========================================
// Auth Provider
// ========================================

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        () => localStorage.getItem("xsfile_token")
    );


    // ====================================
    // User
    // ====================================

    const [user, setUser] = useState(
        () => {

            const storedToken =
                localStorage.getItem("xsfile_token");

            return getUserFromToken(storedToken);
        }
    );


    // ====================================
    // Login
    // ====================================

    const login = async (email, password) => {

        const response = await loginUser({
            email,
            password
        });

        const jwtToken = response.token;

        if (!jwtToken) {

            throw new Error(
                "JWT token was not received."
            );

        }


        // Save token

        localStorage.setItem(
            "xsfile_token",
            jwtToken
        );


        // Update token state

        setToken(jwtToken);


        // Decode user information

        const decodedUser =
            getUserFromToken(jwtToken);

        setUser(decodedUser);


        return response;
    };


    // ====================================
    // Logout
    // ====================================

    const logout = async () => {

        try {

            await logoutUser();

        } catch (error) {

            console.error(
                "Logout API error:",
                error
            );

        } finally {

            localStorage.removeItem(
                "xsfile_token"
            );

            setToken(null);

            setUser(null);
        }
    };


    // ====================================
    // Authentication State
    // ====================================

    const isAuthenticated =
        Boolean(token);


    // ====================================
    // Context Value
    // ====================================

    return (

        <AuthContext.Provider
            value={{
                token,
                user,
                isAuthenticated,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );
};


// ========================================
// Export Context Hook
// ========================================

export const useAuthContext = () => {

    const context =
        useContext(AuthContext);


    if (!context) {

        throw new Error(
            "useAuthContext must be used inside AuthProvider"
        );

    }


    return context;
};