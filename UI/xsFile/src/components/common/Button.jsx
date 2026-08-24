const Button = ({
    children,
    onClick,
    type = "button",
    variant = "primary",
    disabled = false,
    className = ""
}) => {

    const baseStyle =
        "px-4 py-2 rounded-lg font-medium transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary:
            "bg-indigo-600 text-white hover:bg-indigo-700",

        secondary:
            "bg-gray-100 text-gray-700 hover:bg-gray-200",

        danger:
            "bg-red-600 text-white hover:bg-red-700",

        outline:
            "border border-gray-300 text-gray-700 hover:bg-gray-50"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyle} ${variants[variant]} ${className || ""}`}
        >
            {children}
        </button>
    );
};

export default Button;