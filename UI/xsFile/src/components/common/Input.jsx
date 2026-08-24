const Input = ({
    label,
    type = "text",
    placeholder = "",
    value,
    onChange,
    name,
    error
}) => {

    return (
        <div className="w-full">

            {label && (
                <label className="block mb-2 text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="
                    w-full
                    px-4
                    py-2.5
                    border
                    border-gray-300
                    rounded-lg
                    outline-none
                    focus:ring-2
                    focus:ring-indigo-500
                    focus:border-indigo-500
                "
            />

            {error && (
                <p className="mt-1 text-sm text-red-500">
                    {error}
                </p>
            )}

        </div>
    );
};

export default Input;