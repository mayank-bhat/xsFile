import {
    LayoutDashboard,
    Files,
    Share2,
    Clock3,
    Trash2,
    Settings,
    LogOut,
    Cloud
} from "lucide-react";

import { NavLink } from "react-router-dom";

import useAuth from "../../hooks/useAuth";


const Sidebar = () => {

    const { logout } = useAuth();


    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "My Files",
            path: "/my-files",
            icon: Files
        },
        {
            name: "Shared Files",
            path: "/shared-files",
            icon: Share2
        },
        {
            name: "Recent",
            path: "/recent",
            icon: Clock3
        },
        {
            name: "Trash",
            path: "/trash",
            icon: Trash2
        }
    ];


    const handleLogout = async () => {

        await logout();

    };


    return (

        <aside className="
            fixed
            left-0
            top-0
            bottom-0
            w-64
            bg-white
            border-r
            border-gray-200
            flex
            flex-col
            z-40
        ">

            {/* =====================================
                Logo
            ====================================== */}

            <div className="
                h-20
                px-6
                flex
                items-center
                border-b
                border-gray-100
            ">

                <div className="
                    flex
                    items-center
                    gap-3
                ">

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
                            size={23}
                            className="text-white"
                        />

                    </div>


                    <span className="
                        text-xl
                        font-bold
                        text-gray-900
                    ">

                        xsFile

                    </span>

                </div>

            </div>


            {/* =====================================
                Navigation
            ====================================== */}

            <nav className="
                flex-1
                px-4
                py-6
                space-y-1
            ">

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `

                                flex
                                items-center
                                gap-3
                                px-4
                                py-3
                                rounded-xl
                                text-sm
                                font-medium
                                transition

                                ${
                                    isActive
                                        ? "bg-indigo-50 text-indigo-600"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                }

                            `}
                        >

                            <Icon size={20} />

                            <span>
                                {item.name}
                            </span>

                        </NavLink>

                    );

                })}

            </nav>


            {/* =====================================
                Bottom Navigation
            ====================================== */}

            <div className="
                px-4
                pb-5
                space-y-1
            ">

                <NavLink
                    to="/settings"
                    className={({ isActive }) => `

                        flex
                        items-center
                        gap-3
                        px-4
                        py-3
                        rounded-xl
                        text-sm
                        font-medium
                        transition

                        ${
                            isActive
                                ? "bg-indigo-50 text-indigo-600"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        }

                    `}
                >

                    <Settings size={20} />

                    <span>
                        Settings
                    </span>

                </NavLink>


                <button
                    onClick={handleLogout}
                    className="
                        w-full
                        flex
                        items-center
                        gap-3
                        px-4
                        py-3
                        rounded-xl
                        text-sm
                        font-medium
                        text-gray-600
                        hover:bg-red-50
                        hover:text-red-600
                        transition
                    "
                >

                    <LogOut size={20} />

                    <span>
                        Logout
                    </span>

                </button>

            </div>

        </aside>

    );

};

export default Sidebar;