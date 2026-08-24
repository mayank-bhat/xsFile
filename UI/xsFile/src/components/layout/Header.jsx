import {
    Search,
    Bell,
    UserCircle
} from "lucide-react";

import useAuth from "../../hooks/useAuth";


const Header = () => {

    const { user } = useAuth();
    
    return (

        <header className="
            h-20
            bg-white
            border-b
            border-gray-200
            flex
            items-center
            justify-between
            px-8
        ">

            {/* =====================================
                Search
            ====================================== */}

            <div className="
                relative
                w-96
            ">

                <Search
                    size={19}
                    className="
                        absolute
                        left-3
                        top-1/2
                        -translate-y-1/2
                        text-gray-400
                    "
                />

                <input
                    type="text"
                    placeholder="Search files and folders..."
                    className="
                        w-full
                        pl-10
                        pr-4
                        py-2.5
                        bg-gray-50
                        border
                        border-gray-200
                        rounded-xl
                        text-sm
                        outline-none
                        focus:ring-2
                        focus:ring-indigo-500
                        focus:border-indigo-500
                    "
                />

            </div>


            {/* =====================================
                Right Section
            ====================================== */}

            <div className="
                flex
                items-center
                gap-5
            ">

                {/* Notification */}

                <button
                    className="
                        relative
                        p-2
                        rounded-lg
                        text-gray-500
                        hover:bg-gray-50
                        hover:text-gray-700
                    "
                >

                    <Bell size={21} />

                    <span className="
                        absolute
                        top-1
                        right-1
                        w-2
                        h-2
                        bg-red-500
                        rounded-full
                    " />

                </button>


                {/* Profile */}

                <button
                    className="
                        flex
                        items-center
                        gap-3
                        px-2
                        py-1.5
                        rounded-xl
                        hover:bg-gray-50
                    "
                >

                    <UserCircle
                        size={36}
                        className="text-gray-400"
                    />

                    <div className="text-left">

                        <p className="
                           text-sm
                           font-semibold
                           text-gray-900
                           ">
                           {user?.email || "User"}
                        </p>

                        <p className="
                            text-xs
                            text-gray-500
                            ">
                            xsFile User
                        </p>

                    </div>

                </button>

            </div>

        </header>

    );

};


export default Header;